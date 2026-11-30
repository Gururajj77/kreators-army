// (alerts) Email alerts: each completed enquiry is relayed to a private OpnForm form (src/alerts.ts), in waitUntil, and never changes what the
// visitor sees. fetch is stubbed: OpnForm's two calls are mocked, and any other URL throws, so nothing here reaches the network.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AdminAlertsStatus, AdminAlertsTest } from '@kreators/shared';
import worker from '../src/index';
import { ALERT_FIELDS, alertOrigin, alertValues, forgetAlertForm, formatIst, formRef, normName, relayLead, type AlertField } from '../src/alerts';
import { HOURLY_LIMIT } from '../src/routes/contact';
import { installFakeCache, makeD1 } from './d1-sqlite';

const KEY = 'amber-basil-cedar-delta-1234';
const ORIGIN = 'https://kreators.test';
const DRAFT = 'b1c2d3e4-f5a6-4b7c-8d9e-0f1a2b3c4d5e';
const TOKEN = 'opnform-token-SECRET-5f2b9c7e1d';
const FORM = 'kreators-army-enquiries-private-x1y2z3';
const SLUG = 'kreators-army-enquiries-private-x1y2z3';
const API = 'https://api.opnform.com';
const EMAIL = 'priya.private@example.com';
const MESSAGE = 'Our launch is on the 12th, secret details here';

/** Field ids f01 to f21 for our names, as the founder's form has them, with two written loosely; plus a heading block and one field of their own. */
const idOf = (i: number) => `00000000-0000-4000-8000-0000000000${String(i + 1).padStart(2, '0')}`;
const loose: Partial<Record<AlertField, string>> = {
  "Package you're considering": 'Package you’re considering',
  'What are these videos mainly for?': 'What are these videos mainly for',
};
function formJson(names: readonly string[] = ALERT_FIELDS.map((f) => loose[f] ?? f)) {
  return {
    id: 4242,
    slug: SLUG,
    title: 'Kreators.Army enquiries (private)',
    visibility: 'public',
    properties: [
      { id: 'block-1', name: 'Text', type: 'nf-text' },
      ...names.map((name, i) => ({ id: idOf(i), name, type: name === 'Email address' ? 'email' : 'text', ...(i > 9 && i < 18 ? { multi_lines: true } : {}) })),
      { id: 'extra-1', name: 'Internal notes', type: 'text' },
    ],
  };
}
const ID_BY_NAME = new Map<string, string>(ALERT_FIELDS.map((f, i) => [f, idOf(i)]));

interface Call {
  method: string;
  url: string;
  headers: Headers;
  body: Record<string, string> | null;
  signal: AbortSignal | null | undefined;
}

let calls: Call[];
let formReply: () => Response | Promise<Response>;
let answerReplies: (() => Response | Promise<Response>)[];
let logs: string[];
let pending: Promise<unknown>[];
let d1: ReturnType<typeof makeD1>;
let env: Record<string, unknown>;
const ctx = { waitUntil: (p: Promise<unknown>) => void pending.push(p), passThroughOnException: () => undefined } as unknown as ExecutionContext;

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const ok = () => json({ type: 'success', message: 'Form submission saved.', submission_id: 'sub_123', is_first_submission: false, redirect: false });

beforeEach(() => {
  d1 = makeD1();
  installFakeCache();
  forgetAlertForm();
  env = { DB: d1.d1, ADMIN_KEY: KEY, PUBLIC_URL: ORIGIN, OPNFORM_FORM: FORM, OPNFORM_TOKEN: TOKEN };
  calls = [];
  pending = [];
  logs = [];
  formReply = () => json(formJson());
  answerReplies = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL, init: RequestInit = {}) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      const method = (init.method ?? 'GET').toUpperCase();
      calls.push({ method, url, headers: new Headers(init.headers), body: typeof init.body === 'string' ? (JSON.parse(init.body) as Record<string, string>) : null, signal: init.signal });
      if (method === 'GET' && url === `${API}/open/forms/${encodeURIComponent(FORM)}`) return formReply();
      if (method === 'POST' && url === `${API}/forms/${encodeURIComponent(SLUG)}/answer`) return (answerReplies.shift() ?? ok)();
      throw new Error(`unmocked fetch: ${method} ${url}`);
    }),
  );
  for (const level of ['log', 'warn', 'error', 'info', 'debug'] as const) {
    vi.spyOn(console, level).mockImplementation((...args: unknown[]) => void logs.push(args.map(String).join(' ')));
  }
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function settle() {
  while (pending.length) await Promise.all(pending.splice(0));
}

async function post(path: string, body: unknown, ip = '198.51.100.7'): Promise<Response> {
  const res = await worker.fetch(
    new Request(`${ORIGIN}${path}`, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body), headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip, Origin: ORIGIN } }),
    env as never,
    ctx,
  );
  await settle();
  return res;
}

async function adminCall(path: string, { method = 'GET', auth = true }: { method?: string; auth?: boolean } = {}): Promise<Response> {
  const headers: Record<string, string> = { 'CF-Connecting-IP': '203.0.113.9' };
  if (auth) headers.Authorization = `Bearer ${KEY}`;
  return worker.fetch(new Request(`${ORIGIN}/api/admin${path}`, { method, headers }), env as never, ctx);
}

