/**
 * Enquiries (admin brief 4.3 L1 to L5, 4.9; the lead pipeline of migration 0010). /leads.csv is registered before /leads/:id.
 *   L1 GET    /leads?stage=&status=&kind=&completion=&source=&q=&cursor=&limit=   -> AdminLeadList (completion: complete | partial, form7)
 *   L2 GET    /leads/:id                               -> { lead }
 *   L3 PATCH  /leads/:id   AdminLeadPatch { stage?, wonInr?, note?, status? }   -> { lead }   (any stage, Archived included)
 *   L4 DELETE /leads/:id                               -> 204 (permanent, from any stage); 404 when there is no such enquiry
 *   L5 GET    /leads.csv?(the L1 filters)&from=&to=   -> text/csv with a BOM and the formula guard
 *   L6 POST   /leads       AdminLeadCreate             -> 201 { lead }   ("Add enquiry": WhatsApp, phone, email or other)
 *   L7 POST   /leads/bulk  AdminLeadBulk { action: archive | unarchive | delete, ids }   -> AdminLeadBulkResult { done, missing }
 *
 * stage is what the founder moves; status (0005) is written in step with it (leadStatusFor), so an older Worker still reads a sensible inbox.
 * `status` in a PATCH is an older admin's move (new, contacted, archived) and still works. contacted_at is set once, the first time an
 * enquiry enters a contact stage (LEAD_CONTACT_STAGES); spam, test and archived never set it.
 *
 * (enq, 2026-12-01) Archive and delete from any stage. `stage` in L1 and L5: a stage, 'all' (or none) for every stage, or 'unarchived' for
 * every stage except Archived (the admin's "All" tab). The counts in L1 are always by stage over every row, whatever the filters.
 */
import {
  ALL_LEAD_STAGES,
  BRIEF_STEP_TITLES,
  briefLabel,
  cleanText,
  isLeadStage,
  isPhone,
  isPipelineStage,
  LEAD_BULK_ACTIONS,
  LEAD_BULK_MAX,
  LEAD_COMPLETIONS,
  LEAD_CONTACT_STAGES,
  LEAD_EMAIL,
  LEAD_KINDS,
  LEAD_SOURCES,
  LEAD_STAGE_UNARCHIVED,
  LEAD_STATUSES,
  leadStatusFor,
  MAX_WON_INR,
  type AdminLead,
  type AdminLeadBulkResult,
  type AdminLeadList,
  type LeadBulkAction,
  type LeadCompletion,
  type LeadKind,
  type LeadSource,
  type LeadStage,
  type LeadStatus,
  type TrialBrief,
} from '@kreators/shared';
import { Hono } from 'hono';
import type { AppEnv } from '../../env';
import { HttpError, readJson } from '../../http';
import { statusOfStageSql } from '../../leadPipeline';

export const leads = new Hono<AppEnv>();

interface LeadRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  created_at: string;
  kind: 'trial' | 'question';
  brand: string;
  brief: string | null;
  status: LeadStatus;
  status_at: string | null;
  note: string;
  completion: LeadCompletion;
  step_reached: number | null;
  steps: string | null;
  updated_at: string | null;
  stage: LeadStage;
  contacted_at: string | null;
  won_inr: number | null;
  source: LeadSource;
}

const COLUMNS = 'id, name, email, phone, service, message, created_at, kind, brand, brief, status, status_at, note, completion, step_reached, steps, updated_at, stage, contacted_at, won_inr, source';

function stepsOf(raw: string | null): Record<string, string> {
  if (!raw) return {};
  try {
    const v: unknown = JSON.parse(raw);
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    return Object.fromEntries(Object.entries(v as Record<string, unknown>).filter((e): e is [string, string] => /^[1-6]$/.test(e[0]) && typeof e[1] === 'string'));
  } catch {
    return {};
  }
}

