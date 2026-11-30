/**
 * (alerts) Email alerts for sent enquiries, by relaying each completed lead to a private OpnForm form whose Email Notification
 * integration emails the founder. OpnForm's API (checked against docs.opnform.com and the OpnForm/OpnForm source, routes/api.php):
 *
 *  - Read the form: GET https://api.opnform.com/open/forms/{slug or numeric id} with "Authorization: Bearer <token>" (ability forms-read).
 *    The answer is the form object itself, not wrapped in "data" (JsonResource::withoutWrapping), with `slug` and `properties[]`, each
 *    { id, name, type, required, hidden, ... }. 401: the token is wrong or revoked; 403: it lacks forms-read or does not own the form; 404: no
 *    such form.
 *  - Submit: POST https://api.opnform.com/forms/{slug}/answer, JSON keyed by field id, no auth. "Accept: application/json" makes a
 *    validation failure a 422 JSON ({ message, errors: { <field id>: [...] } }) rather than a redirect. 200: { type: 'success',
 *    submission_id (often null: the submission is queued), ... }. 404: no such form; 403: not published, closed, password or limit.
 *    A field set to Required gets a 422 when it is empty (AnswerFormRequest); a form with captcha on gets a 422 on 'h-captcha-response' or
 *    'g-recaptcha-response', which an API answer can never pass. The stored submission fires FormSubmitted, which runs the form's
 *    integrations (the Email Notification) as for a browser answer. About 100 requests a minute per address.
 *
 * Secrets: OPNFORM_FORM (slug, id, or the form's link) and OPNFORM_TOKEN; OPNFORM_ALERTS = 'off' pauses. Field names are matched loosely
 * (case, curly quotes, spacing, a dropped "?") and the form is cached in this isolate for 10 minutes. A relay never throws and never changes
 * what the visitor sees, and it fits in RELAY_BUDGET_MS (waitUntil work is cut 30 s after the response). It logs one line per enquiry with
 * the request id, the outcome and field NAMES only (missing, dropped, filled), never a value or the token.
 */
import {
  briefLabel,
  integrationAnswer,
  mustHavesAnswer,
  objectiveAnswer,
  type AdminAlertsStatus,
  type AdminAlertsTest,
  type TrialBrief,
} from '@kreators/shared';
import type { Env } from './env';

/** The fields of the OpnForm form, verbatim and in order. The founder's form uses exactly these names (see the "Email alerts setup" report). */
export const ALERT_FIELDS = [
  'Enquiry type',
  'Full name',
  'Email address',
  'Phone or WhatsApp',
  'Brand name',
  'Website or Instagram',
  'Agency briefing for a client brand',
  "Package you're considering",
  'Videos from the price calculator',
  'Brands from the price calculator',
  'What are these videos mainly for?',
  'How prominently should the brand appear?',
  'What must every video include?',
  'After watching, what should people think, feel or do?',
  'Reference videos',
  'Link to your brand guide',
  'Anything else we should know?',
  'Your question',
  'Received at',
  'Enquiry ID',
  'Open in admin',
] as const;
export type AlertField = (typeof ALERT_FIELDS)[number];
export type AlertValues = Partial<Record<AlertField, string>>;

export const OPNFORM_API = 'https://api.opnform.com';
/** Each call to OpnForm gives up after this long. */
export const ALERT_TIMEOUT_MS = 10_000;
/** One relay (form read, answer, at most one retry) in all: Cloudflare cancels waitUntil work 30 s after the response. */
export const RELAY_BUDGET_MS = 25_000;
/** A retry is only tried with at least this much of the budget left. */
const RETRY_MIN_MS = 4_000;
/** A 429 is retried once after OpnForm's Retry-After, at most this long (2 s when it gives none). */
export const RETRY_429_MAX_MS = 5_000;
export const FORM_CACHE_MS = 10 * 60_000;
/** What a field set to Required on the form gets when we have nothing for it, so the rest of the enquiry still arrives. */
export const PLACEHOLDER = '-';
const USER_AGENT = 'kreators-army-worker';
const DEFAULT_ORIGIN = 'https://kreators.army';
const CAPTCHA_KEYS = ['h-captcha-response', 'g-recaptcha-response'];