const posts = () => calls.filter((c) => c.method === 'POST');
const gets = () => calls.filter((c) => c.method === 'GET');
/** A POST body as { name: value } (by our names, through the mocked ids). */
const byName = (body: Record<string, string> | null) => Object.fromEntries(ALERT_FIELDS.filter((f) => body && ID_BY_NAME.get(f)! in body).map((f) => [f, body![ID_BY_NAME.get(f)!]]));
const leadRow = (where = '1 = 1') => d1.db.prepare(`SELECT * FROM leads WHERE ${where}`).get() as Record<string, unknown>;

const question = { kind: 'question', name: 'Ravi Kumar', email: EMAIL, phone: '+91 98450 12345', service: '', message: MESSAGE, company: '' };
const fullBrief = {
  v: 1,
  website: 'chaico.in',
  isAgency: true,
  package: 'more',
  videos: 25,
  brands: 2,
  objective: 'other',
  objectiveOther: 'Launch teasers',
  integration: 'other',
  integrationOther: 'Logo on the mic',
  mustHaves: ['logo', 'cta', 'other'],
  mustHavesOther: 'Our jingle',
  viewerResponse: 'Want to try it',
  referenceLinks: ['https://www.instagram.com/reel/abc/', 'https://youtu.be/xyz'],
  brandGuideUrl: 'https://chaico.in/brand.pdf',
};
const trial = { kind: 'trial', draftId: DRAFT, name: 'Priya S', email: EMAIL, phone: '+91 90000 11111', brand: 'Chai Co', service: '25 videos (from the calculator) · Founders', message: MESSAGE, brief: fullBrief };

describe('relay fires once per completed enquiry', () => {
  it('a plain complete send (a question): one form read, one POST keyed by the field ids, the question fields only', async () => {
    const res = await post('/api/contact', question);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(1);
    const call = posts()[0]!;
    expect(Object.keys(call.body!).every((k) => [...ID_BY_NAME.values()].includes(k))).toBe(true);
    const id = leadRow().id as string;
    const sent = byName(call.body);
    expect(sent).toEqual({
      'Enquiry type': 'Question',
      'Full name': 'Ravi Kumar',
      'Email address': EMAIL,
      'Phone or WhatsApp': '+91 98450 12345',
      'Your question': MESSAGE,
      'Received at': expect.stringMatching(/^\d{1,2} [A-Z][a-z]{2} \d{4}, \d{1,2}:\d{2} (am|pm) IST$/),
      'Enquiry ID': id,
      'Open in admin': `${ORIGIN}/admin/enquiries/${encodeURIComponent(id)}`,
    });
    // Both calls carry a timeout signal and a generic User-Agent; only the form read carries the token.
    for (const c of calls) {
      expect(c.signal).toBeInstanceOf(AbortSignal);
      expect(c.headers.get('User-Agent')).toBe('kreators-army-worker');
      expect(c.headers.get('Accept')).toBe('application/json');
    }
    expect(gets()[0]!.headers.get('Authorization')).toBe(`Bearer ${TOKEN}`);
    expect(call.headers.get('Authorization')).toBeNull();
  });

  it('a draft turned complete with a full trial brief: every trial field, worded as the form reviews it', async () => {
    expect((await post('/api/contact/draft', { ...trial, step: 1, reached: 2, message: '', brief: { website: 'chaico.in' } })).status).toBe(201);
    expect(calls).toHaveLength(0);
    expect((await post('/api/contact', trial)).status).toBe(201);
    expect(posts()).toHaveLength(1);
    const row = leadRow();
    expect(row.completion).toBe('complete');
    const sent = byName(posts()[0]!.body);
    // A trial fills 20 of the 21 names; "Your question" is the question's (the test send fills all 21, below).
    expect(Object.keys(sent).sort()).toEqual(ALERT_FIELDS.filter((f) => f !== 'Your question').sort());
    expect(sent).toMatchObject({
      'Enquiry type': 'Trial brief',
      'Brand name': 'Chai Co',
      'Website or Instagram': 'chaico.in',
      'Agency briefing for a client brand': 'Yes',
      "Package you're considering": '25 videos (from the calculator) · Founders',
      'Videos from the price calculator': '25',
      'Brands from the price calculator': '2',
      'What are these videos mainly for?': 'Something else: Launch teasers',
      'How prominently should the brand appear?': 'Something else: Logo on the mic',
      'What must every video include?': 'Logo visible, Call to action, Something else: Our jingle',
      'After watching, what should people think, feel or do?': 'Want to try it',
      'Reference videos': 'https://www.instagram.com/reel/abc/\nhttps://youtu.be/xyz',
      'Link to your brand guide': 'https://chaico.in/brand.pdf',
      'Anything else we should know?': MESSAGE,
      'Enquiry ID': row.id,
      'Open in admin': `${ORIGIN}/admin/enquiries/${encodeURIComponent(row.id as string)}`,
    });
  });

  it('a trial with no brief sends no brief fields (no agency answer), and an agency "No" is sent as No', async () => {
    await post('/api/contact', { kind: 'trial', name: 'A', email: 'a@example.com', phone: '', brand: 'B', service: '', message: '' });
    expect(Object.keys(byName(posts()[0]!.body))).toEqual(['Enquiry type', 'Full name', 'Email address', 'Brand name', 'Received at', 'Enquiry ID', 'Open in admin']);
    await post('/api/contact', { kind: 'trial', name: 'C', email: 'c@example.com', phone: '', brand: 'D', service: '5 videos', message: '', brief: { package: '5' } }, '198.51.100.8');
    expect(byName(posts()[1]!.body)).toMatchObject({ 'Agency briefing for a client brand': 'No', "Package you're considering": '5 videos' });
  });

  it('never for drafts, the honeypot, a repeat of a sent draft, a 429 or invalid input', async () => {
    await post('/api/contact/draft', { ...trial, step: 1, reached: 1 });
    await post('/api/contact/draft', { ...trial, step: 2, reached: 2 });
    expect(calls).toHaveLength(0);
    await post('/api/contact', { ...question, company: 'Acme Bots' });
    expect(calls).toHaveLength(0);
    expect(leadRow("completion = 'complete'")).toBeUndefined();
    await post('/api/contact', { ...question, email: 'not-an-email' });
    await post('/api/contact', { ...question, kind: 'spam' });
    await post('/api/contact', { kind: 'trial', name: 'A', email: 'a@example.com', brand: 'B', brief: { objective: 'world-domination' } });
    await post('/api/contact', '{not json');
    expect(calls).toHaveLength(0);

    expect((await post('/api/contact', trial)).status).toBe(201);
    expect(posts()).toHaveLength(1);
    // The second press on a sent brief, and a late beacon: the same success, no second alert.
    expect((await post('/api/contact', trial)).status).toBe(201);
    expect((await post('/api/contact/draft', { ...trial, step: 6, reached: 6 })).status).toBe(200);
    expect(posts()).toHaveLength(1);

    for (let i = 1; i < HOURLY_LIMIT; i++) expect((await post('/api/contact', { ...question, name: `Q${i}` })).status).toBe(201);
    expect(posts()).toHaveLength(HOURLY_LIMIT);
    expect((await post('/api/contact', { ...question, name: 'Over' })).status).toBe(429);
    expect(posts()).toHaveLength(HOURLY_LIMIT);
  });

  it('reads the form once and reuses it for 10 minutes', async () => {
    await post('/api/contact', question);
    await post('/api/contact', { ...question, name: 'Second' });
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(2);
  });
});