function toLead(r: LeadRow): AdminLead {
  let brief: TrialBrief | null = null;
  if (r.brief) {
    try {
      brief = JSON.parse(r.brief) as TrialBrief;
    } catch {
      brief = null;
    }
  }
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    phone: r.phone,
    service: r.service,
    message: r.message,
    createdAt: r.created_at,
    kind: r.kind,
    brand: r.brand,
    brief,
    status: r.status,
    statusAt: r.status_at,
    note: r.note,
    completion: r.completion ?? 'complete',
    stepReached: r.step_reached ?? null,
    steps: stepsOf(r.steps),
    updatedAt: r.updated_at ?? null,
    stage: r.stage ?? r.status,
    contactedAt: r.contacted_at ?? null,
    wonInr: r.won_inr ?? null,
    source: r.source ?? 'form',
  };
}

const zeroBy = <K extends string>(list: readonly K[]) => Object.fromEntries(list.map((k) => [k, 0])) as Record<K, number>;
const badField = (message: string, field: string): never => {
  throw new HttpError(400, 'bad-request', message, { field });
};
const STAGE_LIST = ALL_LEAD_STAGES.join(', ');
const LEAD_STAGES_TEXT = ALL_LEAD_STAGES.filter((s) => s !== 'archived').join(', ');

/** The shared WHERE for the list and the CSV. Values are bound; `q` is matched with instr, never LIKE. */
function filters(query: (k: string) => string | undefined): { where: string[]; binds: unknown[] } {
  const where: string[] = [];
  const binds: unknown[] = [];
  const stage = query('stage') ?? 'all';
  if (stage === LEAD_STAGE_UNARCHIVED) {
    // The admin's "All": every stage except Archived.
    where.push("stage != 'archived'");
  } else if (stage !== 'all') {
    if (!isLeadStage(stage)) badField(`stage must be ${STAGE_LIST}, ${LEAD_STAGE_UNARCHIVED} or all.`, 'stage');
    where.push('stage = ?');
    binds.push(stage);
  }
  // The old inbox filter, still taken (pnpm leads --status).
  const status = query('status') ?? 'all';
  if (status !== 'all') {
    if (!LEAD_STATUSES.includes(status as LeadStatus)) throw new HttpError(400, 'bad-request', 'status must be new, contacted, archived or all.', { field: 'status' });
    where.push('status = ?');
    binds.push(status);
  }
  const source = query('source');
  if (source && source !== 'all') {
    if (!LEAD_SOURCES.includes(source as LeadSource)) badField('source must be form, whatsapp, phone, email, other or all.', 'source');
    where.push('source = ?');
    binds.push(source);
  }
  const kind = query('kind');
  if (kind) {
    if (!LEAD_KINDS.includes(kind as 'trial')) throw new HttpError(400, 'bad-request', 'kind must be trial or question.', { field: 'kind' });
    where.push('kind = ?');
    binds.push(kind);
  }
  const completion = query('completion');
  if (completion && completion !== 'all') {
    if (!LEAD_COMPLETIONS.includes(completion as LeadCompletion)) throw new HttpError(400, 'bad-request', 'completion must be complete, partial or all.', { field: 'completion' });
    where.push('completion = ?');
    binds.push(completion);
  }
  const q = query('q')?.trim();
  if (q) {
    if (q.length > 60) throw new HttpError(400, 'bad-request', 'Search is at most 60 characters.', { field: 'q' });
    where.push('(instr(lower(name), lower(?)) > 0 OR instr(lower(email), lower(?)) > 0 OR instr(lower(brand), lower(?)) > 0 OR instr(lower(phone), lower(?)) > 0)');
    binds.push(q, q, q, q);
  }
  for (const [param, op] of [
    ['from', '>='],
    ['to', '<'],
  ] as const) {
    const v = query(param);
    if (!v) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new HttpError(400, 'bad-request', `${param} must be yyyy-mm-dd.`, { field: param });
    // `to` is inclusive: everything before the next day.
    where.push(param === 'to' ? `created_at < date(?, '+1 day')` : `created_at ${op} ?`);
    binds.push(v);
  }
  return { where, binds };
}

