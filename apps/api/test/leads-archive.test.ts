// (enq, 2026-12-01, the founder: "allow archive and delete for enquiries") Archive from any stage, Unarchive back to Contacted or New, the
// list's "All" (stage=unarchived) leaving Archived out of the list and the CSV while the counts stay by stage, Archived as its own filter,
// delete from any stage, and POST /api/admin/leads/bulk (archive, unarchive, delete) with its limits, unknown ids and the admin guard.
import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_LEAD_STAGES, LEAD_BULK_MAX, LEAD_STAGES, leadStatusFor, type AdminLead, type AdminLeadBulkResult, type AdminLeadList, type LeadStage } from '@kreators/shared';
import worker from '../src/index';
import { COOKIE, newSessionId, signToken } from '../src/auth';
import { installFakeCache, makeD1 } from './d1-sqlite';

const KEY = 'amber-basil-cedar-delta-1234';
const ORIGIN = 'https://kreators.test';

let d1: ReturnType<typeof makeD1>;
let env: Record<string, unknown>;
const ctx = { waitUntil: () => undefined, passThroughOnException: () => undefined } as unknown as ExecutionContext;

async function call(path: string, { method = 'GET', body, headers }: { method?: string; body?: unknown; headers?: Record<string, string> } = {}): Promise<Response> {
  const h: Record<string, string> = headers ?? { Authorization: `Bearer ${KEY}`, 'CF-Connecting-IP': '203.0.113.9' };
  if (body !== undefined) h['Content-Type'] = 'application/json';
  return worker.fetch(new Request(`${ORIGIN}/api/admin${path}`, { method, headers: h, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }), env as never, ctx);
}
async function ok<T>(path: string, opts: Parameters<typeof call>[1] = {}, status = 200): Promise<T> {
  const res = await call(path, opts);
  expect(res.status, `${opts.method ?? 'GET'} ${path}: ${res.status === status ? '' : await res.clone().text()}`).toBe(status);
  return (await res.json()) as T;
}
const patch = (id: string, body: unknown) => call(`/leads/${id}`, { method: 'PATCH', body });
const bulk = (body: unknown, headers?: Record<string, string>) => call('/leads/bulk', { method: 'POST', body, headers });
const row = (id: string) => d1.db.prepare('SELECT * FROM leads WHERE id = ?').get(id) as Record<string, unknown> | undefined;
const count = () => (d1.db.prepare('SELECT COUNT(*) AS n FROM leads').get() as { n: number }).n;
const names = (l: AdminLeadList) => l.leads.map((x) => x.name).sort();