describe('off', () => {
  it.each([
    ['no form', { OPNFORM_FORM: undefined }],
    ['no token', { OPNFORM_TOKEN: undefined }],
    ['a blank token', { OPNFORM_TOKEN: '  ' }],
    ['paused', { OPNFORM_ALERTS: 'off' }],
    ['paused, any case', { OPNFORM_ALERTS: ' OFF ' }],
  ])('%s: the enquiry is taken and nothing is fetched', async (_, patch) => {
    env = { ...env, ...patch };
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(leadRow().completion).toBe('complete');
    expect(calls).toHaveLength(0);
  });

  it("OPNFORM_ALERTS other than 'off' leaves them on", async () => {
    env = { ...env, OPNFORM_ALERTS: 'on' };
    await post('/api/contact', question);
    expect(posts()).toHaveLength(1);
  });
});

describe('field names', () => {
  it('match loosely: case, curly quotes, spacing and a dropped ? : . !', () => {
    expect(normName('Package you’re considering')).toBe(normName("Package you're considering"));
    expect(normName('What are these videos mainly for')).toBe(normName('What are these videos mainly for?'));
    expect(normName('  what ARE these videos   mainly for ? ')).toBe(normName('What are these videos mainly for?'));
    expect(normName('Received at:')).toBe(normName('Received at'));
    expect(normName('Your question')).not.toBe(normName('Your questions'));
  });

  it('the loosely written names on the form still receive their values (all 21 matched)', async () => {
    await post('/api/contact', trial);
    const body = posts()[0]!.body!;
    expect(body[idOf(7)]).toBe('25 videos (from the calculator) · Founders');
    expect(body[idOf(10)]).toBe('Something else: Launch teasers');
    expect(logs.some((l) => /matched=21\/21/.test(l) && !/missing=/.test(l))).toBe(true);
  });

  it('a name the form lacks is skipped and named in the log; the rest still go', async () => {
    formReply = () => json(formJson(ALERT_FIELDS.filter((f) => f !== 'Reference videos')));
    await post('/api/contact', trial);
    expect(posts()).toHaveLength(1);
    expect(Object.keys(posts()[0]!.body!)).toHaveLength(19);
    expect(logs.join('\n')).toMatch(/matched=20\/21 missing=\["Reference videos"\]/);
  });
});