// ---------------------------------------------------------------- config

/** A var as trimmed text: Cloudflare vars may be JSON values (a boolean, a number), so nothing here may assume a string. */
const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : v === undefined || v === null ? '' : String(v).trim());

export function alertsStatus(env: Env): AdminAlertsStatus {
  const formSet = str(env.OPNFORM_FORM) !== '';
  const tokenSet = str(env.OPNFORM_TOKEN) !== '';
  const paused = str(env.OPNFORM_ALERTS).toLowerCase() === 'off';
  return { on: formSet && tokenSet && !paused, formSet, tokenSet, paused };
}

export const alertsOn = (env: Env) => alertsStatus(env).on;

/**
 * OPNFORM_FORM as the form's slug or numeric id. A pasted link (https://opnform.com/forms/<slug>) gives its last path segment. '' when it
 * cannot name a form ("." or "..", which a URL would resolve away, sending the token to another path).
 */
export function formRef(raw: unknown): string {
  let ref = str(raw);
  if (/^https?:\/\//i.test(ref)) {
    try {
      ref = decodeURIComponent(new URL(ref).pathname.split('/').filter(Boolean).pop() ?? '').trim();
    } catch {
      ref = '';
    }
  }
  return /^\.*$/.test(ref) ? '' : ref;
}

/** The site's address for "Open in admin": PUBLIC_URL without a trailing slash, else https://kreators.army. */
export function alertOrigin(env: Pick<Env, 'PUBLIC_URL'>): string {
  const raw = str(env.PUBLIC_URL).replace(/\/+$/, '');
  return /^https?:\/\/[^\s/]+/i.test(raw) ? raw : DEFAULT_ORIGIN;
}

// ---------------------------------------------------------------- values

/** A completed lead as the contact route cleaned it. */
export interface AlertLead {
  kind: 'trial' | 'question';
  name: string;
  email: string;
  phone: string;
  brand: string;
  service: string;
  message: string;
  brief: TrialBrief | null;
}

export interface AlertMeta {
  /** The lead's D1 id. */
  id: string;
  /** When it was completed: a Date, an ISO string or SQLite's 'YYYY-MM-DD HH:MM:SS' (UTC). */
  completedAt: Date | string;
  /** alertOrigin(env). */
  origin: string;
}

// Built at module scope on purpose: the first Intl construction costs some 8 to 12 ms of ICU setup, which here counts against the Worker's
// start-up limit. Made lazy, it would land inside the first relay's request CPU (10 ms on the free plan). Do not move it.
const IST = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });

