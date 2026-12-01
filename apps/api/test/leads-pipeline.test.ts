// (lead pipeline, migration 0010, founder answer 24) Stages new · contacted · qualified · trial · won · lost · spam · test, contacted_at set
// once, the deal value when won, "Add enquiry" for WhatsApp and phone leads, the daily cleanup of untouched partial leads, and the
// migration itself on rows from before it.
import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_LEAD_STAGES, leadStatusFor, LEAD_STAGES, type AdminLead, type AdminLeadList } from '@kreators/shared';
import worker from '../src/index';
import { CLEANUP_PARTIAL_SQL, PARTIAL_LEAD_TTL_DAYS, runLeadHousekeeping, SYNC_LEGACY_STATUS_SQL } from '../src/leadPipeline';
import { applyMigration, installFakeCache, makeD1 } from './d1-sqlite';

const KEY = 'amber-basil-cedar-delta-1234';
const ORIGIN = 'https://kreators.test';

let d1: ReturnType<typeof makeD1>;
let env: Record<string, unknown>;
const ctx = { waitUntil: () => undefined, passThroughOnException: () => undefined } as unknown as ExecutionContext;

async function call(path: string, { method = 'GET', body, auth = true }: { method?: string; body?: unknown; auth?: boolean } = {}): Promise<Response> {
  const headers: Record<string, string> = { 'CF-Connecting-IP': '203.0.113.9' };
  if (auth) headers.Authorization = `Bearer ${KEY}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  return worker.fetch(new Request(`${ORIGIN}/api/admin${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }), env as never, ctx);
}
async function ok<T>(path: string, opts: Parameters<typeof call>[1] = {}, status = 200): Promise<T> {
  const res = await call(path, opts);
  expect(res.status, `${opts.method ?? 'GET'} ${path}: ${res.status === status ? '' : await res.clone().text()}`).toBe(status);
  return (await res.json()) as T;
}
const patch = (id: string, body: unknown) => call(`/leads/${id}`, { method: 'PATCH', body });
const lead = async (id: string) => (await ok<{ lead: AdminLead }>(`/leads/${id}`)).lead;
const row = (id: string) => d1.db.prepare('SELECT * FROM leads WHERE id = ?').get(id) as Record<string, unknown>;

async function sendForm(name: string, ip = '198.51.100.7'): Promise<string> {
  const res = await worker.fetch(
    new Request(`${ORIGIN}/api/contact`, {
      method: 'POST',
      body: JSON.stringify({ kind: 'question', name, email: `${name.toLowerCase()}@example.com`, phone: '', service: '', message: 'Hi' }),
      headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip, Origin: ORIGIN },
    }),
    env as never,
    ctx,
  );
  expect(res.status).toBe(201);
  return (d1.db.prepare('SELECT id FROM leads WHERE name = ?').get(name) as { id: string }).id;
}

beforeEach(() => {
  d1 = makeD1();
  installFakeCache();
  env = { DB: d1.d1, ADMIN_KEY: KEY, PUBLIC_URL: ORIGIN };
});

