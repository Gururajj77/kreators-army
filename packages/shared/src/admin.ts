/**
 * The admin API's shapes (admin brief 4.2, with V2-SPEC 2.11's deltas). Everything here is admin-only: canonical MEGA links
 * (with their keys) appear in these answers and never in the public `Video`.
 */
import type { ApiErrorBody } from './api.ts';
import type { TrialBrief } from './brief.ts';
import type { Lead, VideoAspect } from './videos.ts';

// ---- sources and MEGA -------------------------------------------------------------------------------

/** What plays, in order of preference (the generated `videos.source` column). 'none' is for drafts only. */
export const VIDEO_SOURCES = ['mega', 'file', 'youtube', 'wave', 'none'] as const;
export type VideoSource = (typeof VIDEO_SOURCES)[number];

export type MegaLinkKind = 'file' | 'folder-file';
export type MegaProblem =
  | 'not-mega' | 'no-key' | 'bad-key' | 'bad-link' | 'folder' // the link itself
  | 'not-found' | 'removed' | 'blocked' | 'over-quota' | 'busy' | 'upstream' // MEGA said
  | 'not-video'; // the file's header said
export type StreamGrade = 'ready' | 'heavy' | 'too-heavy' | 'unknown';
export type MegaWarningCode =
  | 'over-720p' | 'over-1080p' | 'bitrate-high' | 'bitrate-very-high'
  | 'hevc' | 'video-codec' | 'audio-codec' | 'no-audio' | 'not-fast-start' | 'no-header-info';

export interface MegaWarning {
  code: MegaWarningCode;
  message: string;
}

/** What MEGA and the file's own header said about a file. */
export interface MegaMeta {
  name: string | null;
  /** Bytes. */
  size: number;
  /** Displayed size, after rotation. */
  width: number | null;
  height: number | null;
  durationMs: number | null;
  /** Bits per second: size * 8 / duration. */
  bitrate: number | null;
  /** Video then audio sample-entry codes: 'avc1+mp4a', 'hvc1+mp4a', 'avc1' (no sound). Null when no header was read. */
  codec: string | null;
  /** moov before mdat. */
  fastStart: boolean | null;
}

export type MegaInspect =
  | {
      ok: true;
      /** The handle stored in `mega_handle`: the file's own, or its node handle inside a folder. */
      handle: string;
      kind: MegaLinkKind;
      /** Admin only: the canonical link, key included. */
      canonical: string;
      meta: MegaMeta;
      grade: StreamGrade;
      /** One line each: HEVC, other video codec, audio codec, no audio, not fast start, no header info. Grade copy is separate. */
      warnings: MegaWarning[];
      /** False for HEVC or an unknown video codec: it can be saved as a draft but cannot be published. */
      playable: boolean;
      /** The muted-preview rule (V2-SPEC 2.4.4) for this file. */
      previewOk: boolean;
      suggestedTitle: string;
      suggestedAspect: VideoAspect | null;
      /** '/media/mega-<handle>.mp4': streams for the admin session before the link is saved. */
      previewUrl: string;
      /** MEGA's own player, file links only. Admin only. */
      embedUrl: string | null;
      duplicate: { id: string; title: string; inBin: boolean } | null;
      /** ISO. */
      checkedAt: string;
      /** Came from mega_probes (under 24 hours old). */
      cached: boolean;
    }
  | { ok: false; problem: MegaProblem; message: string; handle?: string; retryAfter?: number };

/**
 * (admin8) GET /api/admin/mega/source?video=<id> | ?probe=<handle>: what the admin's browser needs to read one MEGA file itself (the Worker
 * never touches video bytes). `key` is the 32-byte file key, base64url. Admin only, Cache-Control: no-store, never logged.
 */
export type MegaFileSource =
  | { kind: 'file'; handle: string; key: string; size: number | null }
  | { kind: 'folder-file'; folder: string; node: string; key: string; size: number | null };

// ---- videos ------------------------------------------------------------------------------------------

export type VideoProblem =
  | 'no-title' | 'no-brand' | 'no-stream' | 'no-poster'
  | 'mega-heavy' | 'mega-too-heavy' | 'mega-unreachable' | 'mega-key-in-secret'
  | 'hevc' | 'video-codec' | 'audio-codec' | 'not-fast-start' | 'no-header-info' | 'no-mega';

/** These block publishing; the rest (HEVC, other codecs, heavy files, index at the end) are warnings only and never stop a publish or a stream. */
export const BLOCKING_PROBLEMS: readonly VideoProblem[] = ['no-title', 'no-brand', 'no-stream', 'mega-unreachable'];

export interface AdminMega {
  handle: string;
  kind: MegaLinkKind;
  /** Canonical link with key; null while the key is still in the MEGA_LINKS secret. */
  url: string | null;
  keyIn: 'library' | 'secret';
  meta: MegaMeta | null;
  grade: StreamGrade;
  /** ISO, or null when never checked. */
  checkedAt: string | null;
  error: MegaProblem | null;
  embedUrl: string | null;
  playable: boolean;
  previewOk: boolean;
  /** (admin8) 8 hex characters that change whenever the row points at another file (SHA-256 of the canonical link, or of the handle while the key is in the secret). */
  tag?: string;
}