function toDate(at: Date | string): Date {
  if (at instanceof Date) return at;
  const iso = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(at) ? `${at.replace(' ', 'T')}Z` : at;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

/** "30 Nov 2026, 8:15 pm IST": India time, whatever the Worker's own zone. */
export function formatIst(at: Date | string): string {
  const parts: Record<string, string> = {};
  for (const p of IST.formatToParts(toDate(at))) parts[p.type] = p.value;
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} ${(parts.dayPeriod ?? '').toLowerCase()} IST`;
}

export const adminLink = (origin: string, id: string) => `${origin}/admin/enquiries/${encodeURIComponent(id)}`;

/**
 * The 21 fields for one lead. Empty values are left out. Never sent: the honeypot, the draft id, the address hash, drafts.
 * The brand and the agency answer go only with a trial (the agency answer only with its brief). The package is the service as sent, or the
 * brief's package label when a client sent no service (the admin's lead view does the same).
 */
export function alertValues(lead: AlertLead, meta: AlertMeta): AlertValues {
  const out: AlertValues = {};
  const put = (field: AlertField, value: string | null | undefined) => {
    const v = (value ?? '').trim();
    if (v) out[field] = v;
  };
  const trial = lead.kind === 'trial';
  const b = trial ? lead.brief : null;
  put('Enquiry type', trial ? 'Trial brief' : 'Question');
  put('Full name', lead.name);
  put('Email address', lead.email);
  put('Phone or WhatsApp', lead.phone);
  if (trial) put('Brand name', lead.brand);
  if (b) {
    put('Website or Instagram', b.website);
    put('Agency briefing for a client brand', b.isAgency ? 'Yes' : 'No');
  }
  put("Package you're considering", lead.service?.trim() || (b?.package ? briefLabel('package', b.package) : ''));
  if (b) {
    if (b.videos != null) put('Videos from the price calculator', String(b.videos));
    if (b.brands != null) put('Brands from the price calculator', String(b.brands));
    put('What are these videos mainly for?', objectiveAnswer(b.objective, b.objectiveOther ?? ''));
    put('How prominently should the brand appear?', integrationAnswer(b.integration, b.integrationOther ?? ''));
    put('What must every video include?', mustHavesAnswer(b.mustHaves ?? [], b.mustHavesOther ?? ''));
    put('After watching, what should people think, feel or do?', b.viewerResponse);
    put('Reference videos', (b.referenceLinks ?? []).join('\n'));
    put('Link to your brand guide', b.brandGuideUrl);
  }
  put(trial ? 'Anything else we should know?' : 'Your question', lead.message);
  put('Received at', formatIst(meta.completedAt));
  put('Enquiry ID', meta.id);
  put('Open in admin', adminLink(meta.origin, meta.id));
  return out;
}

/** The admin's "Send test": every field filled with plainly fake values. */
export function testValues(origin: string, now: Date = new Date()): Record<AlertField, string> {
  return {
    'Enquiry type': 'TEST: alert check',
    'Full name': 'Test (alert check)',
    'Email address': 'test@example.com',
    'Phone or WhatsApp': '+91 00000 00000',
    'Brand name': 'Test brand (alert check)',
    'Website or Instagram': 'example.com',
    'Agency briefing for a client brand': 'No',
    "Package you're considering": 'Test (alert check)',
    'Videos from the price calculator': '10',
    'Brands from the price calculator': '1',
    'What are these videos mainly for?': 'Test: this is an alert check from the admin, not a real enquiry.',
    'How prominently should the brand appear?': 'Test (alert check)',
    'What must every video include?': 'Test (alert check)',
    'After watching, what should people think, feel or do?': 'Test (alert check)',
    'Reference videos': 'https://example.com/test-video-1\nhttps://example.com/test-video-2',
    'Link to your brand guide': 'https://example.com/test-brand-guide',
    'Anything else we should know?': 'Sent from Enquiries > Email alerts > Send test. Nothing to do.',
    'Your question': 'Test (alert check)',
    'Received at': formatIst(now),
    'Enquiry ID': 'test',
    'Open in admin': `${origin}/admin/enquiries`,
  };
}

// ---------------------------------------------------------------- the form

/** Compares field names loosely: NFKC, lower case, straight quotes, one space, no trailing ? : . ! */
export function normName(name: string): string {
  return name
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[‘’‚‛′`´]/g, "'")
    .replace(/[“”„‟″]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\s?:.!]+$/, '');
}

/** PHP's truthiness, as OpnForm reads a property's `required` and `hidden` flags. */
const phpTrue = (v: unknown): boolean =>
  v === true || (typeof v === 'number' && v !== 0) || (typeof v === 'string' && v !== '' && v !== '0') || (typeof v === 'object' && v !== null && Object.keys(v).length > 0);

interface FormField {
  id: string;
  /** As written on the form. */
  name: string;
  /** normName(name). */
  key: string;
  /** Set to Required (and not hidden): OpnForm refuses the whole answer when it is empty. */
  required: boolean;
}

interface FormInfo {
  /** formRef(OPNFORM_FORM), so a changed secret misses the cache. */
  ref: string;
  slug: string;
  /** normName(field name) -> field id (the first field of that name). */
  ids: Map<string, string>;
  /** field id -> the field. */
  byId: Map<string, FormField>;
  /** The form's input fields in order (OpnForm's own blocks, types "nf-...", are left out). */
  fields: FormField[];
  at: number;
}

let cached: FormInfo | null = null;

/** Tests, and a 404 or 422 from OpnForm: the next relay reads the form again. */
export function forgetAlertForm(): void {
  cached = null;
}

type Failure = { ok: false; status: number; error: string; step: 'form' | 'answer'; kind?: string };