describe('failures never reach the visitor', () => {
  it('a 500 from OpnForm: still 201, one POST, no retry', async () => {
    answerReplies = [() => json({ message: 'Server Error' }, 500)];
    const res = await post('/api/contact', question);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
    expect(posts()).toHaveLength(1);
    expect(logs.join('\n')).toMatch(/ok=false status=500/);
  });

  it('a thrown fetch and a timeout: still 201', async () => {
    answerReplies = [
      () => {
        throw new TypeError('fetch failed');
      },
    ];
    expect((await post('/api/contact', question)).status).toBe(201);
    answerReplies = [() => Promise.reject(new DOMException('The operation was aborted due to timeout', 'TimeoutError'))];
    expect((await post('/api/contact', { ...question, name: 'Late' })).status).toBe(201);
    expect(logs.join('\n')).toMatch(/error=network/);
    expect(logs.join('\n')).toMatch(/error=timeout/);
    formReply = () => Promise.reject(new DOMException('The operation was aborted due to timeout', 'TimeoutError'));
    forgetAlertForm();
    expect((await post('/api/contact', { ...question, name: 'Later' })).status).toBe(201);
    expect(leadRow("name = 'Later'").completion).toBe('complete');
  });

  it('a 422 reads the form again and retries once, without the field OpnForm named (a refused address rides in the name)', async () => {
    answerReplies = [() => json({ message: 'The Email address field must be a valid email address.', errors: { [idOf(2)]: ['The Email address field must be a valid email address.'] } }, 422)];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(gets()).toHaveLength(2);
    expect(posts()).toHaveLength(2);
    expect(posts()[0]!.body![idOf(2)]).toBe(EMAIL);
    expect(posts()[1]!.body![idOf(2)]).toBeUndefined();
    expect(posts()[1]!.body![idOf(1)]).toBe(`Ravi Kumar (email: ${EMAIL})`);
    expect(posts()[1]!.body![idOf(17)]).toBe(MESSAGE);
    expect(logs.join('\n')).toMatch(/ok=true status=200 .*retried=422 dropped=\["Email address"\]/);
    expect(logs.join('\n')).not.toMatch(/filled=/);
  });

  it('a 404 reads the form again and retries once; a second 404 stops there', async () => {
    answerReplies = [() => json({ message: 'Form not found.' }, 404), () => json({ message: 'Form not found.' }, 404)];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(gets()).toHaveLength(2);
    expect(posts()).toHaveLength(2);
    expect(logs.join('\n')).toMatch(/ok=false status=404/);
  });

  it('a form that cannot be read: no POST at all', async () => {
    formReply = () => json({ message: 'Unauthenticated.' }, 401);
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(posts()).toHaveLength(0);
    expect(logs.join('\n')).toMatch(/ok=false status=401/);
  });

  it('relayLead itself never throws, even on a broken lead', async () => {
    const r = await relayLead(env as never, null as never, { id: 'x', completedAt: new Date(), origin: ORIGIN }, 'req1');
    expect(r.ok).toBe(false);
  });

  it('the log never holds the token, the email, the message or a value', async () => {
    answerReplies = [() => json({ message: `bad ${EMAIL}`, errors: { [idOf(2)]: [`${EMAIL} is not valid`] } }, 422), () => json({ message: 'nope' }, 500)];
    await post('/api/contact', trial);
    await post('/api/contact', { ...question, name: 'Second' });
    const all = logs.join('\n');
    expect(all).toContain('alerts ');
    for (const secret of [TOKEN, EMAIL, MESSAGE, 'Priya', 'Chai Co', 'Launch teasers', '+91', 'chaico.in']) expect(all).not.toContain(secret);
  });
});

describe('values', () => {
  it('Received at is India time', () => {
    expect(formatIst(new Date('2026-11-30T14:45:00Z'))).toBe('30 Nov 2026, 8:15 pm IST');
    expect(formatIst('2026-11-30 18:30:00')).toBe('1 Dec 2026, 12:00 am IST');
    expect(formatIst(new Date('2026-09-05T06:35:00Z'))).toBe('5 Sep 2026, 12:05 pm IST');
  });

  it('Open in admin uses PUBLIC_URL without a trailing slash, else kreators.army, and encodes the id', () => {
    expect(alertOrigin({ PUBLIC_URL: 'https://kreators.army/' })).toBe('https://kreators.army');
    expect(alertOrigin({ PUBLIC_URL: undefined })).toBe('https://kreators.army');
    expect(alertOrigin({ PUBLIC_URL: 'https://preview.kreators.test' })).toBe('https://preview.kreators.test');
    const v = alertValues({ kind: 'question', name: 'A', email: '', phone: '', brand: '', service: '', message: '', brief: null }, { id: 'a b/c', completedAt: new Date(), origin: 'https://kreators.army' });
    expect(v['Open in admin']).toBe('https://kreators.army/admin/enquiries/a%20b%2Fc');
    // An empty email is left out, as every empty value is.
    expect(v['Email address']).toBeUndefined();
    expect(Object.keys(v)).toEqual(['Enquiry type', 'Full name', 'Received at', 'Enquiry ID', 'Open in admin']);
  });

  it('a relayed lead with PUBLIC_URL unset links to kreators.army', async () => {
    env = { ...env, PUBLIC_URL: undefined };
    await worker.fetch(new Request(`${ORIGIN}/api/contact`, { method: 'POST', body: JSON.stringify(question), headers: { 'Content-Type': 'application/json' } }), env as never, ctx);
    await settle();
    expect(byName(posts()[0]!.body)['Open in admin']).toMatch(/^https:\/\/kreators\.army\/admin\/enquiries\/[0-9a-f-]{36}$/);
  });
});