export interface AdminPoster {
  /** '/media/p/<id>/<sha16>.<ext>' or the v1 poster_url. */
  url: string;
  /** False for a v1 /media/*.jpg or https poster. */
  stored: boolean;
  width: number | null;
  height: number | null;
  timeMs: number | null;
  /** (pv) True when the "Thumbnails & previews" pass picked it; false or missing when it was set by hand (never replaced by "Make missing"). */
  auto?: boolean;
}

/** (pv) The stored hover clip (migration 0008). */
export interface AdminPreview {
  /** '/media/pv/<id>/<sha16>.<mp4|webm>' */
  url: string;
  mime: 'video/mp4' | 'video/webm';
  size: number;
  width: number | null;
  height: number | null;
  durationMs: number | null;
  startMs: number | null;
  madeAt: string;
}

export interface AdminVideo {
  id: string;
  title: string;
  brand: string;
  category: string | null;
  platform: string | null;
  aspect: VideoAspect;
  views: number;
  /** The day it was uploaded, 'YYYY-MM-DD', or null when not set. */
  uploadDate: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  source: VideoSource;
  /** The public streamUrl: a bundled file ('/media/<name>.mp4'), or null (a MEGA row plays in MEGA's player; the admin reads MEGA itself, see MegaFileSource). */
  streamUrl: string | null;
  mega: AdminMega | null;
  fileRef: string | null;
  waveRef: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  poster: AdminPoster | null;
  /** (pv) The stored hover clip, or null. Missing from answers made before migration 0008. */
  preview?: AdminPreview | null;
  importId: string | null;
  problems: VideoProblem[];
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

/** POST creates (title required), PATCH changes only what is present. null clears an optional field. */
export interface VideoWrite {
  title?: string;
  brand?: string;
  category?: string | null;
  platform?: string | null;
  aspect?: VideoAspect;
  views?: number;
  /** 'YYYY-MM-DD' (a real calendar day, not in the future); null or '' clears it. */
  uploadDate?: string | null;
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
  /** Any accepted MEGA form (file or folder file). A bare folder is a 400 with field 'mega'. null clears every mega_* column. */
  mega?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  /** '/media/<name>.mp4' */
  file?: string | null;
  /** v1 style: https image or /media/<name>.(jpg|png|webp); a stored poster wins. */
  posterUrl?: string | null;
  /** PATCH: 409 'stale' if the row changed since. */
  expectUpdatedAt?: string;
  /** @deprecated v1 CLI alias: MEGA -> mega, /media path -> file, YouTube -> youtube; wave -> 400 'wave-retired'. */
  url?: string;
}

export interface SaveWarning {
  /** A MegaWarningCode, or 'heavy', 'too-heavy', 'no-mega', 'instagram-in-use', 'youtube-in-use'. */
  code: string;
  message: string;
}
export interface VideoSaved {
  video: AdminVideo;
  warnings: SaveWarning[];
}
export interface AdminVideoList {
  videos: AdminVideo[];
  legacySecretCount: number;
  binCount: number;
}

// ---- bulk actions on the videos list (sel, round 4) -------------------------------------------------------

/** POST /api/admin/videos/bulk: one action on up to BULK_MAX videos, each with the same rules as its single route. */
export const BULK_ACTIONS = ['publish', 'unpublish', 'feature', 'unfeature', 'set', 'bin', 'restore', 'purge'] as const;
export type BulkAction = (typeof BULK_ACTIONS)[number];
export const BULK_MAX = 200;
/** The fields 'set' may change (validated as a VideoWrite; null or '' clears category, platform and uploadDate). */
export const BULK_FIELDS = ['brand', 'category', 'platform', 'uploadDate', 'aspect'] as const;
export type BulkField = (typeof BULK_FIELDS)[number];
export type BulkFields = Pick<VideoWrite, BulkField>;

export interface BulkRequest {
  ids: string[];
  action: BulkAction;
  /** 'set' only. */
  fields?: BulkFields;
}
export interface BulkFailure {
  id: string;
  code: AdminErrorCode;
  message: string;
  /** 'cannot-publish': what blocks it. */
  problems?: VideoProblem[];
}
export interface BulkResult {
  /** Every video the action reached, as it is now (purged ones are only in doneIds). */
  done: AdminVideo[];
  doneIds: string[];
  failed: BulkFailure[];
}

// ---- import -------------------------------------------------------------------------------------------

export type ImportStatus =
  | 'checking' | 'ready' | 'heavy' | 'too-heavy' | 'unknown-quality' | 'busy' | 'unreachable' | 'not-video'
  | 'no-key' | 'invalid' | 'duplicate' | 'duplicate-in-file' | 'needs-mega' | 'folder-limit' | 'unplayable';

export interface ImportRow {
  rowId: string;
  line: number | null;
  folder: { handle: string; name: string | null } | null;
  /** Canonical link (admin only). For a 'no-key' row, the link without its key, so a pasted key can be appended. */
  mega: string | null;
  handle: string | null;
  megaKind: MegaLinkKind | null;
  fileName: string | null;
  size: number | null;
  instagram: string | null;
  youtube: string | null;
  title: string;
  titleFrom: 'column' | 'text' | 'file-name' | 'none';
  brand: string;
  category: string | null;
  platform: string | null;
  views: number;
  uploadDate: string | null;
  aspect: VideoAspect | null;
  status: ImportStatus;
  check: MegaInspect | null;
  duplicate: { id: string; title: string; inBin: boolean; canFillLinks: boolean } | null;
  duplicateOfRow: string | null;
  notes: string[];
  selected: boolean;
}

export interface ImportDryRunRequest {
  text?: string;
  rows?: Partial<ImportRow>[];
  fileName?: string;
}
export interface ImportPreview {
  importId: string;
  format: 'line' | 'block' | 'table' | 'json' | 'rows';
  rows: ImportRow[];
  ignored: { line: number; link: string; reason: string }[];
  pairable: { instagram?: number; youtube?: number };
  counts: Partial<Record<ImportStatus, number>>;
}

export interface ImportCommitRow {
  rowId: string;
  action: 'create' | 'fill-links';
  /** fill-links only. */
  targetId?: string;
  mega: string | null;
  instagram: string | null;
  youtube: string | null;
  title: string;
  brand: string;
  category: string | null;
  platform: string | null;
  views: number;
  uploadDate: string | null;
  aspect: VideoAspect | null;
}
export interface ImportCommitRequest {
  importId: string;
  rows: ImportCommitRow[];
}
export interface ImportCommitResponse {
  importId: string;
  created: AdminVideo[];
  updated: AdminVideo[];
  skipped: { rowId: string; reason: 'needs-check' | 'mega-unusable' | 'duplicate' | 'invalid'; message: string }[];
}

// ---- enquiries ----------------------------------------------------------------------------------------

/**
 * The inbox column of 0005 (new · contacted · archived). Since the lead pipeline (0010) the stage is what the founder moves; the API keeps
 * `status` in step with it (leadStatusFor), so `pnpm leads --status`, a Worker rolled back to before 0010 and its admin still read sensibly.
 */
export const LEAD_STATUSES = ['new', 'contacted', 'archived'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export const LEAD_KINDS = ['trial', 'question'] as const;
export type LeadKind = (typeof LEAD_KINDS)[number];

/** (form7) 'partial': the visitor stopped before sending; the form saved what they had answered. */
export const LEAD_COMPLETIONS = ['complete', 'partial'] as const;
export type LeadCompletion = (typeof LEAD_COMPLETIONS)[number];

/**
 * (lead pipeline, migration 0010) The stages an enquiry moves through, in pipeline order. Every one can be chosen in the admin.
 * spam and test are labels, not contact: they never set contactedAt.
 */
export const LEAD_STAGES = ['new', 'contacted', 'qualified', 'trial', 'won', 'lost', 'spam', 'test'] as const;
export type LeadPipelineStage = (typeof LEAD_STAGES)[number];
/**
 * 'archived' sits outside the pipeline: put away from any stage (enq, 2026-12-01), and where enquiries archived before the pipeline stayed.
 * Archiving keeps contactedAt, the deal value and the note; Unarchive puts it back in Contacted or New (unarchiveStageFor). The list's "All"
 * leaves it out (LEAD_STAGE_UNARCHIVED); it has a tab of its own.
 */
export type LeadStage = LeadPipelineStage | 'archived';
/** Every stage a row can hold, Archived last. (A literal, not a spread, so the public bundle drops it.) */
export const ALL_LEAD_STAGES: readonly LeadStage[] = ['new', 'contacted', 'qualified', 'trial', 'won', 'lost', 'spam', 'test', 'archived'];
export const LEAD_STAGE_LABELS: Record<LeadStage, string> = {
  new: 'New',
  contacted: 'Contacted',
  qualified: 'Qualified',
  trial: 'Trial',
  won: 'Won',
  lost: 'Lost',
  spam: 'Spam',
  test: 'Test',
  archived: 'Archived',
};
/** Moving an enquiry into one of these for the first time stamps contactedAt (once; it never changes after). */
export const LEAD_CONTACT_STAGES: readonly LeadStage[] = ['contacted', 'qualified', 'trial', 'won', 'lost'];
/** A deal value is at most ₹10 crore (a typo guard), in whole rupees. */
export const MAX_WON_INR = 100_000_000;
// (enq, 2026-12-01) Any enquiry can be deleted for good, from any stage (DELETE /leads/:id, or several at once with POST /leads/bulk).

export const isLeadStage = (v: unknown): v is LeadStage => typeof v === 'string' && (ALL_LEAD_STAGES as readonly string[]).includes(v);
export const isPipelineStage = (v: unknown): v is LeadPipelineStage => typeof v === 'string' && (LEAD_STAGES as readonly string[]).includes(v);

/**
 * (enq) The `stage` filter for every stage except Archived: the admin's "All" tab and its CSV (GET /leads?stage=unarchived). 'all', or no
 * stage at all, still lists every stage, Archived included (pnpm leads, older admins).
 */
export const LEAD_STAGE_UNARCHIVED = 'unarchived';
/** What GET /leads and /leads.csv take as `stage`. */
export type LeadStageFilter = LeadStage | 'all' | typeof LEAD_STAGE_UNARCHIVED;

/** (enq) Where Unarchive puts an enquiry back: Contacted once it was ever contacted (contactedAt is set), else New. */
export function unarchiveStageFor(lead: { contactedAt: string | null }): LeadPipelineStage {
  return lead.contactedAt ? 'contacted' : 'new';
}

/** The old inbox column for a stage: new stays new, the working stages read as contacted, everything closed reads as archived. */
export function leadStatusFor(stage: LeadStage): LeadStatus {
  if (stage === 'new') return 'new';
  if (stage === 'contacted' || stage === 'qualified' || stage === 'trial') return 'contacted';
  return 'archived';
}

/** Where an enquiry came from. 'form' is the site's form; the others are added by hand in the admin ("Add enquiry"). */
export const LEAD_SOURCES = ['form', 'whatsapp', 'phone', 'email', 'other'] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];
export const LEAD_SOURCE_LABELS: Record<LeadSource, string> = { form: 'Site form', whatsapp: 'WhatsApp', phone: 'Phone call', email: 'Email', other: 'Other' };

export interface AdminLead extends Lead {
  kind: LeadKind;
  brand: string;
  brief: TrialBrief | null;
  /** The old inbox column, kept in step with `stage` (leadStatusFor). Read `stage`. */
  status: LeadStatus;
  /** When the stage (or the old status) last changed. */
  statusAt: string | null;
  note: string;
  completion: LeadCompletion;
  /** The furthest step reached (1 to 5, 6 = the review); null for leads sent before progressive saving. */
  stepReached: number | null;
  /** When each step's answers were last saved, by step number ("1" to "6"); {} for older leads. */
  steps: Record<string, string>;
  /** The last save (partial) or the send (complete); null for older leads. */
  updatedAt: string | null;
  /** (0010) Where it is in the pipeline. */
  stage: LeadStage;
  /** (0010) When it first moved from New into a contact stage (LEAD_CONTACT_STAGES); set once. */
  contactedAt: string | null;
  /** (0010) The deal value in whole rupees, ex-GST, entered when it is won. Kept if the stage moves on, but only meaningful while Won. */
  wonInr: number | null;
  /** (0010) 'form' for the site's form; the rest were added by hand. */
  source: LeadSource;
}
export interface AdminLeadList {
  leads: AdminLead[];
  nextCursor: string | null;
  /** Complete enquiries by the old status (partial ones are not counted: nobody has sent them yet). */
  counts: Record<LeadStatus, number>;
  /** (form7) Partial leads by the old status. */
  partial: Record<LeadStatus, number>;
  /** (0010) Complete enquiries by stage. */
  stages: Record<LeadStage, number>;
  /** (0010) Partial leads by stage. */
  partialStages: Record<LeadStage, number>;
  /** (0010) The deal values of every Won enquiry, added up (whole rupees). */
  wonTotalInr: number;
}

/** (0010) POST /api/admin/leads: an enquiry that came by WhatsApp, phone, email or anything else, added by hand. */
export interface AdminLeadCreate {
  source: Exclude<LeadSource, 'form'>;
  /** Default 'question'. A hand-added trial has no guided brief. */
  kind?: LeadKind;
  name?: string;
  email?: string;
  phone?: string;
  brand?: string;
  /** The package they asked about, at most 60 characters. */
  service?: string;
  /** What they asked for, at most 4000 characters. */
  message?: string;
  /** Private note, at most 2000 characters. */
  note?: string;
  /** Default 'new'. */
  stage?: LeadPipelineStage;
  /** Only with stage 'won'. */
  wonInr?: number | null;
  /** When it came in (ISO 8601 with a zone, such as the browser's toISOString()); default now. Not in the future. */
  receivedAt?: string;
}

/**
 * (0010) PATCH /api/admin/leads/:id. `status` is the old inbox move (new · contacted · archived), still taken from older clients. Any stage
 * can be chosen, Archived included (enq).
 */
export interface AdminLeadPatch {
  stage?: LeadStage;
  wonInr?: number | null;
  note?: string;
  status?: LeadStatus;
}

/**
 * (enq) POST /api/admin/leads/bulk: one action on several enquiries at once, from the list's Select mode, in one D1 batch.
 *   archive    any stage to Archived (contactedAt, the deal value and the note are kept)
 *   unarchive  Archived back to Contacted or New, per row (unarchiveStageFor); a row that is not archived is left as it is
 *   delete     deleted for good, from any stage
 */
export const LEAD_BULK_ACTIONS = ['archive', 'unarchive', 'delete'] as const;
export type LeadBulkAction = (typeof LEAD_BULK_ACTIONS)[number];
/** At most this many ids in one request (1 to 100, no repeats). The admin sends a longer selection in parts. */
export const LEAD_BULK_MAX = 100;
export interface AdminLeadBulk {
  action: LeadBulkAction;
  ids: string[];
}
export interface AdminLeadBulkResult {
  /**
   * The enquiries this request changed: archived, moved back out of Archived, or deleted. One already as asked (archive of an archived
   * enquiry, unarchive of one that isn't archived) is left untouched and counts in neither `done` nor `missing`.
   */
  done: number;
  /** The ids that matched no enquiry (deleted meanwhile, or never there), in the order sent. */
  missing: string[];
}

// ---- reports ------------------------------------------------------------------------------------------

/** A report kept for the founder's reference (GET /api/admin/reports). Bundled into the Worker, never into the public site. */
export interface AdminReportMeta {
  slug: string;
  title: string;
  /** yyyy-mm-dd */
  date: string;
  /** One or two plain sentences for the list. */
  summary: string;
}
export interface AdminReport extends AdminReportMeta {
  /** The report as Markdown (headings, lists, tables, links, code). Rendered as text by the admin, never as HTML. */
  markdown: string;
}

// ---- (alerts) email alerts through OpnForm ------------------------------------------------------------

/** GET /api/admin/alerts: booleans only; the secrets themselves are never sent back. */
export interface AdminAlertsStatus {
  /** Both secrets are set and OPNFORM_ALERTS is not 'off': each sent enquiry is relayed. */
  on: boolean;
  /** OPNFORM_FORM (the form's slug or id) is set. */
  formSet: boolean;
  /** OPNFORM_TOKEN (an OpnForm access token with forms-read) is set. */
  tokenSet: boolean;
  /** OPNFORM_ALERTS is 'off'. */
  paused: boolean;
}

/** POST /api/admin/alerts/test: what reading the form found, and how the one test submission went. Names only, never values. */
export interface AdminAlertsTest {
  /** OpnForm took the test submission. */
  ok: boolean;
  /** OpnForm's HTTP status for the step that decided the result (0 when it never answered or nothing was sent). */
  status: number;
  /** How many of our field names were found on the form (matched + missing.length is every field we send). */
  matched: number;
  /** Our field names not found on the form. */
  missing: string[];
  /** Fields on the form that are not in our list (they stay empty, or get "-" when set to Required). */
  extra: string[];
  /**
   * Fields set to Required on the form, by their name there. OpnForm refuses an enquiry that leaves one empty, so the relay sends "-" in
   * it; the founder should turn Required off. Empty when the form could not be read.
   */
  required: string[];
  /** OpnForm's id for the submission, when it gives one (it often answers null while it queues the submission). */
  submissionId?: string;
  /** What went wrong, in plain words. */
  error?: string;
}

// ---- session and errors -------------------------------------------------------------------------------

export interface AdminSession {
  via: 'cookie' | 'bearer';
  /** ISO; null for bearer. */
  expiresAt: string | null;
  idleExpiresAt: string | null;
  weakPasskey: boolean;
  /** MEGA_LINKS is set. */
  legacySecret: boolean;
}

export type AdminErrorCode =
  | 'admin-off' | 'locked' | 'expired' | 'wrong-passkey' | 'too-many' | 'forbidden' | 'bad-request' | 'not-found'
  | 'duplicate' | 'stale' | 'order-stale' | 'conflict' | 'not-in-bin' | 'too-large' | 'unsupported-type'
  | 'cannot-publish' | 'mega-unusable' | 'wave-retired';

export interface AdminErrorBody extends ApiErrorBody {
  code: AdminErrorCode;
  field?: string;
  retryAfter?: number;
  triesLeft?: number;
  problems?: VideoProblem[];
  existingId?: string;
  inBin?: boolean;
  video?: AdminVideo;
  /** 409 order-stale: the current order. */
  order?: { id: string; sortOrder: number }[];
  /** 422 mega-unusable: what MEGA or the file said. */
  megaProblem?: MegaProblem;
}

// ---- (admin10) storage housekeeping ----------------------------------------------------------------------

/** What GET /api/admin/storage/unused would remove and POST /api/admin/storage/clear removed, group by group. */
export const STORAGE_GROUPS = ['binMedia', 'orphanMedia', 'megaChecks', 'sessions', 'attempts'] as const;
export type StorageGroup = (typeof STORAGE_GROUPS)[number];

export interface StorageGroupCount {
  /** Rows: for the media groups, thumbnails plus previews. */
  count: number;
  /** Stored bytes (BLOB or text length); null where a size means nothing (a sign-in row). */
  bytes: number | null;
  /** The media groups only: how many thumbnails and how many previews. */
  posters?: number;
  previews?: number;
  /** binMedia only: how many videos in the Bin have something stored. */
  videos?: number;
}

export interface StorageReport {
  groups: Record<StorageGroup, StorageGroupCount>;
  total: { count: number; bytes: number };
}

// ---- reports: a safe Markdown reader ----------------------------------------------------------------------
// The admin's Reports page turns a report's Markdown into a tree with parseMarkdown and renders it as React elements
// (apps/web/src/admin/Markdown.tsx), so nothing is ever parsed as HTML: a <script> in a report shows as the text "<script>".
// It lives in this file because apps/web/vite.config.ts keeps admin.ts out of the public `shared` chunk: only the admin downloads it.
//
// Covers what the reports use: ATX headings (# to ######, with unique ids for a contents list), paragraphs (soft breaks join with a space;
// two trailing spaces or a trailing backslash make a hard break), - * + and 1. lists (nested by indentation, - [ ] and - [x] tasks),
// GFM pipe tables (alignment, \| escapes, pipes inside `code` kept), > quotes, ``` and ~~~ fences, --- rules, and inline **strong**,
// *em* / _em_ (never inside snake_case), `code`, [links](url), <https://autolinks> and bare http(s) links.
// A link keeps only http(s), mailto, a site path (/pricing) or a fragment (#top); any other target stays plain text.

export type MdInline =
  | { type: 'text'; text: string }
  | { type: 'strong'; children: MdInline[] }
  | { type: 'em'; children: MdInline[] }
  | { type: 'code'; text: string }
  | { type: 'link'; href: string; children: MdInline[] }
  | { type: 'br' };

export type MdAlign = 'left' | 'center' | 'right' | null;

export interface MdListItem {
  /** null for a plain item; true or false for a - [x] or - [ ] task. */
  checked: boolean | null;
  children: MdBlock[];
}

export type MdBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; id: string; children: MdInline[] }
  | { type: 'paragraph'; children: MdInline[] }
  | { type: 'list'; ordered: boolean; start: number; items: MdListItem[] }
  | { type: 'table'; align: MdAlign[]; head: MdInline[][]; rows: MdInline[][][] }
  | { type: 'code'; lang: string; text: string }
  | { type: 'quote'; children: MdBlock[] }
  | { type: 'rule' };