function words(step: 'form' | 'answer', status: number): string {
  if (status === 429) return 'OpnForm is limiting requests (429). Try again in a minute.';
  if (status >= 500) return `OpnForm had a problem (${status}). Try again later.`;
  if (step === 'form') {
    if (status === 401) return 'OpnForm did not accept the access token (401). Check OPNFORM_TOKEN: it may be wrong, revoked or expired.';
    if (status === 403) return 'The access token cannot read this form (403). It needs the forms-read ability and must belong to the account that owns the form.';
    if (status === 404) return 'OpnForm found no form for OPNFORM_FORM (404). Check the slug or id.';
    return `OpnForm answered ${status} when reading the form.`;
  }
  if (status === 404) return 'OpnForm says the form was not found or is not published (404).';
  if (status === 403) return 'OpnForm refused the submission (403): the form is not published, is closed, has a password, or reached its submission limit.';
  return `OpnForm answered ${status} to the submission.`;
}

function thrown(err: unknown, timeoutMs: number): { status: 0; error: string; kind: string } {
  const name = err instanceof Error || (typeof DOMException !== 'undefined' && err instanceof DOMException) ? (err as Error).name : '';
  if (name === 'TimeoutError' || name === 'AbortError') return { status: 0, error: `OpnForm did not answer within ${Math.ceil(timeoutMs / 1000)} seconds.`, kind: 'timeout' };
  return { status: 0, error: 'Could not reach OpnForm (network error).', kind: 'network' };
}

const headers = (extra: Record<string, string> = {}) => ({ Accept: 'application/json', 'User-Agent': USER_AGENT, ...extra });

async function readForm(env: Env, fresh: boolean, timeoutMs = ALERT_TIMEOUT_MS): Promise<{ ok: true; form: FormInfo } | Failure> {
  const ref = formRef(env.OPNFORM_FORM);
  const token = str(env.OPNFORM_TOKEN);
  if (!ref) return { ok: false, status: 0, error: 'OPNFORM_FORM is not a form slug, id or link.', step: 'form' };
  if (!fresh && cached && cached.ref === ref && Date.now() - cached.at < FORM_CACHE_MS) return { ok: true, form: cached };
  let res: Response;
  try {
    res = await fetch(`${OPNFORM_API}/open/forms/${encodeURIComponent(ref)}`, { headers: headers({ Authorization: `Bearer ${token}` }), signal: AbortSignal.timeout(timeoutMs) });
  } catch (err) {
    const t = thrown(err, timeoutMs);
    return { ok: false, status: 0, error: t.error, step: 'form', kind: t.kind };
  }
  if (!res.ok) {
    await res.body?.cancel().catch(() => undefined);
    return { ok: false, status: res.status, error: words('form', res.status), step: 'form' };
  }
  let data: unknown;
  try {
    data = await res.json();
  } catch {
    return { ok: false, status: res.status, error: "OpnForm's answer was not JSON.", step: 'form' };
  }
  // The API sends the form unwrapped; a { data: form } wrapper is taken too, in case that ever changes.
  const obj = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>;
  const form = (!Array.isArray(obj.properties) && obj.data && typeof obj.data === 'object' ? obj.data : obj) as Record<string, unknown>;
  const slug = typeof form.slug === 'string' ? form.slug.trim() : '';
  if (/^\.*$/.test(slug) || !Array.isArray(form.properties)) return { ok: false, status: res.status, error: "OpnForm's answer did not look like a form (no slug or fields).", step: 'form' };
  const info: FormInfo = { ref, slug, ids: new Map(), byId: new Map(), fields: [], at: Date.now() };
  for (const p of form.properties as unknown[]) {
    if (!p || typeof p !== 'object') continue;
    const { id, name, type, required, hidden } = p as { id?: unknown; name?: unknown; type?: unknown; required?: unknown; hidden?: unknown };
    if (typeof id !== 'string' || !id || typeof name !== 'string') continue;
    if (typeof type === 'string' && type.startsWith('nf-')) continue;
    const field: FormField = { id, name, key: normName(name), required: phpTrue(required) && !phpTrue(hidden) };
    info.fields.push(field);
    info.byId.set(id, field);
    if (field.key && !info.ids.has(field.key)) info.ids.set(field.key, id);
  }
  cached = info;
  return { ok: true, form: info };
}