describe('admin: GET /alerts and POST /alerts/test', () => {
  it.each([
    ['GET', '/alerts'],
    ['POST', '/alerts/test'],
  ])('%s %s needs the admin key or session', async (method, path) => {
    const res = await adminCall(path, { method, auth: false });
    expect(res.status).toBe(401);
    expect(calls).toHaveLength(0);
  });

  it('GET /alerts: booleans only, never the secrets', async () => {
    let res = await adminCall('/alerts');
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(JSON.parse(text)).toEqual<AdminAlertsStatus>({ on: true, formSet: true, tokenSet: true, paused: false });
    expect(text).not.toContain(TOKEN);
    expect(text).not.toContain(FORM);
    env = { ...env, OPNFORM_ALERTS: 'off', OPNFORM_TOKEN: undefined };
    res = await adminCall('/alerts');
    expect(await res.json()).toEqual<AdminAlertsStatus>({ on: false, formSet: true, tokenSet: false, paused: true });
    expect(calls).toHaveLength(0);
  });

  it('POST /alerts/test: reads the form, names matched, missing and extra, and sends ONE fake submission with all 21 fields', async () => {
    const res = await adminCall('/alerts/test', { method: 'POST' });
    expect(res.status).toBe(200);
    const out = (await res.json()) as AdminAlertsTest;
    expect(out).toEqual<AdminAlertsTest>({ ok: true, status: 200, matched: 21, missing: [], extra: ['Internal notes'], required: [], submissionId: 'sub_123' });
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(1);
    const sent = byName(posts()[0]!.body);
    expect(Object.keys(sent)).toHaveLength(21);
    expect(sent).toMatchObject({ 'Enquiry type': 'TEST: alert check', 'Full name': 'Test (alert check)', 'Email address': 'test@example.com', 'Enquiry ID': 'test', 'Open in admin': `${ORIGIN}/admin/enquiries` });
    expect(sent['Received at']).toMatch(/ IST$/);
  });

  it('works while paused (it was asked for), and reports missing names', async () => {
    env = { ...env, OPNFORM_ALERTS: 'off' };
    formReply = () => json(formJson(ALERT_FIELDS.filter((f) => f !== 'Open in admin' && f !== 'Received at')));
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out).toMatchObject({ ok: true, matched: 19, missing: ['Received at', 'Open in admin'] });
    expect(posts()).toHaveLength(1);
  });

  it('a submission id of null (OpnForm queued it) is still a success, without submissionId', async () => {
    answerReplies = [() => json({ type: 'success', message: 'Form submission saved.', submission_id: null })];
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out.ok).toBe(true);
    expect(out.submissionId).toBeUndefined();
  });

  it.each([
    ['no secrets', () => (env = { ...env, OPNFORM_FORM: undefined, OPNFORM_TOKEN: undefined }), /Not set up: add the OPNFORM_FORM and OPNFORM_TOKEN secrets/, 0],
    ['no token', () => (env = { ...env, OPNFORM_TOKEN: '' }), /Not set up: add the OPNFORM_TOKEN secret first/, 0],
    ['a wrong token (401)', () => (formReply = () => json({ message: 'Unauthenticated.' }, 401)), /did not accept the access token \(401\)/, 401],
    ['a token without forms-read (403)', () => (formReply = () => json({ message: 'This action is unauthorized.' }, 403)), /forms-read/, 403],
    ['a form that is not there (404)', () => (formReply = () => json({ message: 'Not found' }, 404)), /found no form for OPNFORM_FORM \(404\)/, 404],
    ['a form that is not published (POST 404)', () => (answerReplies = [() => json({ message: 'Form not found.' }, 404)]), /not found or is not published \(404\)/, 404],
    ['a closed or draft form (POST 403)', () => (answerReplies = [() => json({ message: 'This action is unauthorized.' }, 403)]), /not published, is closed/, 403],
    [
      'a field OpnForm rejects (422)',
      () => (answerReplies = [() => json({ message: 'x', errors: { [idOf(3)]: ['The Phone or WhatsApp field format is invalid.'] } }, 422)]),
      /rejected a field \(422\): "Phone or WhatsApp"/,
      422,
    ],
    ['a timeout', () => (formReply = () => Promise.reject(new DOMException('The operation was aborted due to timeout', 'TimeoutError'))), /did not answer within 10 seconds/, 0],
    [
      'a network failure',
      () =>
        (answerReplies = [
          () => {
            throw new TypeError('fetch failed');
          },
        ]),
      /Could not reach OpnForm/,
      0,
    ],
    ['a form with none of our names', () => (formReply = () => json(formJson(['Name', 'Email']))), /None of our field names are on the OpnForm form/, 0],
  ])('%s: ok false, the error in plain words', async (_, arrange, words, status) => {
    arrange();
    const res = await adminCall('/alerts/test', { method: 'POST' });
    expect(res.status).toBe(200);
    const out = (await res.json()) as AdminAlertsTest;
    expect(out.ok).toBe(false);
    expect(out.status).toBe(status);
    expect(out.error).toMatch(words);
    expect(Object.keys(out).sort()).toEqual(expect.arrayContaining(['ok', 'status', 'matched', 'missing', 'extra', 'required', 'error']));
    expect(posts().length).toBeLessThanOrEqual(1);
    expect(JSON.stringify(out)).not.toContain(TOKEN);
  });
});

