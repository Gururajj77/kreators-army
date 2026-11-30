// (form7) The guided brief saves as it goes: POST /api/contact/draft upserts one partial lead per form session, the send turns
// that row into the complete lead, and the draft endpoint has the sent form's checks, size limit and honeypot. (answer 25) The hourly
// limit counts sent briefs only (5 per address); drafts never use it up and have a flood guard of their own.
import { beforeEach, describe, expect, it } from 'vitest';
import type { AdminLead, AdminLeadList } from '@kreators/shared';
import worker from '../src/index';
import { DRAFT_HOURLY_LIMIT, HOURLY_LIMIT, MAX_DRAFT_SAVES } from '../src/routes/contact';
import { installFakeCache, makeD1 } from './d1-sqlite';

const KEY = 'amber-basil-cedar-delta-1234';
const ORIGIN = 'https://kreators.test';
const DRAFT = 'b1c2d3e4-f5a6-4b7c-8d9e-0f1a2b3c4d5e';

let d1: ReturnType<typeof makeD1>;
let env: Record<string, unknown>;
const ctx = { waitUntil: () => undefined, passThroughOnException: () => undefined } as unknown as ExecutionContext;

async function post(path: string, body: unknown, ip = '198.51.100.7', type = 'application/json'): Promise<Response> {
  return worker.fetch(
    new Request(`${ORIGIN}${path}`, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body), headers: { 'Content-Type': type, 'CF-Connecting-IP': ip, Origin: ORIGIN } }),
    env as never,
    ctx,
  );
}
async function admin<T>(path: string): Promise<T> {
  const res = await worker.fetch(new Request(`${ORIGIN}/api/admin${path}`, { headers: { Authorization: `Bearer ${KEY}`, 'CF-Connecting-IP': '203.0.113.9' } }), env as never, ctx);
  expect(res.status).toBe(200);
  return (await res.json()) as T;
}
const rows = () => d1.db.prepare('SELECT * FROM leads ORDER BY created_at').all() as Record<string, unknown>[];

const step1 = { draftId: DRAFT, kind: 'trial', step: 1, reached: 2, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '10 videos', message: '', brief: { website: 'chai.co', package: '10' } };

beforeEach(() => {
  d1 = makeD1();
  installFakeCache();
  env = { DB: d1.d1, ADMIN_KEY: KEY, PUBLIC_URL: ORIGIN };
});

describe('POST /api/contact/draft (upsert)', () => {
  it('stores one partial lead for the first step, then updates the same row with each later step', async () => {
    expect((await post('/api/contact/draft', step1)).status).toBe(201);
    let all = rows();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({ completion: 'partial', status: 'new', step_reached: 2, draft_id: DRAFT, name: 'Priya', brand: 'Chai Co', saves: 1 });
    expect(Object.keys(JSON.parse(all[0]!.steps as string))).toEqual(['1']);

    const res = await post('/api/contact/draft', { ...step1, step: 2, reached: 3, brief: { ...step1.brief, objective: 'paid' } });
    expect(res.status).toBe(200);
    all = rows();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({ step_reached: 3, saves: 2 });
    expect(JSON.parse(all[0]!.brief as string)).toMatchObject({ objective: 'paid', website: 'chai.co', package: '10' });
    expect(Object.keys(JSON.parse(all[0]!.steps as string)).sort()).toEqual(['1', '2']);

    // Going back to step 1 and leaving: the furthest step stays 3.
    await post('/api/contact/draft', { ...step1, step: 1, reached: 1 });
    expect(rows()[0]).toMatchObject({ step_reached: 3, saves: 3 });
  });

  it('takes a sendBeacon body sent as text/plain', async () => {
    expect((await post('/api/contact/draft', JSON.stringify(step1), undefined, 'text/plain;charset=UTF-8')).status).toBe(201);
    expect(rows()).toHaveLength(1);
  });

  it('a phone alone is enough to start a draft; question drafts are always step 1', async () => {
    const res = await post('/api/contact/draft', { draftId: DRAFT, kind: 'question', step: 4, reached: 6, name: '', email: '', phone: '+91 98450 12345', message: 'How fast?' });
    expect(res.status).toBe(201);
    expect(rows()[0]).toMatchObject({ kind: 'question', email: '', phone: '+91 98450 12345', step_reached: 1, completion: 'partial' });
  });

  it('the admin inbox lists it as partial with its steps, filters by completion, and keeps it out of the New count', async () => {
    await post('/api/contact/draft', { ...step1, step: 2, reached: 3 });
    await post('/api/contact', { kind: 'question', name: 'Ravi', email: 'ravi@example.com', phone: '', service: '', message: 'Hi' });
    const all = await admin<AdminLeadList>('/leads');
    expect(all.leads).toHaveLength(2);
    expect(all.counts.new).toBe(1);
    expect(all.partial.new).toBe(1);
    const partial = await admin<AdminLeadList>('/leads?completion=partial');
    expect(partial.leads.map((l) => l.name)).toEqual(['Priya']);
    expect(partial.leads[0]).toMatchObject({ completion: 'partial', stepReached: 3 });
    expect(Object.keys(partial.leads[0]!.steps)).toEqual(['2']);
    expect((await admin<AdminLeadList>('/leads?completion=complete')).leads.map((l) => l.name)).toEqual(['Ravi']);
    const csv = await worker.fetch(new Request(`${ORIGIN}/api/admin/leads.csv?completion=partial`, { headers: { Authorization: `Bearer ${KEY}` } }), env as never, ctx);
    expect(await csv.text()).toContain('"partial","3: Brand integration"');
  });
});