interface Match {
  matched: AlertField[];
  missing: AlertField[];
  extra: string[];
  /** Every input field set to Required, by its name on the form. */
  required: string[];
}

function match(form: FormInfo): Match {
  const ours = new Set(ALERT_FIELDS.map(normName));
  const matched: AlertField[] = [];
  const missing: AlertField[] = [];
  for (const f of ALERT_FIELDS) (form.ids.has(normName(f)) ? matched : missing).push(f);
  return { matched, missing, extra: form.fields.filter((p) => !ours.has(p.key)).map((p) => p.name), required: form.fields.filter((p) => p.required).map((p) => p.name) };
}

interface Built {
  body: Record<string, string>;
  /** normName keys of the fields that carry a value of ours. */
  sent: Set<string>;
  /** Our fields left out because OpnForm refused their value. */
  dropped: AlertField[];
  /** Form fields sent as PLACEHOLDER: set to Required, or named missing by a 422, with nothing of ours to put in them. */
  filled: string[];
  /** Their normName keys. */
  filledKeys: Set<string>;
}

/**
 * The POST body: each value under its field's id. Names the form lacks are left out, and so are `drop` keys (fields whose value OpnForm
 * refused). A field the form requires, or that a 422 said was missing (`fill`), with no value of ours, gets PLACEHOLDER.
 */
function bodyFor(form: FormInfo, values: AlertValues, opts: { drop?: ReadonlySet<string>; fill?: ReadonlySet<string> } = {}): Built {
  const drop = opts.drop ?? new Set<string>();
  const fill = opts.fill ?? new Set<string>();
  const body = new Map<string, string>();
  const sent = new Set<string>();
  const dropped: AlertField[] = [];
  const filled: string[] = [];
  const filledKeys = new Set<string>();
  for (const f of ALERT_FIELDS) {
    const v = values[f];
    const key = normName(f);
    const id = form.ids.get(key);
    if (!v || !id) continue;
    if (drop.has(key)) {
      dropped.push(f);
      continue;
    }
    body.set(id, v);
    sent.add(key);
  }
  for (const p of form.fields) {
    if (body.has(p.id) || !(p.required || fill.has(p.key))) continue;
    body.set(p.id, PLACEHOLDER);
    filled.push(p.name);
    filledKeys.add(p.key);
  }
  return { body: Object.fromEntries(body), sent, dropped, filled, filledKeys };
}

interface Answer {
  ok: boolean;
  status: number;
  submissionId?: string;
  error?: string;
  /** normName keys of the form fields OpnForm named in a 422. */
  rejected: string[];
  /** A captcha 422: no retry can pass it. */
  captcha?: boolean;
  /** A 429's Retry-After, in ms, when it gave one in seconds. */
  retryAfterMs?: number;
  kind?: string;
}