// ---- C-AL (final check): Required fields, a non-string var, captcha, a 2xx that is not OpnForm's, the retry budget, 429, the form link.

/** The default form with some properties changed, by their name on the form (e.g. { 'Your question': { required: true } }). */
function formWith(patch: Record<string, Record<string, unknown>>, names?: readonly string[]) {
  const f = formJson(names);
  return { ...f, properties: f.properties.map((p) => (patch[p.name] ? { ...p, ...patch[p.name] } : p)) };
}
/** OpnForm's own 'required' rule: a 422 naming every Required field that is missing from the body (none: success). */
function opnformAnswer(form: ReturnType<typeof formWith>) {
  return () => {
    const body = posts().at(-1)!.body ?? {};
    const missing = form.properties.filter((p) => (p as { required?: boolean }).required && !(p as { hidden?: boolean }).hidden && !body[p.id]);
    return missing.length ? json({ message: 'x', errors: Object.fromEntries(missing.map((p) => [p.id, [`The ${p.name} field is required.`]])) }, 422) : ok();
  };
}

describe('Required fields on the form (C-AL)', () => {
  it('a Required field we have nothing for gets "-" in the first POST, so a trial still arrives in one POST; the log names it as filled', async () => {
    const form = formWith({ 'Your question': { required: true } });
    formReply = () => json(form);
    answerReplies = [opnformAnswer(form)];
    expect((await post('/api/contact', trial)).status).toBe(201);
    expect(posts()).toHaveLength(1);
    const body = posts()[0]!.body!;
    expect(body[idOf(17)]).toBe('-');
    expect(body[idOf(16)]).toBe(MESSAGE);
    expect(logs.join('\n')).toMatch(/ok=true status=200 matched=21\/21 filled=\["Your question"\]/);
    expect(logs.join('\n')).not.toMatch(/dropped=/);
  });

  it('"Phone or WhatsApp" Required and no phone given: "-" goes in it; with a phone, the phone goes', async () => {
    const form = formWith({ 'Phone or WhatsApp': { required: true } });
    formReply = () => json(form);
    answerReplies = [opnformAnswer(form), opnformAnswer(form)];
    await post('/api/contact', { ...question, phone: '' });
    await post('/api/contact', { ...question, name: 'Second' }, '198.51.100.8');
    expect(posts()[0]!.body![idOf(3)]).toBe('-');
    expect(posts()[1]!.body![idOf(3)]).toBe('+91 98450 12345');
    expect(logs.filter((l) => /ok=true/.test(l))).toHaveLength(2);
  });

  it('a hidden Required field is not required (OpnForm skips it), and neither is required: false or "0"', async () => {
    formReply = () => json(formWith({ 'Your question': { required: true, hidden: true }, 'Brand name': { required: false }, 'Reference videos': { required: '0' } }));
    await post('/api/contact', question);
    expect(Object.values(posts()[0]!.body!)).not.toContain('-');
  });

  it('a form whose read does not show Required (a stale copy): the 422 names a field we never sent, and the retry FILLS it rather than dropping it', async () => {
    formReply = () => json(formJson());
    answerReplies = [() => json({ message: 'x', errors: { [idOf(17)]: ['The Your question field is required.'] } }, 422)];
    expect((await post('/api/contact', trial)).status).toBe(201);
    expect(gets()).toHaveLength(2);
    expect(posts()).toHaveLength(2);
    expect(posts()[0]!.body![idOf(17)]).toBeUndefined();
    expect(posts()[1]!.body![idOf(17)]).toBe('-');
    // Everything we did send is sent again, unchanged.
    const { [idOf(17)]: _filled, ...rest } = posts()[1]!.body!;
    expect(rest).toEqual(posts()[0]!.body);
    const line = logs.find((l) => l.startsWith('alerts '))!;
    expect(line).toMatch(/ok=true status=200 .*retried=422 filled=\["Your question"\]/);
    expect(line).not.toMatch(/dropped=/);
  });

  it('a Required field of the founder\'s own (not in our list) gets "-" too, so it cannot block every alert', async () => {
    const form = formWith({ 'Internal notes': { required: true } });
    formReply = () => json(form);
    answerReplies = [opnformAnswer(form)];
    await post('/api/contact', question);
    expect(posts()).toHaveLength(1);
    expect(posts()[0]!.body!['extra-1']).toBe('-');
    expect(logs.join('\n')).toMatch(/ok=true .*filled=\["Internal notes"\]/);
  });

  it('Send test names every Required field (ours and the form\'s own), still sends once, and the test body passes OpnForm\'s rule', async () => {
    const form = formWith({ 'Your question': { required: true }, 'Phone or WhatsApp': { required: 1 }, 'Internal notes': { required: true } });
    formReply = () => json(form);
    answerReplies = [opnformAnswer(form)];
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out).toMatchObject({ ok: true, status: 200, matched: 21, missing: [], required: ['Phone or WhatsApp', 'Your question', 'Internal notes'] });
    expect(posts()).toHaveLength(1);
    expect(posts()[0]!.body!['extra-1']).toBe('-');
    expect(logs.join('\n')).toMatch(/alerts-test .* required=\["Phone or WhatsApp","Your question","Internal notes"\]/);
  });
});