describe('completion', () => {
  it('sending with the draft id turns the same row into the complete lead: no duplicate', async () => {
    await post('/api/contact/draft', step1);
    const sent = { kind: 'trial', draftId: DRAFT, name: 'Priya S', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '10 videos', message: 'Thanks', brief: { package: '10', objective: 'organic' } };
    expect((await post('/api/contact', sent)).status).toBe(201);
    const all = rows();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({ completion: 'complete', name: 'Priya S', message: 'Thanks', step_reached: 6 });
    expect(all[0]!.completed_at).toBeTruthy();
    expect(Object.keys(JSON.parse(all[0]!.steps as string)).sort()).toEqual(['1', '6']);

    // A second press, and a late beacon from the closing page, change nothing.
    expect((await post('/api/contact', sent)).status).toBe(201);
    expect((await post('/api/contact/draft', { ...step1, name: 'Overwritten' })).status).toBe(200);
    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toMatchObject({ name: 'Priya S', completion: 'complete' });
    const lead = (await admin<{ lead: AdminLead }>(`/leads/${all[0]!.id as string}`)).lead;
    expect(lead).toMatchObject({ completion: 'complete', stepReached: 6 });
  });

  it('a send whose draft was never stored is one new complete row; a send without a draft id works as before', async () => {
    expect((await post('/api/contact', { kind: 'question', draftId: DRAFT, name: 'A', email: 'a@example.com', phone: '', service: '', message: 'Q' })).status).toBe(201);
    expect((await post('/api/contact', { kind: 'question', name: 'B', email: 'b@example.com', phone: '', service: '', message: 'Q' })).status).toBe(201);
    const all = rows();
    expect(all).toHaveLength(2);
    expect(all.every((r) => r.completion === 'complete')).toBe(true);
    expect(all.find((r) => r.name === 'B')).toMatchObject({ draft_id: null, step_reached: null });
  });

  it('a partial the founder archived comes back to New when it is sent', async () => {
    await post('/api/contact/draft', step1);
    d1.db.exec("UPDATE leads SET status = 'archived', stage = 'archived'");
    await post('/api/contact', { kind: 'trial', draftId: DRAFT, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' });
    expect(rows()[0]).toMatchObject({ status: 'new', stage: 'new', completion: 'complete' });
  });

  it.each([
    ['lost', 'new', 'new'],
    ['spam', 'spam', 'archived'],
    ['test', 'test', 'archived'],
    ['qualified', 'qualified', 'contacted'],
  ])('(pipeline) a partial in %s is %s once sent, with status %s in step', async (from, stage, status) => {
    await post('/api/contact/draft', step1);
    d1.db.prepare("UPDATE leads SET stage = ?, status = 'archived'").run(from);
    expect((await post('/api/contact', { kind: 'trial', draftId: DRAFT, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' })).status).toBe(201);
    expect(rows()[0]).toMatchObject({ stage, status, completion: 'complete' });
  });
});

describe('validation', () => {
  it.each([
    ['no draft id', { ...step1, draftId: undefined }, 'draftId'],
    ['a malformed draft id', { ...step1, draftId: 'short' }, 'draftId'],
    ['no email or phone', { ...step1, email: '', phone: '' }, 'email'],
    ['a phone nobody could call', { ...step1, email: '', phone: '12' }, 'email'],
    ['a broken email', { ...step1, email: 'priya@' }, 'email'],
    ['an unknown kind', { ...step1, kind: 'spam' }, 'kind'],
    ['a step out of range', { ...step1, step: 9 }, 'step'],
    ['an unknown brief option', { ...step1, brief: { objective: 'world-domination' } }, 'brief.objective'],
    ['a reference that is not a link', { ...step1, brief: { referenceLinks: ['javascript:alert(1)'] } }, 'brief.referenceLinks'],
    ['a brand over 120 characters', { ...step1, brand: 'x'.repeat(121) }, 'brand'],
  ])('%s is a 400 naming the field, and nothing is stored', async (_, body, field) => {
    const res = await post('/api/contact/draft', body);
    expect(res.status).toBe(400);
    expect(((await res.json()) as { field?: string }).field).toBe(field);
    expect(rows()).toHaveLength(0);
  });

  it('a draft may have no name or brand yet; free text is cleaned', async () => {
    expect((await post('/api/contact/draft', { ...step1, name: '', brand: '', message: 'Hi\u0000 there' })).status).toBe(201);
    expect(rows()[0]).toMatchObject({ name: '', brand: '' });
    expect(String(rows()[0]!.message)).not.toContain('\u0000');
  });

  it('over 64 KB is a 413; not JSON is a 400', async () => {
    expect((await post('/api/contact/draft', { ...step1, message: 'x'.repeat(70 * 1024) })).status).toBe(413);
    expect((await post('/api/contact/draft', '{not json')).status).toBe(400);
    expect(rows()).toHaveLength(0);
  });

  it('the honeypot is told all went well and nothing is stored', async () => {
    const res = await post('/api/contact/draft', { ...step1, company: 'Acme Bots' });
    expect(res.status).toBe(201);
    expect(rows()).toHaveLength(0);
  });

  it('a write from another site is refused', async () => {
    const res = await worker.fetch(new Request(`${ORIGIN}/api/contact/draft`, { method: 'POST', body: JSON.stringify(step1), headers: { Origin: 'https://evil.example' } }), env as never, ctx);
    expect(res.status).toBe(403);
  });
});

describe('rate limit (answer 25: sent briefs only)', () => {
  const question = (name: string) => ({ kind: 'question', name, email: `${name.toLowerCase()}@example.com`, phone: '', service: '', message: 'Q' });
  const draftNo = (i: number) => `${DRAFT.slice(0, -2)}${String(i).padStart(2, '0')}`;

  it(`drafts never count: after ${HOURLY_LIMIT + 3} saved drafts a send still goes through`, async () => {
    for (let i = 0; i < HOURLY_LIMIT + 3; i++) expect((await post('/api/contact/draft', { ...step1, draftId: draftNo(i) })).status).toBe(201);
    expect((await post('/api/contact', question('Ravi'))).status).toBe(201);
    // Sending one of those drafts is a send too, and it still fits.
    expect((await post('/api/contact', { kind: 'trial', draftId: draftNo(0), name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' })).status).toBe(201);
    expect(rows().filter((r) => r.completion === 'complete')).toHaveLength(2);
  });

  it(`${HOURLY_LIMIT} sends an hour per address, a draft's send included; the next is a 429 and stores nothing`, async () => {
    await post('/api/contact/draft', step1);
    for (let i = 0; i < HOURLY_LIMIT - 1; i++) expect((await post('/api/contact', question(`P${i}`))).status).toBe(201);
    const sent = { kind: 'trial', draftId: DRAFT, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' };
    expect((await post('/api/contact', sent)).status).toBe(201);
    const before = rows();
    const res = await post('/api/contact', question('Over'));
    expect(res.status).toBe(429);
    expect(((await res.json()) as { error: string }).error).toMatch(/email us/i);
    expect(rows()).toEqual(before);
    // Pressing Send again on the brief already sent is the same success: not counted, no second row.
    expect((await post('/api/contact', sent)).status).toBe(201);
    expect(rows()).toHaveLength(before.length);
    // Saving drafts still works while sends are over the limit.
    expect((await post('/api/contact/draft', { ...step1, draftId: draftNo(9) })).status).toBe(201);
  });

  it('a draft whose send is over the limit stays partial, and sends once the hour has passed', async () => {
    await post('/api/contact/draft', step1);
    for (let i = 0; i < HOURLY_LIMIT; i++) await post('/api/contact', question(`P${i}`));
    const sent = { kind: 'trial', draftId: DRAFT, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' };
    expect((await post('/api/contact', sent)).status).toBe(429);
    expect(rows().find((r) => r.draft_id === DRAFT)).toMatchObject({ completion: 'partial' });
    d1.db.exec("UPDATE leads SET created_at = datetime('now', '-61 minutes') WHERE completion = 'complete'");
    expect((await post('/api/contact', sent)).status).toBe(201);
    expect(rows().find((r) => r.draft_id === DRAFT)).toMatchObject({ completion: 'complete' });
  });

  it("the limit is per sender's address: a draft started on one address and sent from another counts for the sender", async () => {
    const A = '198.51.100.7';
    const B = '203.0.113.50';
    await post('/api/contact/draft', step1, A);
    for (let i = 0; i < HOURLY_LIMIT - 1; i++) expect((await post('/api/contact', question(`B${i}`), B)).status).toBe(201);
    expect((await post('/api/contact', { kind: 'trial', draftId: DRAFT, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' }, B)).status).toBe(201);
    expect((await post('/api/contact', question('B-over'), B)).status).toBe(429);
    expect((await post('/api/contact', question('A-fine'), A)).status).toBe(201);
  });

  it('enquiries added by hand in the admin never count toward anyone\'s limit', async () => {
    d1.db.exec("INSERT INTO leads (id, name, email, ip_hash, completion, source) VALUES ('h1','A','',  'admin','complete','whatsapp'), ('h2','B','','admin','complete','phone'), ('h3','C','','admin','complete','email'), ('h4','D','','admin','complete','other'), ('h5','E','','admin','complete','phone'), ('h6','F','','admin','complete','phone')");
    for (let i = 0; i < HOURLY_LIMIT; i++) expect((await post('/api/contact', question(`R${i}`))).status).toBe(201);
    expect((await post('/api/contact', question('R-over'))).status).toBe(429);
  });

  it(`new drafts have their own flood guard (${DRAFT_HOURLY_LIMIT} an hour per address) that never blocks a send`, async () => {
    for (let i = 0; i < DRAFT_HOURLY_LIMIT; i++) expect((await post('/api/contact/draft', { ...step1, draftId: draftNo(i) })).status).toBe(201);
    expect((await post('/api/contact/draft', { ...step1, draftId: draftNo(DRAFT_HOURLY_LIMIT) })).status).toBe(429);
    // An existing draft still saves, and sending works.
    expect((await post('/api/contact/draft', { ...step1, draftId: draftNo(0), step: 2, reached: 3 })).status).toBe(200);
    expect((await post('/api/contact', question('Ravi'))).status).toBe(201);
    expect((await post('/api/contact', { kind: 'trial', draftId: draftNo(1), name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: '' })).status).toBe(201);
    // Another address is unaffected.
    expect((await post('/api/contact/draft', { ...step1, draftId: draftNo(50) }, '198.51.100.99')).status).toBe(201);
  });

  it('(save16) a long session saving on every press stays well inside the cap: Back and Edit saves keep the furthest step, and the send completes the same row', async () => {
    // One careful pass (about 30 saves), a second pass from the review's Edit links and Back (about 20), and a few tab switches.
    const pass: [number, number][] = [];
    for (let s = 1; s <= 5; s++) for (let k = 0; k < 6; k++) pass.push([s, Math.min(6, s + (k === 5 ? 1 : 0))]);
    for (let s = 5; s >= 1; s--) for (let k = 0; k < 4; k++) pass.push([s === 5 && k === 0 ? 6 : s, 6]);
    for (let k = 0; k < 10; k++) pass.push([6, 6]);
    expect(pass.length).toBe(60);
    for (const [i, [at, reached]] of pass.entries()) {
      const res = await post('/api/contact/draft', { ...step1, step: at, reached, message: `save ${i}` });
      expect(res.status, `save ${i}`).toBe(i === 0 ? 201 : 200);
    }
    expect(MAX_DRAFT_SAVES - pass.length).toBeGreaterThanOrEqual(30);
    let row = rows()[0]!;
    expect(row).toMatchObject({ completion: 'partial', saves: 60, step_reached: 6, message: 'save 59' });
    expect(Object.keys(JSON.parse(row.steps as string)).sort()).toEqual(['1', '2', '3', '4', '5', '6']);
    // Back from step 3 after all that: the furthest step stays 6.
    await post('/api/contact/draft', { ...step1, step: 3, reached: 6 });
    expect(rows()[0]).toMatchObject({ step_reached: 6, saves: 61 });
    expect((await post('/api/contact', { kind: 'trial', draftId: DRAFT, name: 'Priya', email: 'priya@example.com', phone: '', brand: 'Chai Co', service: '', message: 'done' })).status).toBe(201);
    const all = rows();
    expect(all).toHaveLength(1);
    row = all[0]!;
    expect(row).toMatchObject({ completion: 'complete', message: 'done', step_reached: 6 });
  });

  it(`one draft takes at most ${MAX_DRAFT_SAVES} saves`, async () => {
    await post('/api/contact/draft', step1);
    d1.db.exec(`UPDATE leads SET saves = ${MAX_DRAFT_SAVES}`);
    expect((await post('/api/contact/draft', { ...step1, step: 2 })).status).toBe(429);
  });
});