/** A lead in a stage, written straight to the table (status in step); `contacted` sets contacted_at, `won` a deal value. */
function add(id: string, stage: LeadStage, o: { contacted?: boolean; won?: number; note?: string; partial?: boolean; created?: string } = {}) {
  d1.db
    .prepare(
      `INSERT INTO leads (id, name, email, ip_hash, stage, status, status_at, contacted_at, won_inr, note, completion, created_at)
       VALUES (?, ?, ?, 'h', ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      id,
      id,
      `${id}@example.com`,
      stage,
      leadStatusFor(stage),
      stage === 'new' ? null : '2026-11-20 09:00:00',
      o.contacted ? '2026-11-10 08:00:00' : null,
      o.won ?? null,
      o.note ?? '',
      o.partial ? 'partial' : 'complete',
      o.created ?? '2026-11-25 10:00:00',
    );
}

async function cookieFor(): Promise<string> {
  const sid = newSessionId();
  const now = Date.now();
  d1.db.exec(`INSERT INTO admin_sessions (id, created_at, expires_at, seen_at, ip_hash, agent) VALUES ('${sid}', ${now}, ${now + 3600_000}, ${now}, 'x', '')`);
  return `${COOKIE}=${await signToken(KEY, sid, Math.floor(now / 1000) + 3600)}`;
}

beforeEach(() => {
  d1 = makeD1();
  installFakeCache();
  env = { DB: d1.d1, ADMIN_KEY: KEY, PUBLIC_URL: ORIGIN };
});

describe('archive and unarchive one enquiry (PATCH stage)', () => {
  it.each(LEAD_STAGES.map((s) => [s]))('from %s: Archived, status archived, status_at stamped; contacted_at, the deal value and the note kept', async (stage) => {
    const contacted = stage !== 'new' && stage !== 'spam' && stage !== 'test';
    add('a', stage, { contacted, won: stage === 'won' ? 85000 : undefined, note: 'Keep me' });
    const before = row('a')!;
    const res = await patch('a', { stage: 'archived' });
    expect(res.status).toBe(200);
    const { lead } = (await res.json()) as { lead: AdminLead };
    expect(lead).toMatchObject({ stage: 'archived', status: 'archived', note: 'Keep me', contactedAt: before.contacted_at, wonInr: before.won_inr });
    const after = row('a')!;
    expect(after.status_at).not.toBe(before.status_at);
    expect(after.status_at).toBeTruthy();
  });

  it('archiving again changes nothing; out of Archived to any pipeline stage is allowed', async () => {
    add('a', 'archived', { contacted: true });
    const before = row('a')!;
    expect((await patch('a', { stage: 'archived' })).status).toBe(200);
    expect(row('a')).toEqual(before);
    for (const stage of LEAD_STAGES) {
      expect((await patch('a', { stage: 'archived' })).status, stage).toBe(200);
      expect((await patch('a', { stage })).status, stage).toBe(200);
      expect(row('a')).toMatchObject({ stage, status: leadStatusFor(stage), contacted_at: '2026-11-10 08:00:00' });
    }
  });

  it('a Won enquiry that is archived leaves the Won count and the total; its value comes back with it', async () => {
    add('w', 'won', { contacted: true, won: 50000 });
    expect((await ok<AdminLeadList>('/leads')).wonTotalInr).toBe(50000);
    await patch('w', { stage: 'archived' });
    const list = await ok<AdminLeadList>('/leads');
    expect(list.wonTotalInr).toBe(0);
    expect(list.stages).toMatchObject({ won: 0, archived: 1 });
    await patch('w', { stage: 'won' });
    expect((await ok<AdminLeadList>('/leads')).wonTotalInr).toBe(50000);
  });

  it('a deal value is still only for Won (an archived row cannot take one)', async () => {
    add('a', 'archived');
    const res = await patch('a', { wonInr: 1000 });
    expect(res.status).toBe(400);
    expect(((await res.json()) as { field: string }).field).toBe('wonInr');
  });
});

describe('"All" leaves Archived out; Archived is its own filter', () => {
  function seed() {
    add('n1', 'new', { created: '2026-11-25 10:00:01' });
    add('c1', 'contacted', { contacted: true, created: '2026-11-25 10:00:02' });
    add('w1', 'won', { contacted: true, won: 1000, created: '2026-11-25 10:00:03' });
    add('l1', 'lost', { contacted: true, created: '2026-11-25 10:00:04' });
    add('s1', 'spam', { created: '2026-11-25 10:00:05' });
    add('a1', 'archived', { created: '2026-11-25 10:00:06' });
    add('a2', 'archived', { contacted: true, created: '2026-11-25 10:00:07' });
    add('ap', 'archived', { partial: true, created: '2026-11-25 10:00:08' });
    add('np', 'new', { partial: true, created: '2026-11-25 10:00:09' });
  }

  it('the list: stage=unarchived has every stage but Archived; all (or none) still has every row', async () => {
    seed();
    expect(names(await ok<AdminLeadList>('/leads?stage=unarchived'))).toEqual(['c1', 'l1', 'n1', 'np', 's1', 'w1']);
    expect(names(await ok<AdminLeadList>('/leads?stage=all'))).toHaveLength(9);
    expect(names(await ok<AdminLeadList>('/leads'))).toHaveLength(9);
    expect(names(await ok<AdminLeadList>('/leads?stage=archived'))).toEqual(['a1', 'a2', 'ap']);
    // With the other filters.
    expect(names(await ok<AdminLeadList>('/leads?stage=unarchived&completion=partial'))).toEqual(['np']);
    expect(names(await ok<AdminLeadList>('/leads?stage=archived&completion=complete'))).toEqual(['a1', 'a2']);
    expect(names(await ok<AdminLeadList>('/leads?stage=unarchived&q=w1'))).toEqual(['w1']);
    // Paging stays within the filter.
    const first = await ok<AdminLeadList>('/leads?stage=unarchived&limit=4');
    expect(first.leads).toHaveLength(4);
    const next = await ok<AdminLeadList>(`/leads?stage=unarchived&limit=4&cursor=${encodeURIComponent(first.nextCursor!)}`);
    expect([...first.leads, ...next.leads].map((l) => l.name).sort()).toEqual(['c1', 'l1', 'n1', 'np', 's1', 'w1']);
    expect(next.nextCursor).toBeNull();
  });

  it('the counts are by stage over every row, whatever the filter: Archived counted on its own, never inside another stage', async () => {
    seed();
    for (const q of ['', '?stage=unarchived', '?stage=archived', '?stage=new']) {
      const l = await ok<AdminLeadList>(`/leads${q}`);
      expect(l.stages, q).toEqual({ new: 1, contacted: 1, qualified: 0, trial: 0, won: 1, lost: 1, spam: 1, test: 0, archived: 2 });
      expect(l.partialStages, q).toMatchObject({ new: 1, archived: 1 });
      expect(l.wonTotalInr, q).toBe(1000);
    }
  });

  it('the legacy status filter keeps its meaning (archived = every closed stage, Archived included)', async () => {
    seed();
    expect(names(await ok<AdminLeadList>('/leads?status=archived'))).toEqual(['a1', 'a2', 'ap', 'l1', 's1', 'w1']);
    expect(names(await ok<AdminLeadList>('/leads?status=new'))).toEqual(['n1', 'np']);
    expect(names(await ok<AdminLeadList>('/leads?status=contacted'))).toEqual(['c1']);
  });

  it('the CSV follows the same rule: All without Archived, the Archived tab only Archived', async () => {
    seed();
    const csvNames = async (q: string) => {
      const res = await call(`/leads.csv${q}`);
      expect(res.status).toBe(200);
      const lines = (await res.text()).replace(/^﻿/, '').split('\r\n').filter(Boolean).slice(1);
      return lines.map((l) => /^"[^"]*","([^"]*)","[^"]*","([^"]*)"/.exec(l)!).map((m) => `${m[2]}:${m[1]}`).sort();
    };
    expect(await csvNames('?stage=unarchived')).toEqual(['c1:contacted', 'l1:lost', 'n1:new', 'np:new', 's1:spam', 'w1:won']);
    expect(await csvNames('?stage=archived')).toEqual(['a1:archived', 'a2:archived', 'ap:archived']);
    expect(await csvNames('')).toHaveLength(9);
  });

  it('an unknown stage filter is still a 400, in the list and the CSV', async () => {
    for (const q of ['?stage=closed', '?stage=Unarchived', '?stage=not-archived']) {
      expect((await call(`/leads${q}`)).status, q).toBe(400);
      expect((await call(`/leads.csv${q}`)).status, `csv ${q}`).toBe(400);
    }
  });
});

describe('POST /api/admin/leads/bulk', () => {
  it('archive: every stage to Archived in one go; contacted_at, values and notes kept; one already archived is left untouched, not done, not missing', async () => {
    for (const s of ALL_LEAD_STAGES) add(s, s, { contacted: s === 'won' || s === 'qualified', won: s === 'won' ? 9000 : undefined, note: `n-${s}` });
    const before = Object.fromEntries(ALL_LEAD_STAGES.map((s) => [s, row(s)!]));
    const res = await bulk({ action: 'archive', ids: [...ALL_LEAD_STAGES] });
    expect(res.status).toBe(200);
    expect((await res.json()) as AdminLeadBulkResult).toEqual({ done: ALL_LEAD_STAGES.length - 1, missing: [] });
    for (const s of ALL_LEAD_STAGES) {
      const r = row(s)!;
      expect(r, s).toMatchObject({ stage: 'archived', status: 'archived', contacted_at: before[s]!.contacted_at, won_inr: before[s]!.won_inr, note: `n-${s}` });
      if (s === 'archived') expect(r.status_at).toBe(before[s]!.status_at);
      else expect(r.status_at, s).not.toBe(before[s]!.status_at);
    }
  });

  it('unarchive: back to Contacted when it was contacted, else New; a row that is not archived is left alone and not counted as done', async () => {
    add('was-contacted', 'archived', { contacted: true });
    add('never-contacted', 'archived');
    add('still-won', 'won', { contacted: true, won: 5000 });
    const res = await bulk({ action: 'unarchive', ids: ['was-contacted', 'never-contacted', 'still-won'] });
    expect((await res.json()) as AdminLeadBulkResult).toEqual({ done: 2, missing: [] });
    expect(row('was-contacted')).toMatchObject({ stage: 'contacted', status: 'contacted', contacted_at: '2026-11-10 08:00:00' });
    expect(row('never-contacted')).toMatchObject({ stage: 'new', status: 'new', contacted_at: null });
    expect(row('never-contacted')!.status_at).not.toBe('2026-11-20 09:00:00');
    expect(row('still-won')).toMatchObject({ stage: 'won', status: 'archived', won_inr: 5000, status_at: '2026-11-20 09:00:00' });
    // The admin reads them back in their stages.
    const list = await ok<AdminLeadList>('/leads?stage=unarchived');
    expect(list.stages).toMatchObject({ new: 1, contacted: 1, won: 1, archived: 0 });
  });

  it('delete: gone for good from any stage; unknown ids are listed in missing, in the order sent', async () => {
    for (const s of ALL_LEAD_STAGES) add(s, s, { partial: s === 'trial' });
    add('keep', 'new');
    const res = await bulk({ action: 'delete', ids: ['nope-1', ...ALL_LEAD_STAGES, 'nope-2'] });
    expect(res.status).toBe(200);
    expect((await res.json()) as AdminLeadBulkResult).toEqual({ done: ALL_LEAD_STAGES.length, missing: ['nope-1', 'nope-2'] });
    expect(count()).toBe(1);
    expect(row('keep')).toBeTruthy();
    // Again: all missing now, and nothing else moves.
    expect((await (await bulk({ action: 'delete', ids: ['new', 'won'] })).json()) as AdminLeadBulkResult).toEqual({ done: 0, missing: ['new', 'won'] });
    expect(count()).toBe(1);
  });

  it('unknown ids in archive and unarchive are reported, the rest still go', async () => {
    add('a', 'new');
    expect((await (await bulk({ action: 'archive', ids: ['x', 'a'] })).json()) as AdminLeadBulkResult).toEqual({ done: 1, missing: ['x'] });
    expect(row('a')!.stage).toBe('archived');
    expect((await (await bulk({ action: 'unarchive', ids: ['a', 'y'] })).json()) as AdminLeadBulkResult).toEqual({ done: 1, missing: ['y'] });
    expect(row('a')!.stage).toBe('new');
  });

  it(`takes 1 to ${LEAD_BULK_MAX} ids`, async () => {
    const ids = Array.from({ length: LEAD_BULK_MAX }, (_, i) => `id-${i}`);
    for (const id of ids) add(id, 'spam');
    const res = await bulk({ action: 'archive', ids });
    expect(res.status).toBe(200);
    expect((await res.json()) as AdminLeadBulkResult).toEqual({ done: LEAD_BULK_MAX, missing: [] });
    expect((d1.db.prepare("SELECT COUNT(*) AS n FROM leads WHERE stage = 'archived'").get() as { n: number }).n).toBe(LEAD_BULK_MAX);
  });

  it.each([
    [{ action: 'archive', ids: [] }, 'ids'],
    [{ action: 'archive', ids: Array.from({ length: LEAD_BULK_MAX + 1 }, (_, i) => `id-${i}`) }, 'ids'],
    [{ action: 'archive', ids: ['a', 'b', 'a'] }, 'ids'],
    [{ action: 'archive', ids: ['a', ''] }, 'ids'],
    [{ action: 'archive', ids: ['a', 7] }, 'ids'],
    [{ action: 'archive', ids: ['x'.repeat(101)] }, 'ids'],
    [{ action: 'archive', ids: 'a' }, 'ids'],
    [{ action: 'archive' }, 'ids'],
    [{ action: 'explode', ids: ['a'] }, 'action'],
    [{ action: 'set', ids: ['a'] }, 'action'],
    [{ ids: ['a'] }, 'action'],
  ])('%j is a 400 naming %s, and nothing changes', async (body, field) => {
    add('a', 'new');
    add('b', 'won', { won: 10 });
    const before = d1.db.prepare('SELECT * FROM leads ORDER BY id').all();
    const res = await bulk(body);
    expect(res.status).toBe(400);
    expect(((await res.json()) as { field: string }).field).toBe(field);
    expect(d1.db.prepare('SELECT * FROM leads ORDER BY id').all()).toEqual(before);
  });

  it('a body that is not JSON is a 400', async () => {
    const res = await bulk('not json');
    expect(res.status).toBe(400);
  });

  it('needs the admin: 401 without credentials, 403 for a cookie write without Origin or from another site, 200 from this site', async () => {
    add('a', 'new');
    const body = { action: 'archive', ids: ['a'] };
    const none = await bulk(body, { 'CF-Connecting-IP': '203.0.113.9' });
    expect(none.status).toBe(401);
    expect(((await none.json()) as { code: string }).code).toBe('locked');
    const wrongKey = await bulk(body, { Authorization: 'Bearer not-the-key-at-all-12345' });
    expect(wrongKey.status).toBe(401);
    const cookie = await cookieFor();
    expect((await bulk(body, { Cookie: cookie })).status).toBe(403);
    expect((await bulk(body, { Cookie: cookie, Origin: 'https://evil.test' })).status).toBe(403);
    expect((await bulk(body, { Cookie: cookie, Origin: ORIGIN, 'Sec-Fetch-Site': 'cross-site' })).status).toBe(403);
    expect(row('a')!.stage).toBe('new');
    const fine = await bulk(body, { Cookie: cookie, Origin: ORIGIN, 'Sec-Fetch-Site': 'same-origin' });
    expect(fine.status).toBe(200);
    expect(row('a')!.stage).toBe('archived');
  });

  it('the single routes need the admin too (PATCH to Archived, DELETE)', async () => {
    add('a', 'new');
    const anon = { 'CF-Connecting-IP': '203.0.113.9' };
    expect((await call('/leads/a', { method: 'PATCH', body: { stage: 'archived' }, headers: { ...anon } })).status).toBe(401);
    expect((await call('/leads/a', { method: 'DELETE', headers: { ...anon } })).status).toBe(401);
    const cookie = await cookieFor();
    expect((await call('/leads/a', { method: 'DELETE', headers: { Cookie: cookie } })).status).toBe(403);
    expect(row('a')!.stage).toBe('new');
  });
});