leads.get('/leads', async (c) => {
  const db = c.env.DB;
  const { where, binds } = filters((k) => c.req.query(k));
  const limitRaw = c.req.query('limit');
  const limit = limitRaw === undefined ? 50 : Number(limitRaw);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new HttpError(400, 'bad-request', 'limit must be 1 to 100.', { field: 'limit' });
  const cursor = c.req.query('cursor');
  if (cursor) {
    const m = /^(.{10,30})\|([\w-]{1,64})$/.exec(cursor);
    if (!m) throw new HttpError(400, 'bad-request', 'Bad cursor.', { field: 'cursor' });
    where.push('(created_at < ? OR (created_at = ? AND id < ?))');
    binds.push(m[1], m[1], m[2]);
  }
  const sql = `SELECT ${COLUMNS} FROM leads ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC, id DESC LIMIT ?`;
  const [list, counts, won] = await db.batch<unknown>([
    db.prepare(sql).bind(...binds, limit + 1),
    db.prepare('SELECT stage, status, completion, COUNT(*) AS n FROM leads GROUP BY stage, status, completion'),
    db.prepare("SELECT COALESCE(SUM(won_inr), 0) AS total FROM leads WHERE stage = 'won'"),
  ]);
  const rows = list!.results as LeadRow[];
  const more = rows.length > limit;
  const page = rows.slice(0, limit);
  const last = page.at(-1);
  const byStatus = zeroBy(LEAD_STATUSES);
  const partial = zeroBy(LEAD_STATUSES);
  const stages = zeroBy(ALL_LEAD_STAGES);
  const partialStages = zeroBy(ALL_LEAD_STAGES);
  for (const r of counts!.results as { stage: LeadStage; status: LeadStatus; completion: LeadCompletion; n: number }[]) {
    const isPartial = r.completion === 'partial';
    if (r.status in byStatus) (isPartial ? partial : byStatus)[r.status] += r.n;
    if (r.stage in stages) (isPartial ? partialStages : stages)[r.stage] += r.n;
  }
  const wonTotalInr = Number((won!.results[0] as { total?: number } | undefined)?.total ?? 0);
  return c.json<AdminLeadList>({ leads: page.map(toLead), nextCursor: more && last ? `${last.created_at}|${last.id}` : null, counts: byStatus, partial, stages, partialStages, wonTotalInr });
});

// ---------------------------------------------------------------- L5 CSV (before /leads/:id)

// (0010) 'stage' replaces the old 'status' column in place; source, contacted_at and won_inr come last, after the columns tools already read.
const CSV_COLUMNS = ['created_at', 'stage', 'kind', 'name', 'email', 'phone', 'brand', 'website', 'agency', 'package', 'videos', 'brands', 'objective', 'integration', 'must_haves', 'viewer_response', 'reference_links', 'brand_guide_url', 'message', 'note', 'completion', 'stopped_at_step', 'source', 'contacted_at', 'won_inr'];