async function answer(form: FormInfo, body: Record<string, string>, timeoutMs = ALERT_TIMEOUT_MS): Promise<Answer> {
  let res: Response;
  try {
    res = await fetch(`${OPNFORM_API}/forms/${encodeURIComponent(form.slug)}/answer`, {
      method: 'POST',
      headers: headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const t = thrown(err, timeoutMs);
    return { ok: false, status: 0, error: t.error, rejected: [], kind: t.kind };
  }
  let data: Record<string, unknown> = {};
  try {
    const parsed: unknown = await res.json();
    if (parsed && typeof parsed === 'object') data = parsed as Record<string, unknown>;
  } catch {
    // A body that is not JSON: the status says enough (and a 2xx without OpnForm's { type: 'success' } is not taken as sent).
  }
  if (res.ok) {
    if (data.type !== 'success') return { ok: false, status: res.status, error: `OpnForm's answer (${res.status}) did not confirm the submission was saved.`, rejected: [] };
    const id = data.submission_id;
    return { ok: true, status: res.status, rejected: [], ...(typeof id === 'string' && id ? { submissionId: id } : typeof id === 'number' ? { submissionId: String(id) } : {}) };
  }
  if (res.status === 422) {
    const errors = data.errors && typeof data.errors === 'object' ? Object.keys(data.errors as object) : [];
    if (errors.some((k) => CAPTCHA_KEYS.includes(k))) {
      return { ok: false, status: 422, error: "OpnForm wants a captcha (422): turn off Captcha in the form's settings.", rejected: [], captcha: true, kind: 'captcha' };
    }
    const onForm = errors.map((id) => form.byId.get(id)).filter((p): p is FormField => !!p);
    const named = [...onForm.map((p) => p.name), ...(errors.length > onForm.length ? ['another field'] : [])];
    const error = named.length
      ? `OpnForm rejected ${named.length === 1 ? 'a field' : 'some fields'} (422): ${named.map((n) => `"${n}"`).join(', ')}. Make ${named.length === 1 ? 'it' : 'them'} optional Short or Long text with no validation.`
      : 'OpnForm rejected the submission (422).';
    return { ok: false, status: 422, error, rejected: onForm.map((p) => p.key) };
  }
  if (res.status === 429) {
    const after = Number(res.headers.get('Retry-After'));
    return { ok: false, status: 429, error: words('answer', 429), rejected: [], ...(Number.isFinite(after) && after >= 0 && res.headers.get('Retry-After')?.trim() ? { retryAfterMs: after * 1000 } : {}) };
  }
  return { ok: false, status: res.status, error: words('answer', res.status), rejected: [] };
}

// ---------------------------------------------------------------- relay and test

export interface RelayResult {
  ok: boolean;
  status: number;
  matched: number;
  missing: string[];
  submissionId?: string;
  error?: string;
}

/** One line per relay: never a value, an email, the token or OpnForm's body. */
function logRelay(requestId: string, r: RelayResult, note: string) {
  const line = `alerts ${requestId} ok=${r.ok} status=${r.status} matched=${r.matched}/${ALERT_FIELDS.length}${r.missing.length ? ` missing=${JSON.stringify(r.missing)}` : ''}${note}`;
  if (r.ok) console.log(line);
  else console.warn(line);
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Sends one completed lead to the OpnForm form. Never throws, and stays within RELAY_BUDGET_MS. At most one retry:
 *  - 404: drop the cached form, read it again and post again;
 *  - 422 naming fields on the form: read it again and post again, leaving out the fields whose value was refused (the address goes into
 *    "Full name" when the email was refused) and putting PLACEHOLDER in the ones it said were missing (set to Required). A captcha 422, or
 *    one that names nothing we can change, is not retried;
 *  - 429: post the same body again after Retry-After (at most RETRY_429_MAX_MS).
 * Timeouts, network errors and 5xx are not retried, so OpnForm never gets the same enquiry twice.
 */
export async function relayLead(env: Env, lead: AlertLead, meta: AlertMeta, requestId: string): Promise<RelayResult> {
  const deadline = Date.now() + RELAY_BUDGET_MS;
  const left = () => deadline - Date.now();
  const budget = () => Math.max(1, Math.min(ALERT_TIMEOUT_MS, left()));
  let result: RelayResult = { ok: false, status: 0, matched: 0, missing: [] };
  let note = '';
  let kind = '';
  let built: Built | null = null;
  try {
    const values = alertValues(lead, meta);
    const attempt = async (fresh: boolean, vals: AlertValues, opts?: Parameters<typeof bodyFor>[2]): Promise<{ r: RelayResult; a?: Answer; b?: Built; form?: FormInfo }> => {
      const read = await readForm(env, fresh, budget());
      if (!read.ok) {
        kind = read.kind ?? '';
        return { r: { ok: false, status: read.status, matched: 0, missing: [], error: read.error } };
      }
      const m = match(read.form);
      const base = { matched: m.matched.length, missing: m.missing as string[] };
      if (!m.matched.length) return { r: { ok: false, status: 0, ...base, error: 'None of our field names are on the OpnForm form.' } };
      const b = bodyFor(read.form, vals, opts);
      const a = await answer(read.form, b.body, budget());
      kind = a.kind ?? '';
      return { r: { ok: a.ok, status: a.status, ...base, ...(a.submissionId ? { submissionId: a.submissionId } : {}), ...(a.error ? { error: a.error } : {}) }, a, b, form: read.form };
    };
    const first = await attempt(false, values);
    let r = first.r;
    built = first.b ?? null;
    const { a, b, form } = first;
    // A retry only where it can change the outcome: never a captcha 422, nor a 422 whose fields we cannot change (none on the form, or only
    // ones that already got PLACEHOLDER, such as a Required checkbox).
    const changeable = !!a && !!b && a.rejected.some((k) => b.sent.has(k) || !b.filledKeys.has(k));
    const retryable = !r.ok && (r.status === 404 || r.status === 429 || (r.status === 422 && !!a && !a.captcha && changeable));
    if (retryable && a && b && form) {
      if (left() < RETRY_MIN_MS) {
        note = ' retry=skipped(time)';
      } else if (r.status === 429) {
        note = ' retried=429';
        await wait(Math.min(a.retryAfterMs ?? 2_000, RETRY_429_MAX_MS, Math.max(0, left() - RETRY_MIN_MS)));
        const again = await answer(form, b.body, budget());
        kind = again.kind ?? '';
        r = { ok: again.ok, status: again.status, matched: r.matched, missing: r.missing, ...(again.submissionId ? { submissionId: again.submissionId } : {}), ...(again.error ? { error: again.error } : {}) };
      } else {
        note = ` retried=${r.status}`;
        forgetAlertForm();
        const drop = new Set(a.rejected.filter((k) => b.sent.has(k)));
        const fill = new Set(a.rejected.filter((k) => !b.sent.has(k)));
        const vals: AlertValues = { ...values };
        // OpnForm's email check is stricter than the site's: when it refuses the address, the address still arrives, in the name.
        if (drop.has(normName('Email address')) && values['Email address']) vals['Full name'] = `${values['Full name'] ?? ''} (email: ${values['Email address']})`.trim();
        const second = await attempt(true, vals, { drop, fill });
        r = second.r;
        built = second.b ?? built;
      }
    }
    if (built?.dropped.length) note += ` dropped=${JSON.stringify(built.dropped)}`;
    if (built?.filled.length) note += ` filled=${JSON.stringify(built.filled)}`;
    if (kind) note += ` error=${kind}`;
    result = r;
  } catch (err) {
    result = { ...result, error: 'The relay failed.' };
    note += ` error=${err instanceof Error ? err.name : 'unknown'}`;
  }
  try {
    logRelay(requestId, result, note);
  } catch {
    // Logging must not break the relay either.
  }
  return result;
}

/** The admin's "Send test": reads the form afresh, reports the names, and sends one plainly fake submission. Works while paused. */
export async function testAlerts(env: Env, requestId: string): Promise<AdminAlertsTest> {
  const none = { matched: 0, missing: [], extra: [], required: [] };
  const s = alertsStatus(env);
  if (!s.formSet || !s.tokenSet) {
    const need = [s.formSet ? '' : 'OPNFORM_FORM', s.tokenSet ? '' : 'OPNFORM_TOKEN'].filter(Boolean).join(' and ');
    return { ok: false, status: 0, ...none, error: `Not set up: add the ${need} secret${need.includes(' and ') ? 's' : ''} first.` };
  }
  try {
    forgetAlertForm();
    const read = await readForm(env, true);
    if (!read.ok) {
      console.warn(`alerts-test ${requestId} ok=false status=${read.status} step=form`);
      return { ok: false, status: read.status, ...none, error: read.error };
    }
    const m = match(read.form);
    const base = { matched: m.matched.length, missing: m.missing as string[], extra: m.extra, required: m.required };
    if (!m.matched.length) return { ok: false, status: 0, ...base, error: 'None of our field names are on the OpnForm form. Check OPNFORM_FORM points at the right form.' };
    const a = await answer(read.form, bodyFor(read.form, testValues(alertOrigin(env))).body);
    console.log(
      `alerts-test ${requestId} ok=${a.ok} status=${a.status} matched=${m.matched.length}/${ALERT_FIELDS.length}${m.missing.length ? ` missing=${JSON.stringify(m.missing)}` : ''}${m.required.length ? ` required=${JSON.stringify(m.required)}` : ''}${a.kind ? ` error=${a.kind}` : ''}`,
    );
    return { ok: a.ok, status: a.status, ...base, ...(a.submissionId ? { submissionId: a.submissionId } : {}), ...(a.error ? { error: a.error } : {}) };
  } catch {
    return { ok: false, status: 0, ...none, error: 'The test failed on our side.' };
  }
}