const FENCE = /^ {0,3}(`{3,}|~{3,})[ \t]*([^`\s]*)[^`]*$/;
const HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/;
const RULE = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const QUOTE = /^ {0,3}>[ ]?(.*)$/;
const LIST = /^([ ]*)([-*+]|\d{1,9}[.)])(?:([ \t]+)(.*))?$/;
const ESCAPABLE = /[\\`*_{}[\]()#+\-.!|>~<"']/;
const WORD = /[\p{L}\p{N}]/u;

/** The text of inline nodes, without formatting: for ids, contents lists and plain labels. */
export function mdText(nodes: readonly MdInline[]): string {
  return nodes.map((n) => (n.type === 'text' || n.type === 'code' ? n.text : n.type === 'br' ? ' ' : mdText(n.children))).join('');
}

/** A link target the admin may follow, or null: http(s), mailto, a site path or a fragment. */
export function safeHref(raw: string): string | null {
  const href = raw.trim();
  if (/^https?:\/\/[^\s]+$/i.test(href) || /^mailto:[^\s]+$/i.test(href)) return href;
  if ((href.startsWith('/') && !href.startsWith('//')) || href.startsWith('#')) return href;
  return null;
}

// ---------------------------------------------------------------- inline

function pushText(out: MdInline[], text: string) {
  if (!text) return;
  const last = out.at(-1);
  if (last?.type === 'text') last.text += text;
  else out.push({ type: 'text', text });
}

/** Where the code span opened by `n` backticks at `at` closes (the index of its closing run), or -1. */
function codeClose(src: string, at: number, n: number): number {
  let j = at + n;
  while (j < src.length) {
    const k = src.indexOf('`', j);
    if (k < 0) return -1;
    let m = 1;
    while (src[k + m] === '`') m++;
    if (m === n) return k;
    j = k + m;
  }
  return -1;
}

/** The end of a [text](target) link starting at `at`, or null when it is not one (a "[ ]" or "[KA-01]" stays text). */
function readLink(src: string, at: number): { text: string; href: string; end: number } | null {
  let depth = 0;
  let j = at;
  for (; j < src.length; j++) {
    const c = src[j];
    if (c === '\\') {
      j++;
      continue;
    }
    if (c === '`') {
      let n = 1;
      while (src[j + n] === '`') n++;
      const close = codeClose(src, j, n);
      if (close >= 0) j = close + n - 1;
      continue;
    }
    if (c === '[') depth++;
    else if (c === ']' && --depth === 0) break;
  }
  if (j >= src.length || src[j + 1] !== '(') return null;
  let paren = 0;
  let k = j + 1;
  for (; k < src.length; k++) {
    const c = src[k];
    if (c === '\\') {
      k++;
      continue;
    }
    if (c === '(') paren++;
    else if (c === ')' && --paren === 0) break;
    else if (c === '\n') return null;
  }
  if (k >= src.length) return null;
  let target = src.slice(j + 2, k).trim();
  if (target.startsWith('<')) target = target.slice(1, target.indexOf('>') > 0 ? target.indexOf('>') : undefined);
  else target = target.split(/\s+/)[0] ?? '';
  return { text: src.slice(at + 1, j), href: target, end: k + 1 };
}

/** A bare URL without the punctuation that ends a sentence, or an unbalanced closing bracket. */
function trimUrl(url: string): string {
  let u = url;
  for (;;) {
    const before = u;
    u = u.replace(/[.,;:!?'"*_`]+$/, '');
    if (u.endsWith(')') && (u.match(/\(/g)?.length ?? 0) < (u.match(/\)/g)?.length ?? 0)) u = u.slice(0, -1);
    if (u.endsWith(']') && (u.match(/\[/g)?.length ?? 0) < (u.match(/\]/g)?.length ?? 0)) u = u.slice(0, -1);
    if (u === before) return u;
  }
}

/** Emphasis opened by the run of `*` or `_` at `at`, or null (the caller then keeps the run as text). */
function readEmphasis(src: string, at: number, n: number): { node: MdInline; end: number } | null {
  const ch = src[at]!;
  const after = src[at + n];
  const before = at > 0 ? src[at - 1]! : ' ';
  if (n > 3 || !after || /\s/.test(after)) return null;
  if (ch === '_' && WORD.test(before)) return null;
  let j = at + n;
  while (j < src.length) {
    const c = src[j]!;
    if (c === '\\') {
      j += 2;
      continue;
    }
    if (c === '`') {
      let m = 1;
      while (src[j + m] === '`') m++;
      const close = codeClose(src, j, m);
      j = close >= 0 ? close + m : j + m;
      continue;
    }
    if (c === ch) {
      let m = 1;
      while (src[j + m] === ch) m++;
      const closes = m === n && !/\s/.test(src[j - 1] ?? ' ') && !(ch === '_' && WORD.test(src[j + m] ?? ''));
      if (closes) {
        const inner = src.slice(at + n, j);
        if (!inner.trim()) return null;
        const children = parseInline(inner);
        const node: MdInline = n === 1 ? { type: 'em', children } : n === 2 ? { type: 'strong', children } : { type: 'strong', children: [{ type: 'em', children }] };
        return { node, end: j + m };
      }
      j += m;
      continue;
    }
    j++;
  }
  return null;
}

/** Inline Markdown to nodes. Newlines are soft breaks (a space) unless the line ended in two spaces or a backslash. */
export function parseInline(src: string): MdInline[] {
  const out: MdInline[] = [];
  let buf = '';
  const flush = () => {
    pushText(out, buf);
    buf = '';
  };
  let i = 0;
  while (i < src.length) {
    const ch = src[i]!;
    if (ch === '\\' && i + 1 < src.length) {
      const next = src[i + 1]!;
      if (next === '\n') {
        flush();
        out.push({ type: 'br' });
        i += 2;
        while (src[i] === ' ') i++;
        continue;
      }
      if (ESCAPABLE.test(next)) {
        buf += next;
        i += 2;
        continue;
      }
    }
    if (ch === '\n') {
      const hard = / {2,}$/.test(buf);
      buf = buf.replace(/[ \t]+$/, '');
      if (hard) {
        flush();
        out.push({ type: 'br' });
      } else buf += ' ';
      i++;
      while (src[i] === ' ') i++;
      continue;
    }
    if (ch === '`') {
      let n = 1;
      while (src[i + n] === '`') n++;
      const close = codeClose(src, i, n);
      if (close >= 0) {
        flush();
        let code = src.slice(i + n, close).replace(/\n/g, ' ');
        if (code.length > 2 && code.startsWith(' ') && code.endsWith(' ') && code.trim()) code = code.slice(1, -1);
        out.push({ type: 'code', text: code });
        i = close + n;
      } else {
        buf += '`'.repeat(n);
        i += n;
      }
      continue;
    }
    if (ch === '[') {
      const link = readLink(src, i);
      if (link) {
        flush();
        const children = parseInline(link.text);
        const href = safeHref(link.href);
        if (href) out.push({ type: 'link', href, children });
        else for (const c of children) c.type === 'text' ? pushText(out, c.text) : out.push(c);
        i = link.end;
        continue;
      }
    }
    if (ch === '<') {
      const m = /^<((?:https?:\/\/|mailto:)[^\s<>]+)>/i.exec(src.slice(i, i + 2100));
      if (m) {
        flush();
        out.push({ type: 'link', href: m[1]!, children: [{ type: 'text', text: m[1]!.replace(/^mailto:/i, '') }] });
        i += m[0].length;
        continue;
      }
    }
    if ((ch === 'h' || ch === 'H') && (i === 0 || /[\s(["'>*_]/.test(src[i - 1]!))) {
      const m = /^https?:\/\/[^\s<>]+/i.exec(src.slice(i, i + 2100));
      if (m) {
        const url = trimUrl(m[0]);
        if (/^https?:\/\/[^/\s]+\.[^/\s]/i.test(url) || /^https?:\/\/(localhost|\d)/i.test(url)) {
          flush();
          out.push({ type: 'link', href: url, children: [{ type: 'text', text: url }] });
          i += url.length;
          continue;
        }
      }
    }
    if (ch === '*' || ch === '_') {
      let n = 1;
      while (src[i + n] === ch) n++;
      const em = readEmphasis(src, i, n);
      if (em) {
        flush();
        out.push(em.node);
        i = em.end;
      } else {
        buf += ch.repeat(n);
        i += n;
      }
      continue;
    }
    buf += ch;
    i++;
  }
  flush();
  return out;
}

// ---------------------------------------------------------------- tables

/** The cells of a table row: outer pipes dropped, \| kept as a pipe, a pipe inside `code` kept. */
function splitRow(line: string): string[] {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  const cells: string[] = [];
  let cell = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === '\\' && s[i + 1] === '|') {
      cell += '|';
      i++;
    } else if (c === '`') {
      let n = 1;
      while (s[i + n] === '`') n++;
      const close = codeClose(s, i, n);
      const end = close >= 0 ? close + n : i + n;
      cell += s.slice(i, end);
      i = end - 1;
    } else if (c === '|') {
      cells.push(cell);
      cell = '';
    } else cell += c;
  }
  if (cell.trim() || !line.trim().endsWith('|')) cells.push(cell);
  return cells.map((x) => x.trim());
}

function delimiter(line: string): MdAlign[] | null {
  if (!line.includes('-')) return null;
  const cells = splitRow(line);
  if (!cells.length || !cells.every((c) => /^:?-+:?$/.test(c))) return null;
  if (!line.includes('|') && cells.length < 2) return null;
  return cells.map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : null));
}

function tableStart(lines: readonly string[], i: number): MdAlign[] | null {
  const head = lines[i];
  const next = lines[i + 1];
  if (head === undefined || next === undefined || !head.includes('|')) return null;
  const align = delimiter(next);
  return align && splitRow(head).length === align.length ? align : null;
}

// ---------------------------------------------------------------- blocks

const indentOf = (line: string) => line.length - line.trimStart().length;
const blank = (line: string | undefined) => line === undefined || !line.trim();

function slugOf(text: string, seen: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/[\s-]+/g, '-')
      .slice(0, 80) || 'section';
  const n = (seen.get(base) ?? 0) + 1;
  seen.set(base, n);
  return n === 1 ? base : `${base}-${n}`;
}

/** Whether `line` starts a block that ends a paragraph. An ordered list breaks in only when it starts at 1, as in CommonMark. */
function interrupts(lines: readonly string[], i: number): boolean {
  const line = lines[i]!;
  if (FENCE.test(line) || HEADING.test(line) || RULE.test(line) || QUOTE.test(line) || tableStart(lines, i)) return true;
  const m = LIST.exec(line);
  if (!m || !m[4]?.trim() || indentOf(line) > 3) return false;
  return /^[-*+]$/.test(m[2]!) || /^1[.)]$/.test(m[2]!);
}

function parseList(lines: readonly string[], start: number, seen: Map<string, number>): { block: MdBlock; next: number } {
  const first = LIST.exec(lines[start]!)!;
  const ordered = /\d/.test(first[2]!);
  const items: MdListItem[] = [];
  let i = start;
  while (i < lines.length) {
    const m = LIST.exec(lines[i]!);
    if (!m || /\d/.test(m[2]!) !== ordered || RULE.test(lines[i]!)) break;
    const gap = m[3] ?? ' ';
    // Content starts after the marker and its spaces; five or more spaces mean the content is indented code, so count one.
    const contentCol = m[1]!.length + m[2]!.length + (gap.length > 4 ? 1 : Math.max(1, gap.length));
    const body: string[] = [m[4] ?? ''];
    i++;
    while (i < lines.length) {
      const line = lines[i]!;
      if (blank(line)) {
        let j = i;
        while (j < lines.length && blank(lines[j])) j++;
        if (j < lines.length && indentOf(lines[j]!) >= contentCol) {
          for (; i < j; i++) body.push('');
          continue;
        }
        break;
      }
      if (indentOf(line) >= contentCol) {
        body.push(line.slice(contentCol));
        i++;
        continue;
      }
      if (LIST.test(line) || interrupts(lines, i)) break;
      // A lazy continuation of the item's paragraph.
      body.push(line.trim());
      i++;
    }
    let checked: boolean | null = null;
    const task = /^\[([ xX])\](?:[ \t]+|$)/.exec(body[0]!);
    if (task) {
      checked = task[1] !== ' ';
      body[0] = body[0]!.slice(task[0].length);
    }
    items.push({ checked, children: parseBlocks(body, seen) });
    let j = i;
    while (j < lines.length && blank(lines[j])) j++;
    const sibling = j < lines.length ? LIST.exec(lines[j]!) : null;
    if (!sibling || /\d/.test(sibling[2]!) !== ordered || indentOf(lines[j]!) >= contentCol) break;
    i = j;
  }
  return { block: { type: 'list', ordered, start: ordered ? Number.parseInt(first[2]!, 10) : 1, items }, next: i };
}

function parseBlocks(lines: readonly string[], seen: Map<string, number>): MdBlock[] {
  const out: MdBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i]!;
    if (blank(line)) {
      i++;
      continue;
    }
    let m: RegExpExecArray | null;
    if ((m = FENCE.exec(line))) {
      const mark = m[1]!;
      const indent = Math.min(indentOf(line), 3);
      const close = new RegExp(`^ {0,3}${mark[0] === '`' ? '`' : '~'}{${mark.length},}[ \\t]*$`);
      const body: string[] = [];
      i++;
      while (i < lines.length && !close.test(lines[i]!)) {
        const l = lines[i]!;
        body.push(l.slice(Math.min(indent, indentOf(l))));
        i++;
      }
      i++;
      out.push({ type: 'code', lang: m[2] ?? '', text: body.join('\n') });
      continue;
    }
    if ((m = HEADING.exec(line))) {
      const children = parseInline((m[2] ?? '').trim());
      out.push({ type: 'heading', level: m[1]!.length as 1, id: slugOf(mdText(children), seen), children });
      i++;
      continue;
    }
    if (RULE.test(line)) {
      out.push({ type: 'rule' });
      i++;
      continue;
    }
    const align = tableStart(lines, i);
    if (align) {
      const cells = (row: string) => {
        const c = splitRow(row);
        return align.map((_, k) => parseInline(c[k] ?? ''));
      };
      const head = cells(line);
      const rows: MdInline[][][] = [];
      i += 2;
      while (i < lines.length && !blank(lines[i]) && lines[i]!.includes('|') && !(FENCE.test(lines[i]!) || HEADING.test(lines[i]!))) {
        rows.push(cells(lines[i]!));
        i++;
      }
      out.push({ type: 'table', align, head, rows });
      continue;
    }
    if (QUOTE.test(line)) {
      const inner: string[] = [];
      while (i < lines.length && !blank(lines[i])) {
        const q = QUOTE.exec(lines[i]!);
        if (q) inner.push(q[1]!);
        else if (interrupts(lines, i) || LIST.test(lines[i]!)) break;
        else inner.push(lines[i]!.trim());
        i++;
      }
      out.push({ type: 'quote', children: parseBlocks(inner, seen) });
      continue;
    }
    if (LIST.test(line)) {
      const { block, next } = parseList(lines, i, seen);
      out.push(block);
      i = next;
      continue;
    }
    const para = [line.trimStart()];
    i++;
    while (i < lines.length && !blank(lines[i]) && !interrupts(lines, i)) {
      para.push(lines[i]!.trimStart());
      i++;
    }
    out.push({ type: 'paragraph', children: parseInline(para.join('\n').trimEnd()) });
  }
  return out;
}

/** Markdown text to blocks. Tabs count as four spaces; heading ids are unique within the text. */
export function parseMarkdown(src: string): MdBlock[] {
  const lines = src.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  return parseBlocks(lines, new Map());
}