/** Every cell quoted with " doubled; a cell that starts with =, +, -, @, a tab or a carriage return gets a leading '. */
export function csvCell(value: unknown): string {
  let s = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

function withOther(label: string, other: string): string {
  return other ? `${label}: ${other}` : label;
}

leads.get('/leads.csv', async (c) => {
  const { where, binds } = filters((k) => c.req.query(k));
  const { results } = await c.env.DB.prepare(`SELECT ${COLUMNS} FROM leads ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC, id DESC LIMIT 5000`)
    .bind(...binds)
    .all<LeadRow>();
  const lines = [CSV_COLUMNS.map(csvCell).join(',')];
  for (const r of results) {
    const l = toLead(r);
    const b = l.brief;
    const cells = [
      l.createdAt,
      l.stage,
      l.kind,
      l.name,
      l.email,
      l.phone,
      l.brand,
      b?.website ?? '',
      b?.isAgency ? 'yes' : '',
      b?.package ? briefLabel('package', b.package) : l.service,
      b?.videos ?? '',
      b?.brands ?? '',
      b?.objective ? withOther(briefLabel('objective', b.objective), b.objectiveOther) : '',
      b?.integration ? withOther(briefLabel('integration', b.integration), b.integrationOther) : '',
      b ? [...b.mustHaves.map((m) => (m === 'other' && b.mustHavesOther ? withOther(briefLabel('mustHave', m), b.mustHavesOther) : briefLabel('mustHave', m)))].join(' | ') : '',
      b?.viewerResponse ?? '',
      b?.referenceLinks.join(' | ') ?? '',
      b?.brandGuideUrl ?? '',
      l.message,
      l.note,
      l.completion,
      l.completion !== 'partial' ? '' : l.kind === 'question' ? 'before sending' : l.stepReached ? `${l.stepReached}: ${BRIEF_STEP_TITLES[l.stepReached as 1] ?? ''}` : '',
      l.source,
      l.contactedAt ?? '',
      l.wonInr ?? '',
    ];
    lines.push(cells.map(csvCell).join(','));
  }
  const day = new Date().toISOString().slice(0, 10);
  return c.body(`﻿${lines.join('\r\n')}\r\n`, 200, {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': `attachment; filename="kreators-enquiries-${day}.csv"`,
  });
});

// ---------------------------------------------------------------- L2 to L4

async function load(db: D1Database, id: string): Promise<LeadRow> {
  const row = await db.prepare(`SELECT ${COLUMNS} FROM leads WHERE id = ?`).bind(id).first<LeadRow>();
  if (!row) throw new HttpError(404, 'not-found', 'No enquiry with that id.');
  return row;
}

leads.get('/leads/:id', async (c) => c.json({ lead: toLead(await load(c.env.DB, c.req.param('id'))) }));

/** A whole-rupee deal value, or null to clear it. */
function wonValue(value: unknown): number | null {
  if (value === null) return null;
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > MAX_WON_INR) badField('The deal value is whole rupees, from 0 to 10,00,00,000.', 'wonInr');
  return value as number;
}

/** Free text under a limit (cleaned); undefined and null read as ''. */
function field(body: Record<string, unknown>, name: string, max: number, label: string, multiline = false): string {
  const v = body[name];
  if (v === undefined || v === null) return '';
  if (typeof v !== 'string') badField(`${name} must be text.`, name);
  const t = cleanText(v as string, { multiline });
  if (t.length > max) badField(`${label} is at most ${max} characters.`, name);
  return t;
}

/** SQLite's datetime('now') format, so every timestamp in the row reads alike. */
const stamp = (d = new Date()) => d.toISOString().slice(0, 19).replace('T', ' ');