describe('a var that is not a string (C-AL)', () => {
  it.each([
    ['false', false],
    ['0', 0],
    ['an object', { off: true }],
  ])('OPNFORM_ALERTS as %s: the visitor still gets 201 and the admin status answers', async (_, value) => {
    env = { ...env, OPNFORM_ALERTS: value };
    const res = await post('/api/contact', question);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
    expect(leadRow().completion).toBe('complete');
    const st = await adminCall('/alerts');
    expect(st.status).toBe(200);
    expect(((await st.json()) as AdminAlertsStatus).paused).toBe(false);
  });

  it('PUBLIC_URL that is not a string falls back to kreators.army', () => {
    expect(alertOrigin({ PUBLIC_URL: 42 as never })).toBe('https://kreators.army');
  });

  it('anything in the relay set-up that throws (here, reading a secret) still leaves the visitor a 201', async () => {
    Object.defineProperty(env, 'OPNFORM_FORM', {
      get() {
        throw new Error('boom');
      },
      enumerable: true,
    });
    const res = await post('/api/contact', question);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
    expect(leadRow().completion).toBe('complete');
    expect(calls).toHaveLength(0);
  });
});

describe('captcha left on (C-AL)', () => {
  it.each(['h-captcha-response', 'g-recaptcha-response'])('Send test names the captcha (%s), not "another field"', async (key) => {
    answerReplies = [() => json({ message: 'Please complete the captcha.', errors: { [key]: ['Please complete the captcha.'] } }, 422)];
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out.ok).toBe(false);
    expect(out.status).toBe(422);
    expect(out.error).toBe("OpnForm wants a captcha (422): turn off Captcha in the form's settings.");
    expect(out.error).not.toMatch(/another field/);
    expect(posts()).toHaveLength(1);
  });

  it('a real relay is not retried: one form read, one POST, and the log says captcha', async () => {
    answerReplies = [() => json({ message: 'x', errors: { 'h-captcha-response': ['Please complete the captcha.'] } }, 422)];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(1);
    expect(logs.join('\n')).toMatch(/ok=false status=422 .*error=captcha/);
    expect(logs.join('\n')).not.toMatch(/retried=/);
  });

  it('a 422 that names nothing on the form (no field we can change) is not retried either', async () => {
    answerReplies = [() => json({ message: 'x', errors: { completion_time: ['bad'] } }, 422), () => json({ message: 'x' }, 422)];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(1);
  });
});

describe('only OpnForm\'s own success counts as sent (C-AL)', () => {
  it('a 200 HTML page: Send test says it was not confirmed, and the relay logs ok=false', async () => {
    answerReplies = [() => new Response('<!doctype html><title>Hi</title>', { status: 200, headers: { 'Content-Type': 'text/html' } })];
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out.ok).toBe(false);
    expect(out.status).toBe(200);
    expect(out.error).toMatch(/did not confirm the submission was saved/);
    answerReplies = [() => json({ ok: true }, 200)];
    await post('/api/contact', question);
    expect(logs.join('\n')).toMatch(/alerts .* ok=false status=200/);
  });
});

describe('the relay stays within its budget (C-AL)', () => {
  it('every call has a timeout of at most 10 s, and a retry gets only what is left of the 25 s', async () => {
    const timeouts: number[] = [];
    const real = AbortSignal.timeout.bind(AbortSignal);
    vi.spyOn(AbortSignal, 'timeout').mockImplementation((ms: number) => {
      timeouts.push(ms);
      return real(ms);
    });
    let now = 1_000_000;
    vi.spyOn(Date, 'now').mockImplementation(() => now);
    // The first POST "takes" 18 s, then says 404: 7 s are left, enough for one retry, which gets at most those 7 s per call.
    answerReplies = [
      () => {
        now += 18_000;
        return json({ message: 'Form not found.' }, 404);
      },
    ];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(posts()).toHaveLength(2);
    expect(timeouts.slice(0, 2)).toEqual([10_000, 10_000]);
    expect(timeouts.slice(2).every((ms) => ms <= 7_000)).toBe(true);
  });

  it('with less than 4 s left, a 404 is not retried, and the log says so', async () => {
    let now = 2_000_000;
    vi.spyOn(Date, 'now').mockImplementation(() => now);
    answerReplies = [
      () => {
        now += 22_000;
        return json({ message: 'Form not found.' }, 404);
      },
    ];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(posts()).toHaveLength(1);
    expect(logs.join('\n')).toMatch(/ok=false status=404 .*retry=skipped\(time\)/);
  });
});