describe('auth: every new route is behind the admin guard', () => {
  it.each([
    ['GET', '/leads?stage=won', undefined],
    ['POST', '/leads', { source: 'whatsapp', name: 'A' }],
    ['PATCH', '/leads/x', { stage: 'won' }],
    ['GET', '/reports', undefined],
    ['GET', '/reports/growth-audit-2026-11-30', undefined],
  ])('%s %s without a session or key is 401 and does nothing', async (method, path, body) => {
    const res = await call(path, { method, body, auth: false });
    expect(res.status).toBe(401);
    expect(((await res.json()) as { code: string }).code).toBe('locked');
    expect(d1.db.prepare('SELECT COUNT(*) AS n FROM leads').get()).toEqual({ n: 0 });
  });

  it('a wrong key is 401 too', async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/api/admin/reports`, { headers: { Authorization: 'Bearer not-the-key-at-all-12345' } }), env as never, ctx);
    expect(res.status).toBe(401);
  });
});

describe('stages', () => {
  it('a sent enquiry starts in New; the stage moves, status follows, contacted_at is set once', async () => {
    const id = await sendForm('Ravi');
    expect(await lead(id)).toMatchObject({ stage: 'new', status: 'new', contactedAt: null, wonInr: null, source: 'form' });

    expect((await patch(id, { stage: 'contacted' })).status).toBe(200);
    const first = row(id);
    expect(first).toMatchObject({ stage: 'contacted', status: 'contacted' });
    expect(first.contacted_at).toBeTruthy();
    expect(first.status_at).toBeTruthy();

    d1.db.prepare("UPDATE leads SET contacted_at = '2026-01-02 03:04:05' WHERE id = ?").run(id);
    for (const stage of ['qualified', 'trial', 'new', 'trial'] as const) {
      const l = (await ((await patch(id, { stage })).json() as Promise<{ lead: AdminLead }>)).lead;
      expect(l).toMatchObject({ stage, status: leadStatusFor(stage), contactedAt: '2026-01-02 03:04:05' });
    }
  });

  it('won with a deal value: the list adds up the Won values; a value needs Won', async () => {
    const a = await sendForm('Asha');
    const b = await sendForm('Bala');
    expect((await patch(a, { wonInr: 50000 })).status).toBe(400);
    const won = await patch(a, { stage: 'won', wonInr: 85000 });
    expect(won.status).toBe(200);
    expect(((await won.json()) as { lead: AdminLead }).lead).toMatchObject({ stage: 'won', status: 'archived', wonInr: 85000 });
    expect((await patch(b, { stage: 'won' })).status).toBe(200);
    expect((await patch(b, { wonInr: 150000 })).status).toBe(200);
    const list = await ok<AdminLeadList>('/leads?stage=won');
    expect(list.leads.map((l) => l.name).sort()).toEqual(['Asha', 'Bala']);
    expect(list.wonTotalInr).toBe(235000);
    expect(list.stages).toMatchObject({ won: 2, new: 0 });
    // Clearing the value is fine at any stage; the value stays (unused) if the stage moves on.
    expect((await patch(b, { wonInr: null })).status).toBe(200);
    expect((await patch(a, { stage: 'lost' })).status).toBe(200);
    expect(await lead(a)).toMatchObject({ stage: 'lost', wonInr: 85000 });
    expect((await ok<AdminLeadList>('/leads')).wonTotalInr).toBe(0);
  });

  it.each([
    [{ stage: 'won', wonInr: -1 }],
    [{ stage: 'won', wonInr: 10.5 }],
    [{ stage: 'won', wonInr: '5000' }],
    [{ stage: 'won', wonInr: 100_000_001 }],
  ])('a bad deal value %j is a 400 naming wonInr, and nothing changes', async (body) => {
    const id = await sendForm('Ravi');
    const res = await patch(id, body);
    expect(res.status).toBe(400);
    expect(((await res.json()) as { field: string }).field).toBe('wonInr');
    expect(row(id)).toMatchObject({ stage: 'new', won_inr: null });
  });

  it('spam, test and archived never set contacted_at; an unknown stage is a 400', async () => {
    const id = await sendForm('Bot');
    await patch(id, { stage: 'spam' });
    expect(row(id)).toMatchObject({ stage: 'spam', status: 'archived', contacted_at: null });
    await patch(id, { stage: 'test' });
    expect(row(id).contacted_at).toBeNull();
    // (enq) Archived can be chosen now, from any stage (leads-archive.test.ts has the rest).
    expect((await patch(id, { stage: 'archived' })).status).toBe(200);
    expect(row(id)).toMatchObject({ stage: 'archived', status: 'archived', contacted_at: null });
    for (const stage of ['closed', 'unarchived', 'all', '', 7]) {
      const res = await patch(id, { stage });
      expect(res.status, String(stage)).toBe(400);
      expect(((await res.json()) as { field: string }).field).toBe('stage');
    }
    expect(row(id).stage).toBe('archived');
  });

  it("an older admin's status move still works: the same status keeps the finer stage", async () => {
    const id = await sendForm('Ravi');
    await patch(id, { stage: 'qualified' });
    await patch(id, { status: 'contacted' });
    expect(row(id)).toMatchObject({ stage: 'qualified', status: 'contacted' });
    await patch(id, { status: 'archived' });
    expect(row(id)).toMatchObject({ stage: 'archived', status: 'archived' });
    await patch(id, { status: 'new' });
    expect(row(id)).toMatchObject({ stage: 'new', status: 'new' });
    expect((await patch(id, { status: 'won' })).status).toBe(400);
  });

  it('(enq) delete for good from any stage; a missing one is a 404', async () => {
    for (const [i, stage] of ALL_LEAD_STAGES.entries()) {
      const id = await sendForm(`R${stage}`, `198.51.100.${20 + i}`);
      if (stage !== 'new') expect((await patch(id, { stage })).status, stage).toBe(200);
      expect((await call(`/leads/${id}`, { method: 'DELETE' })).status, stage).toBe(204);
      expect(row(id)).toBeUndefined();
      expect((await call(`/leads/${id}`, { method: 'DELETE' })).status, `${stage} again`).toBe(404);
    }
    expect(d1.db.prepare('SELECT COUNT(*) AS n FROM leads').get()).toEqual({ n: 0 });
  });

  it('filters by stage and source, counts every stage, and refuses an unknown one', async () => {
    const a = await sendForm('Asha');
    await sendForm('Bala');
    await patch(a, { stage: 'qualified' });
    await ok('/leads', { method: 'POST', body: { source: 'phone', name: 'Caller', phone: '+91 98450 12345' } }, 201);
    const all = await ok<AdminLeadList>('/leads');
    expect(all.stages).toEqual({ new: 2, contacted: 0, qualified: 1, trial: 0, won: 0, lost: 0, spam: 0, test: 0, archived: 0 });
    expect(all.counts).toEqual({ new: 2, contacted: 1, archived: 0 });
    expect((await ok<AdminLeadList>('/leads?stage=qualified')).leads.map((l) => l.name)).toEqual(['Asha']);
    expect((await ok<AdminLeadList>('/leads?stage=new&source=phone')).leads.map((l) => l.name)).toEqual(['Caller']);
    expect((await ok<AdminLeadList>('/leads?status=contacted')).leads.map((l) => l.name)).toEqual(['Asha']);
    expect((await call('/leads?stage=closed')).status).toBe(400);
    expect((await call('/leads?source=fax')).status).toBe(400);
  });

  it('the CSV has the stage in place of the old status, and source, contacted_at and won_inr at the end', async () => {
    const id = await sendForm('Ravi');
    await patch(id, { stage: 'won', wonInr: 50000 });
    const res = await call('/leads.csv?stage=won');
    const [head, line] = (await res.text()).replace(/^\uFEFF/, '').split('\r\n');
    expect(head!.split(',').slice(0, 3)).toEqual(['"created_at"', '"stage"', '"kind"']);
    expect(head!.split(',').slice(-5)).toEqual(['"completion"', '"stopped_at_step"', '"source"', '"contacted_at"', '"won_inr"']);
    expect(line).toContain('"won"');
    expect(line).toMatch(/"form","\d{4}-\d{2}-\d{2} [\d:]{8}","50000"$/);
  });
});

describe('Add enquiry (POST /api/admin/leads)', () => {
  it('a WhatsApp lead with a name and phone: a complete row, source whatsapp, never an address hash', async () => {
    const { lead: l } = await ok<{ lead: AdminLead }>('/leads', { method: 'POST', body: { source: 'whatsapp', name: ' Meera ', phone: '98450 12345', brand: 'Tea Co', service: '10 videos', message: 'Saw the reels.\nCan we talk?', note: 'Warm' } }, 201);
    expect(l).toMatchObject({ name: 'Meera', phone: '98450 12345', brand: 'Tea Co', service: '10 videos', message: 'Saw the reels.\nCan we talk?', note: 'Warm', source: 'whatsapp', kind: 'question', stage: 'new', status: 'new', completion: 'complete', contactedAt: null, brief: null });
    expect(row(l.id)).toMatchObject({ ip_hash: 'admin', draft_id: null });
    expect((await ok<AdminLeadList>('/leads?stage=new')).leads.map((x) => x.id)).toEqual([l.id]);
  });

  it('added straight into a stage: contacted sets contacted_at; won takes a deal value', async () => {
    const c = (await ok<{ lead: AdminLead }>('/leads', { method: 'POST', body: { source: 'phone', name: 'Caller', stage: 'contacted' } }, 201)).lead;
    expect(c).toMatchObject({ stage: 'contacted', status: 'contacted' });
    expect(c.contactedAt).toBeTruthy();
    expect(c.statusAt).toBeTruthy();
    const w = (await ok<{ lead: AdminLead }>('/leads', { method: 'POST', body: { source: 'email', kind: 'trial', name: 'Won Co', email: 'a@won.co', stage: 'won', wonInr: 150000 } }, 201)).lead;
    expect(w).toMatchObject({ stage: 'won', status: 'archived', wonInr: 150000, kind: 'trial' });
    const s = (await ok<{ lead: AdminLead }>('/leads', { method: 'POST', body: { source: 'other', brand: 'Spam Inc', stage: 'spam' } }, 201)).lead;
    expect(s).toMatchObject({ stage: 'spam', contactedAt: null });
  });

  it('when it came in: a past time is kept (as UTC), the future is refused', async () => {
    const at = '2026-11-28T10:30:00.000+05:30';
    const l = (await ok<{ lead: AdminLead }>('/leads', { method: 'POST', body: { source: 'whatsapp', name: 'Old', receivedAt: at } }, 201)).lead;
    expect(l.createdAt).toBe('2026-11-28 05:00:00');
    const future = new Date(Date.now() + 3600_000).toISOString();
    for (const receivedAt of [future, '2026-11-28', 'yesterday', '1999-01-01T00:00:00Z']) {
      const res = await call('/leads', { method: 'POST', body: { source: 'whatsapp', name: 'X', receivedAt } });
      expect(res.status, receivedAt).toBe(400);
      expect(((await res.json()) as { field: string }).field).toBe('receivedAt');
    }
  });

  it.each([
    [{ source: 'form', name: 'A' }, 'source'],
    [{ name: 'A' }, 'source'],
    [{ source: 'whatsapp' }, 'name'],
    [{ source: 'whatsapp', name: '   ' }, 'name'],
    [{ source: 'email', name: 'A', email: 'not-an-email' }, 'email'],
    [{ source: 'phone', name: 'A', phone: '12' }, 'phone'],
    [{ source: 'phone', name: 'A', kind: 'spam' }, 'kind'],
    [{ source: 'phone', name: 'A', stage: 'archived' }, 'stage'],
    [{ source: 'phone', name: 'A', wonInr: 5000 }, 'wonInr'],
    [{ source: 'phone', name: 'x'.repeat(121) }, 'name'],
    [{ source: 'phone', name: 'A', message: 42 }, 'message'],
  ])('%j is a 400 naming %s, and nothing is stored', async (body, field) => {
    const res = await call('/leads', { method: 'POST', body });
    expect(res.status).toBe(400);
    expect(((await res.json()) as { field: string }).field).toBe(field);
    expect(d1.db.prepare('SELECT COUNT(*) AS n FROM leads').get()).toEqual({ n: 0 });
  });
});

describe('daily housekeeping (cron)', () => {
  const ago = (days: number) => `datetime('now', '-${days} days')`;
  function seed() {
    const ins = (id: string, cols: Record<string, string>) => {
      const base: Record<string, string> = { id: `'${id}'`, name: `'${id}'`, email: "'x@example.com'", ip_hash: "'h'", completion: "'partial'", created_at: ago(200), updated_at: ago(181) };
      const all = { ...base, ...cols };
      d1.db.exec(`INSERT INTO leads (${Object.keys(all).join(', ')}) VALUES (${Object.values(all).join(', ')})`);
    };
    ins('old-untouched', {});
    ins('old-no-updated-at', { updated_at: 'NULL' });
    ins('recent-save', { updated_at: ago(179) });
    ins('old-with-note', { note: "'Called her'" });
    ins('old-contacted', { stage: "'contacted'", status: "'contacted'", status_at: ago(190), contacted_at: ago(190) });
    ins('old-spam', { stage: "'spam'", status: "'archived'", status_at: ago(190) });
    ins('old-moved-back', { status_at: ago(190) });
    ins('old-complete', { completion: "'complete'" });
    ins('old-legacy-archived', { stage: "'archived'", status: "'archived'", status_at: ago(300) });
  }
  const ids = () => (d1.db.prepare('SELECT id FROM leads ORDER BY id').all() as { id: string }[]).map((r) => r.id);

  it(`deletes only untouched partial leads whose last save is over ${PARTIAL_LEAD_TTL_DAYS} days old, and is safe to run again`, async () => {
    seed();
    const first = await runLeadHousekeeping(d1.d1);
    expect(first).toEqual({ deletedPartials: 2, syncedStages: 0 });
    expect(ids()).toEqual(['old-complete', 'old-contacted', 'old-legacy-archived', 'old-moved-back', 'old-spam', 'old-with-note', 'recent-save']);
    expect(await runLeadHousekeeping(d1.d1)).toEqual({ deletedPartials: 0, syncedStages: 0 });
  });

  it('the cleanup SQL selects exactly those rows', () => {
    seed();
    const select = CLEANUP_PARTIAL_SQL.replace(/^DELETE FROM leads/, 'SELECT id FROM leads') + ' ORDER BY id';
    expect((d1.db.prepare(select).all() as { id: string }[]).map((r) => r.id)).toEqual(['old-no-updated-at', 'old-untouched']);
  });

  it('the scheduled handler runs it', async () => {
    seed();
    const pending: Promise<unknown>[] = [];
    const sctx = { waitUntil: (p: Promise<unknown>) => pending.push(p), passThroughOnException: () => undefined } as unknown as ExecutionContext;
    await (worker as unknown as { scheduled: (e: unknown, env: unknown, ctx: ExecutionContext) => Promise<void> }).scheduled({ cron: '17 3 * * *', scheduledTime: Date.now() }, env, sctx);
    await Promise.all(pending);
    expect(ids()).not.toContain('old-untouched');
    expect(ids()).toContain('recent-save');
  });

  it('repairs the stage of rows an older Worker moved (status only), and leaves matching rows alone', async () => {
    const id = (n: string) => `'${n}'`;
    const ins = (n: string, stage: string, status: string, statusAt = 'NULL') =>
      d1.db.exec(`INSERT INTO leads (id, name, email, ip_hash, stage, status, status_at) VALUES (${id(n)}, ${id(n)}, '', 'h', '${stage}', '${status}', ${statusAt})`);
    ins('old-contacted', 'new', 'contacted', "'2026-11-01 10:00:00'");
    ins('old-archived', 'qualified', 'archived', "'2026-11-02 10:00:00'");
    ins('old-reopened', 'won', 'new', "'2026-11-03 10:00:00'");
    for (const s of LEAD_STAGES) ins(`ok-${s}`, s, leadStatusFor(s));
    const r = await d1.d1.prepare(SYNC_LEGACY_STATUS_SQL).run();
    expect(r.meta.changes).toBe(3);
    expect(d1.db.prepare("SELECT stage, contacted_at FROM leads WHERE id = 'old-contacted'").get()).toEqual({ stage: 'contacted', contacted_at: '2026-11-01 10:00:00' });
    expect(d1.db.prepare("SELECT stage FROM leads WHERE id = 'old-archived'").get()).toEqual({ stage: 'archived' });
    expect(d1.db.prepare("SELECT stage FROM leads WHERE id = 'old-reopened'").get()).toEqual({ stage: 'new' });
    for (const s of LEAD_STAGES) expect(d1.db.prepare(`SELECT stage FROM leads WHERE id = 'ok-${s}'`).get()).toEqual({ stage: s });
    expect((await d1.d1.prepare(SYNC_LEGACY_STATUS_SQL).run()).meta.changes).toBe(0);
  });
});

describe('migration 0010 on rows from before it', () => {
  it('maps new, contacted and archived; contacted_at from status_at for Contacted rows only; re-running the updates changes nothing', async () => {
    d1 = makeD1({ before: '0010_lead_pipeline.sql' });
    const ins = (n: string, status: string, statusAt: string | null) =>
      d1.db.prepare("INSERT INTO leads (id, name, email, ip_hash, status, status_at, created_at) VALUES (?, ?, '', 'h', ?, ?, '2026-10-01 09:00:00')").run(n, n, status, statusAt);
    ins('a-new', 'new', null);
    ins('b-contacted', 'contacted', '2026-10-02 11:00:00');
    ins('c-archived', 'archived', '2026-10-03 12:00:00');
    ins('d-contacted-no-time', 'contacted', null);
    applyMigration(d1.db, '0010_lead_pipeline.sql');
    const all = d1.db.prepare('SELECT id, status, stage, contacted_at, won_inr, source FROM leads ORDER BY id').all();
    expect(all).toEqual([
      { id: 'a-new', status: 'new', stage: 'new', contacted_at: null, won_inr: null, source: 'form' },
      { id: 'b-contacted', status: 'contacted', stage: 'contacted', contacted_at: '2026-10-02 11:00:00', won_inr: null, source: 'form' },
      { id: 'c-archived', status: 'archived', stage: 'archived', contacted_at: null, won_inr: null, source: 'form' },
      { id: 'd-contacted-no-time', status: 'contacted', stage: 'contacted', contacted_at: null, won_inr: null, source: 'form' },
    ]);
    // The data statements of 0010 again: nothing moves.
    d1.db.exec("UPDATE leads SET stage = status WHERE stage = 'new' AND status IN ('contacted', 'archived')");
    d1.db.exec("UPDATE leads SET contacted_at = status_at WHERE contacted_at IS NULL AND status = 'contacted' AND status_at IS NOT NULL");
    expect(d1.db.prepare('SELECT id, status, stage, contacted_at, won_inr, source FROM leads ORDER BY id').all()).toEqual(all);
    // The API reads the migrated rows.
    env = { DB: d1.d1, ADMIN_KEY: KEY, PUBLIC_URL: ORIGIN };
    const list = await ok<AdminLeadList>('/leads');
    expect(list.stages).toMatchObject({ new: 1, contacted: 2, archived: 1 });
  });

  it('the columns refuse what the API would never write', () => {
    const bad = [
      "INSERT INTO leads (id, name, email, ip_hash, stage) VALUES ('x', 'x', '', 'h', 'closed')",
      "INSERT INTO leads (id, name, email, ip_hash, source) VALUES ('x', 'x', '', 'h', 'fax')",
      "INSERT INTO leads (id, name, email, ip_hash, won_inr) VALUES ('x', 'x', '', 'h', -5)",
      "INSERT INTO leads (id, name, email, ip_hash, won_inr) VALUES ('x', 'x', '', 'h', 12.5)",
      "INSERT INTO leads (id, name, email, ip_hash, won_inr) VALUES ('x', 'x', '', 'h', 100000001)",
    ];
    for (const sql of bad) expect(() => d1.db.exec(sql), sql).toThrow(/CHECK/);
    d1.db.exec("INSERT INTO leads (id, name, email, ip_hash, won_inr) VALUES ('ok', 'x', '', 'h', 85000)");
  });
});