leads.patch('/leads/:id', async (c) => {
  const db = c.env.DB;
  const id = c.req.param('id');
  const body = await readJson<{ stage?: unknown; status?: unknown; wonInr?: unknown; note?: unknown }>(c.req.raw);
  const row = await load(db, id);
  const current: LeadStage = row.stage ?? row.status;
  let stage: LeadStage | undefined;
  if (body.stage !== undefined) {
    if (!isLeadStage(body.stage)) badField(`stage must be one of ${STAGE_LIST}.`, 'stage');
    // (enq) Archived can be chosen from any stage; contacted_at, the deal value and the note stay as they are.
    stage = body.stage as LeadStage;
  } else if (body.status !== undefined) {
    // An older admin's move: the same status keeps the finer stage (Qualified stays Qualified under "contacted").
    if (!LEAD_STATUSES.includes(body.status as LeadStatus)) throw new HttpError(400, 'bad-request', 'status must be new, contacted or archived.', { field: 'status' });
    stage = body.status === leadStatusFor(current) ? current : (body.status as LeadStatus);
  }
  const next = stage ?? current;
  const sets: string[] = [];
  const binds: unknown[] = [];
  if (stage !== undefined && stage !== current) {
    sets.push("stage = ?, status = ?, status_at = datetime('now')");
    binds.push(stage, leadStatusFor(stage));
    if (LEAD_CONTACT_STAGES.includes(stage)) sets.push("contacted_at = COALESCE(contacted_at, datetime('now'))");
  }
  if (body.wonInr !== undefined) {
    const won = wonValue(body.wonInr);
    if (won !== null && next !== 'won') badField('Move the enquiry to Won before adding a deal value.', 'wonInr');
    sets.push('won_inr = ?');
    binds.push(won);
  }
  if (body.note !== undefined) {
    if (typeof body.note !== 'string') throw new HttpError(400, 'bad-request', 'note must be text.', { field: 'note' });
    const note = cleanText(body.note, { multiline: true });
    if (note.length > 2000) throw new HttpError(400, 'bad-request', 'The note is at most 2000 characters.', { field: 'note' });
    sets.push('note = ?');
    binds.push(note);
  }
  if (sets.length) await db.prepare(`UPDATE leads SET ${sets.join(', ')} WHERE id = ?`).bind(...binds, id).run();
  return c.json({ lead: toLead(await load(db, id)) });
});

// (enq) From any stage. A copy OpnForm already emailed (and keeps in its submissions) is not touched.
leads.delete('/leads/:id', async (c) => {
  const r = await c.env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(c.req.param('id')).run();
  if (!r.meta.changes) throw new HttpError(404, 'not-found', 'No enquiry with that id.');
  return c.body(null, 204);
});

// ---------------------------------------------------------------- L7 several at once

/** Validates POST /leads/bulk: the action, and 1 to LEAD_BULK_MAX distinct ids. */
export function parseLeadBulk(body: Record<string, unknown>): { action: LeadBulkAction; ids: string[] } {
  const action = body.action as LeadBulkAction;
  if (typeof action !== 'string' || !LEAD_BULK_ACTIONS.includes(action)) badField(`action must be one of ${LEAD_BULK_ACTIONS.join(', ')}.`, 'action');
  const raw = body.ids;
  if (!Array.isArray(raw) || !raw.length || !raw.every((x) => typeof x === 'string' && x.length > 0 && x.length <= 100)) badField('ids must be a list of enquiry ids.', 'ids');
  const ids = raw as string[];
  if (ids.length > LEAD_BULK_MAX) badField(`At most ${LEAD_BULK_MAX} enquiries at once.`, 'ids');
  if (new Set(ids).size !== ids.length) badField('Each enquiry id can be sent once.', 'ids');
  return { action, ids };
}

/** Back to Contacted once contacted, else New (unarchiveStageFor), as SQL over the row's own contacted_at. */
const UNARCHIVE_STAGE_SQL = "CASE WHEN contacted_at IS NULL OR contacted_at = '' THEN 'new' ELSE 'contacted' END";
const IN_IDS = 'id IN (SELECT value FROM json_each(?))';

leads.post('/leads/bulk', async (c) => {
  const db = c.env.DB;
  const { action, ids } = parseLeadBulk(await readJson<Record<string, unknown>>(c.req.raw));
  const list = JSON.stringify(ids);
  // One batch, one transaction: which ids exist, then the write, so `missing` and `done` describe exactly what the write met.
  const write =
    action === 'delete'
      ? db.prepare(`DELETE FROM leads WHERE ${IN_IDS}`).bind(list)
      : action === 'archive'
        ? db.prepare(`UPDATE leads SET stage = 'archived', status = ?, status_at = datetime('now') WHERE stage != 'archived' AND ${IN_IDS}`).bind(leadStatusFor('archived'), list)
        : db
            .prepare(`UPDATE leads SET stage = ${UNARCHIVE_STAGE_SQL}, status = ${statusOfStageSql(UNARCHIVE_STAGE_SQL)}, status_at = datetime('now') WHERE stage = 'archived' AND ${IN_IDS}`)
            .bind(list);
  const [found, wrote] = await db.batch<{ id: string }>([db.prepare(`SELECT id FROM leads WHERE ${IN_IDS}`).bind(list), write]);
  const there = new Set((found?.results ?? []).map((r) => r.id));
  // `done` is what the write changed: a row already as asked (archive of an archived one) is found, so not missing, but not done either.
  return c.json<AdminLeadBulkResult>({ done: Number(wrote?.meta?.changes ?? 0), missing: ids.filter((id) => !there.has(id)) });
});