describe('a 429 from OpnForm (C-AL)', () => {
  it('is retried once, with the same body and no second form read, after Retry-After', async () => {
    answerReplies = [() => new Response(JSON.stringify({ message: 'Too Many Attempts.' }), { status: 429, headers: { 'Retry-After': '0', 'Content-Type': 'application/json' } })];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(2);
    expect(posts()[1]!.body).toEqual(posts()[0]!.body);
    expect(logs.join('\n')).toMatch(/ok=true status=200 .*retried=429/);
  });

  it('a second 429 ends it: two POSTs in all', async () => {
    const limited = () => new Response('{}', { status: 429, headers: { 'Retry-After': '0' } });
    answerReplies = [limited, limited, limited];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(posts()).toHaveLength(2);
    expect(logs.join('\n')).toMatch(/ok=false status=429 .*retried=429/);
  });
});

describe('OPNFORM_FORM as a link, and refs that cannot name a form (C-AL)', () => {
  it('a pasted form link is read by its slug', async () => {
    env = { ...env, OPNFORM_FORM: `https://opnform.com/forms/${FORM}` };
    expect(formRef(env.OPNFORM_FORM)).toBe(FORM);
    await post('/api/contact', question);
    expect(gets()).toHaveLength(1);
    expect(posts()).toHaveLength(1);
  });

  it.each(['.', '..', 'https://opnform.com/'])('"%s": no fetch at all (the token never goes to another path), and Send test says why', async (ref) => {
    env = { ...env, OPNFORM_FORM: ref };
    expect(formRef(ref)).toBe('');
    expect((await post('/api/contact', question)).status).toBe(201);
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out).toMatchObject({ ok: false, status: 0, error: 'OPNFORM_FORM is not a form slug, id or link.' });
    expect(calls).toHaveLength(0);
  });
});

describe('values (C-AL)', () => {
  it('"Brand name" goes only with a trial', () => {
    const v = alertValues({ kind: 'question', name: 'A', email: 'a@example.com', phone: '', brand: 'Sneaky brand', service: '', message: 'Hi', brief: null }, { id: 'q1', completedAt: new Date(), origin: ORIGIN });
    expect(v['Brand name']).toBeUndefined();
  });

  it('"Package you\'re considering" falls back to the brief\'s package label when no service was sent', async () => {
    await post('/api/contact', { kind: 'trial', name: 'A', email: 'a@example.com', phone: '', brand: 'B', service: '', message: '', brief: { package: 'more' } });
    expect(byName(posts()[0]!.body)["Package you're considering"]).toBe('More than 20');
  });

  it('the logs of every new path hold no token, email, phone, name or message (the address in "Full name" included)', async () => {
    const form = formWith({ 'Your question': { required: true } });
    formReply = () => json(form);
    answerReplies = [() => json({ message: `bad ${EMAIL}`, errors: { [idOf(2)]: [`${EMAIL} is not valid`] } }, 422), opnformAnswer(form)];
    await post('/api/contact', trial);
    answerReplies = [() => json({ message: `captcha ${EMAIL}`, errors: { 'h-captcha-response': ['x'] } }, 422)];
    await post('/api/contact', { ...question, name: 'Second' }, '198.51.100.8');
    await adminCall('/alerts/test', { method: 'POST' });
    const all = logs.join('\n');
    expect(all).toMatch(/dropped=\["Email address"\]/);
    for (const secret of [TOKEN, EMAIL, MESSAGE, 'Priya', 'Ravi', 'Chai Co', '+91', 'chaico.in', 'test@example.com']) expect(all).not.toContain(secret);
  });
});

describe('a 422 on a field that already got "-" (C-AL)', () => {
  it('is not retried: the same body would fail the same way (a Required consent checkbox, say)', async () => {
    const form = formJson();
    formReply = () => json({ ...form, properties: [...form.properties, { id: 'consent', name: 'I agree to the terms', type: 'checkbox', required: true }] });
    answerReplies = [() => json({ message: 'x', errors: { consent: ['The I agree to the terms field must be accepted.'] } }, 422)];
    expect((await post('/api/contact', question)).status).toBe(201);
    expect(posts()).toHaveLength(1);
    expect(posts()[0]!.body!.consent).toBe('-');
    const line = logs.find((l) => l.startsWith('alerts '))!;
    expect(line).toMatch(/ok=false status=422 .*filled=\["I agree to the terms"\]/);
    expect(line).not.toMatch(/retried=/);
    answerReplies = [() => json({ message: 'x', errors: { consent: ['The I agree to the terms field must be accepted.'] } }, 422)];
    const out = (await (await adminCall('/alerts/test', { method: 'POST' })).json()) as AdminAlertsTest;
    expect(out).toMatchObject({ ok: false, status: 422, required: ['I agree to the terms'] });
    expect(out.error).toMatch(/rejected a field \(422\): "I agree to the terms"/);
  });
});