// ---------------------------------------------------------------- L6 Add enquiry

const HAND_SOURCES: readonly LeadSource[] = LEAD_SOURCES.filter((s) => s !== 'form');
/** The earliest "received" date the admin takes: before the studio's site existed is a typo. */
const EARLIEST = Date.UTC(2020, 0, 1);

leads.post('/leads', async (c) => {
  const db = c.env.DB;
  const body = await readJson<Record<string, unknown>>(c.req.raw);
  if (!HAND_SOURCES.includes(body.source as LeadSource)) badField('source must be whatsapp, phone, email or other.', 'source');
  const kind = (body.kind ?? 'question') as LeadKind;
  if (!LEAD_KINDS.includes(kind)) badField('kind must be trial or question.', 'kind');
  const name = field(body, 'name', 120, 'The name');
  const email = field(body, 'email', 200, 'The email');
  const phone = field(body, 'phone', 40, 'The phone number');
  const brand = field(body, 'brand', 120, 'The brand');
  const service = field(body, 'service', 60, 'The package');
  const message = field(body, 'message', 4000, 'What they asked', true);
  const note = field(body, 'note', 2000, 'The note', true);
  if (email && !LEAD_EMAIL.test(email)) badField('That email address does not look right.', 'email');
  if (phone && !isPhone(phone)) badField('That phone number does not look right (7 to 15 digits).', 'phone');
  if (!name && !brand && !email && !phone) badField('Add a name, a brand, an email or a phone number.', 'name');
  const stage = (body.stage ?? 'new') as LeadStage;
  if (!isPipelineStage(stage)) badField(`stage must be one of ${LEAD_STAGES_TEXT}.`, 'stage');
  let won: number | null = null;
  if (body.wonInr !== undefined) {
    won = wonValue(body.wonInr);
    if (won !== null && stage !== 'won') badField('Move the enquiry to Won before adding a deal value.', 'wonInr');
  }
  const now = new Date();
  let received = now;
  if (body.receivedAt !== undefined && body.receivedAt !== null && body.receivedAt !== '') {
    const t = typeof body.receivedAt === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.test(body.receivedAt) ? Date.parse(body.receivedAt) : NaN;
    if (!Number.isFinite(t)) badField('receivedAt must be a date and time with its zone (ISO 8601).', 'receivedAt');
    if (t > now.getTime() + 5 * 60_000) badField('The date it came in cannot be in the future.', 'receivedAt');
    if (t < EARLIEST) badField('The date it came in is too far back.', 'receivedAt');
    received = new Date(t);
  }
  const id = crypto.randomUUID();
  const at = stamp(now);
  const moved = stage !== 'new';
  await db
    .prepare(
      `INSERT INTO leads (id, name, email, phone, service, message, ip_hash, kind, brand, brief, status, status_at, note, completion, created_at, updated_at, completed_at, stage, contacted_at, won_inr, source)
       VALUES (?, ?, ?, ?, ?, ?, 'admin', ?, ?, NULL, ?, ?, ?, 'complete', ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, name, email, phone, service, message, kind, brand, leadStatusFor(stage), moved ? at : null, note, stamp(received), at, stamp(received), stage, LEAD_CONTACT_STAGES.includes(stage) ? at : null, won, body.source)
    .run();
  return c.json({ lead: toLead(await load(db, id)) }, 201);
});
