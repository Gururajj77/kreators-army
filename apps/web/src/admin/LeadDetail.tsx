// Owner: A4 Admin. One enquiry (admin brief 5.6): the header (name, email with a copy button, phone, brand, website as text unless it is an http(s) link,
// "Agency"), then the brief in its own order with the shared labels, "Not shared yet." for what was skipped, and for a question only the question.
// Reply by email, WhatsApp when the phone has 10 or more digits, status moves, a note that saves on blur and after 1 s idle, and permanent delete.
// Every value is rendered as text; links only for http(s), always with rel="noopener noreferrer".
// (form7) A partial lead (saved as the visitor went, never sent) says where they stopped and shows its answers step by step, each with when it was saved.
// (lead pipeline, growth round 2) The stage is a select (New · Contacted · Qualified · Trial · Won · Lost · Spam · Test) that saves on change, with
// "Mark as contacted" kept as the one-press move from New; Won shows a deal value (whole rupees, saves on Enter or leaving the field); the header
// says when it was first contacted and, for a hand-added enquiry, how it came in.
// (enq, 2026-12-01) Archive from any stage (with Undo), Unarchive back to Contacted or New (unarchiveStageFor), Archived as the select's last
// option, and Delete for good from any stage behind a confirm. The stage select draws its own chevron (.adm-select-wrap, pipeline.css).
import {
  ALL_LEAD_STAGES,
  BRIEF_STEP_TITLES,
  briefLabel,
  isHttpUrl,
  LEAD_SOURCE_LABELS,
  LEAD_STAGE_LABELS,
  MAX_WON_INR,
  unarchiveStageFor,
  type AdminLead,
  type AdminLeadList,
  type LeadStage,
} from '@kreators/shared';
import { useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { Archive, ArchiveRestore, ArrowLeft, Mail, Phone, Trash2, UserCheck } from 'lucide-react';
import { Fragment, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { CopyButton } from '../components/ui';
import { rupees } from './AddEnquiryDialog';
import { AdminApiError, adminApi, keys } from './api';
import { ConfirmDialog, StatusChip, exactTime, relativeTime, type ChipTone } from './bits';
import { toast } from './Toasts';

/** The chip colour of a stage: New green as before, the working stages blue, Won ink, Spam amber, the rest grey. */
export function stageTone(stage: LeadStage): ChipTone {
  if (stage === 'new') return 'green';
  if (stage === 'contacted' || stage === 'qualified' || stage === 'trial') return 'blue';
  if (stage === 'won') return 'ink';
  if (stage === 'spam') return 'amber';
  return 'grey';
}

const NOT_SHARED = 'Not shared yet.';

/** (enq) The delete confirm's words, shared with the list's bulk delete. */
export const DELETE_FOREVER_BODY =
  "This can't be undone. A copy already emailed to you through OpnForm, and kept in OpnForm's submissions, is not deleted by this.";

function Item({ label, children, empty }: { label: string; children?: ReactNode; empty?: boolean }) {
  return (
    <div className="adm-brief-item" data-empty={empty ? '' : undefined}>
      <dt>{label}</dt>
      <dd>{empty ? <span className="adm-muted">{NOT_SHARED}</span> : children}</dd>
    </div>
  );
}

function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function SafeLink({ url }: { url: string }) {
  if (!isHttpUrl(url)) return <span className="adm-break">{url}</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="adm-ref">
      <b>{hostOf(url)}</b> <span className="adm-break">{url}</span>
    </a>
  );
}

/** (form7) "Stopped at step 3: Brand integration" for a partial trial brief; a question has no steps. */
export function stopLabel(lead: Pick<AdminLead, 'kind' | 'stepReached'>): string {
  if (lead.kind === 'question') return 'Stopped before sending';
  const n = (lead.stepReached ?? 1) as keyof typeof BRIEF_STEP_TITLES;
  return `Stopped at step ${n}: ${BRIEF_STEP_TITLES[n] ?? ''}`;
}

const BRIEF_STEPS = [1, 2, 3, 4, 5] as const;

/** wa.me wants digits only; a 10-digit number is Indian, so 91 goes first. Null under 10 digits. */
export function whatsappOf(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`;
}

export function LeadDetail({ lead: initial, back, onGone }: { lead: AdminLead; back: string; onGone: () => void }) {
  const qc = useQueryClient();
  const [lead, setLead] = useState(initial);
  const [note, setNote] = useState(initial.note);
  const [noteState, setNoteState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [moving, setMoving] = useState<LeadStage | null>(null);
  const [won, setWon] = useState(initial.wonInr === null ? '' : initial.wonInr.toLocaleString('en-IN'));
  const [wonState, setWonState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [wonError, setWonError] = useState('');
  const stageId = useId();
  const wonId = useId();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const saved = useRef(initial.note);
  const timer = useRef(0);
  const noteId = useId();
  const headId = useId();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // (enq) A move made elsewhere (the list's bulk Archive or Unarchive) reaches this enquiry's query: take its stage, keep the note being typed.
  useEffect(() => {
    setLead((cur) =>
      cur.id === initial.id && (cur.stage !== initial.stage || cur.statusAt !== initial.statusAt)
        ? { ...cur, stage: initial.stage, status: initial.status, statusAt: initial.statusAt, contactedAt: initial.contactedAt }
        : cur,
    );
  }, [initial.id, initial.stage, initial.status, initial.statusAt, initial.contactedAt]);

  const sync = (l: AdminLead) => {
    setLead(l);
    qc.setQueryData(keys.lead(l.id), l);
    qc.setQueriesData<InfiniteData<AdminLeadList>>({ queryKey: ['admin', 'leads'] }, (old) =>
      old && 'pages' in old ? { ...old, pages: old.pages.map((p) => ({ ...p, leads: p.leads.map((x) => (x.id === l.id ? l : x)) })) } : old,
    );
  };

  const saveNote = async (text: string) => {
    window.clearTimeout(timer.current);
    if (text === saved.current) return;
    setNoteState('saving');
    try {
      const l = await adminApi.updateLead(lead.id, { note: text });
      saved.current = l.note;
      sync({ ...l });
      setNoteState('saved');
    } catch (e) {
      setNoteState('error');
      if (e instanceof AdminApiError && e.code !== 'server') toast(e.message, { tone: 'error' });
    }
  };

  /** Moves the stage. `how` picks the toast: Unarchive says where it went; Archive offers Undo (back to the stage it left). */
  const move = async (stage: LeadStage, how: 'move' | 'unarchive' | 'undo' = 'move') => {
    if (stage === lead.stage) return;
    const from = lead.stage;
    setMoving(stage);
    try {
      const l = await adminApi.updateLead(lead.id, { stage });
      sync(l);
      await qc.invalidateQueries({ queryKey: ['admin', 'leads'] });
      if (how === 'unarchive') toast(`Moved back to ${LEAD_STAGE_LABELS[stage]}. Change the stage if needed.`);
      else if (how === 'undo') toast(`Moved back to ${LEAD_STAGE_LABELS[stage]}`);
      else if (stage === 'archived') toast('Archived', { action: { label: 'Undo', run: () => void undoArchive(from) } });
      else toast(stage === 'contacted' ? 'Marked as contacted' : `Moved to ${LEAD_STAGE_LABELS[stage]}`);
    } catch (e) {
      if (e instanceof AdminApiError && e.code !== 'server') toast(e.message, { tone: 'error' });
    } finally {
      setMoving(null);
    }
  };

  /** Undo of Archive: back to the stage it left. Works even after the detail has closed (it talks to the API and the caches only). */
  const undoArchive = async (stage: LeadStage) => {
    try {
      const l = await adminApi.updateLead(lead.id, { stage });
      sync(l);
      await qc.invalidateQueries({ queryKey: ['admin', 'leads'] });
      toast(`Moved back to ${LEAD_STAGE_LABELS[stage]}`);
    } catch (e) {
      if (e instanceof AdminApiError && e.code !== 'server') toast(e.message, { tone: 'error' });
    }
  };

  /** The deal value, saved on Enter or when the field is left; empty clears it. */
  const saveWon = async () => {
    const value = rupees(won);
    if (value !== null && (Number.isNaN(value) || value > MAX_WON_INR)) {
      setWonState('error');
      setWonError('Whole rupees, up to 10,00,00,000.');
      return;
    }
    if (value === lead.wonInr) return;
    setWonState('saving');
    setWonError('');
    try {
      const l = await adminApi.updateLead(lead.id, { wonInr: value });
      sync(l);
      setWon(l.wonInr === null ? '' : l.wonInr.toLocaleString('en-IN'));
      setWonState('saved');
      void qc.invalidateQueries({ queryKey: ['admin', 'leads'] });
    } catch (e) {
      setWonState('error');
      setWonError(e instanceof AdminApiError && e.code !== 'server' ? e.message : "Couldn't save the value. Try again.");
    }
  };

  const remove = async () => {
    setDeleting(true);
    let gone = false;
    try {
      await adminApi.deleteLead(lead.id);
      toast('Enquiry deleted for good');
      gone = true;
    } catch (e) {
      // A 404: it was already deleted (in another tab, or by the list's bulk Delete). The same ending as a delete.
      if (e instanceof AdminApiError && e.status === 404) {
        toast('Already deleted');
        gone = true;
      } else if (e instanceof AdminApiError && e.code !== 'server') toast(e.message, { tone: 'error' });
    } finally {
      setDeleting(false);
    }
    if (!gone) return;
    setConfirmDelete(false);
    // Leave first: a detail still mounted would ask for the enquiry again and meet a 404.
    onGone();
    window.setTimeout(() => {
      qc.removeQueries({ queryKey: keys.lead(lead.id) });
      void qc.invalidateQueries({ queryKey: ['admin', 'leads'] });
    }, 0);
  };

  const b = lead.brief;
  const archived = lead.stage === 'archived';
  const trial = lead.kind === 'trial';
  const partial = lead.completion === 'partial';
  const reached = lead.stepReached ?? 1;
  const subject = trial ? 'Your Kreators.Army trial brief' : 'Your question to Kreators.Army';
  const mailto = `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent(subject)}`;
  const wa = lead.phone ? whatsappOf(lead.phone) : null;

  const pkg = b?.package ? briefLabel('package', b.package) : '';
  const pkgText = [lead.service || pkg, b?.brands && b.brands > 1 ? `for ${b.brands} brands` : ''].filter(Boolean).join(' ');
  const objective = b?.objective ? `${briefLabel('objective', b.objective)}${b.objective === 'other' && b.objectiveOther ? `: ${b.objectiveOther}` : ''}` : '';
  const integration = b?.integration ? `${briefLabel('integration', b.integration)}${b.integration === 'other' && b.integrationOther ? `: ${b.integrationOther}` : ''}` : '';

  // The brief's answers grouped by the form step that asks them: one flat list for a sent brief, step by step for a partial one.
  const byStep: Record<(typeof BRIEF_STEPS)[number], ReactNode> = {
    1: (
      <Item key="pkg" label="Package interest" empty={!pkgText}>
        {pkgText}
      </Item>
    ),
    2: (
      <Item key="objective" label="Objective" empty={!objective}>
        {objective}
      </Item>
    ),
    3: (
      <Item key="integration" label="Brand integration" empty={!integration}>
        {integration}
      </Item>
    ),
    4: (
      <Fragment key="musts">
        <Item label="Must-haves" empty={!b?.mustHaves.length}>
          <ul className="adm-musts">
            {b?.mustHaves.map((m) => (
              <li key={m} className="adm-chip" data-tone="grey">
                {briefLabel('mustHave', m)}
                {m === 'other' && b.mustHavesOther ? `: ${b.mustHavesOther}` : ''}
              </li>
            ))}
          </ul>
        </Item>
        <Item label="After watching, what should people think, feel or do?" empty={!b?.viewerResponse}>
          <p className="adm-pre">{b?.viewerResponse}</p>
        </Item>
      </Fragment>
    ),
    5: (
      <Fragment key="refs">
        <Item label="References" empty={!b?.referenceLinks.length}>
          <ul className="adm-refs">
            {b?.referenceLinks.map((u) => (
              <li key={u}>
                <SafeLink url={u} />
              </li>
            ))}
          </ul>
        </Item>
        <Item label="Brand guide" empty={!b?.brandGuideUrl}>
          {b?.brandGuideUrl && <SafeLink url={b.brandGuideUrl} />}
        </Item>
        <Item label="Anything else" empty={!lead.message}>
          <p className="adm-pre">{lead.message}</p>
        </Item>
      </Fragment>
    ),
  };

  return (
    <article className="adm-lead" aria-labelledby={headId}>
      <Link to={back} className="adm-back">
        <ArrowLeft className="size-4" aria-hidden /> All enquiries
      </Link>
      <header className="adm-lead-head">
        {/* (founder 2026-12-01) Archive and Delete sit at the top right, beside the name, so the actions row never wraps around them. */}
        <div className="adm-lead-top">
          <div className="adm-lead-titles">
            <h2 id={headId} className="adm-lead-title">
              {lead.name || 'No name'}
            </h2>
            <p className="adm-lead-meta">
              <StatusChip tone={trial ? 'blue' : 'grey'}>{trial ? 'Trial brief' : 'Question'}</StatusChip>
              <StatusChip tone={stageTone(lead.stage)}>{LEAD_STAGE_LABELS[lead.stage]}</StatusChip>
              {lead.source !== 'form' && <StatusChip tone="grey">Added by hand · {LEAD_SOURCE_LABELS[lead.source]}</StatusChip>}
              {partial ? (
                <>
                  <StatusChip tone="amber">{stopLabel(lead)}</StatusChip>
                  <span title={exactTime(lead.updatedAt ?? lead.createdAt)}>Not sent · last saved {relativeTime(lead.updatedAt ?? lead.createdAt)}</span>
                </>
              ) : (
                <span title={exactTime(lead.createdAt)}>Received {relativeTime(lead.createdAt)}</span>
              )}
              {lead.contactedAt && (
                <span title={exactTime(lead.contactedAt)} data-contacted-at>
                  · First contacted {relativeTime(lead.contactedAt)}
                </span>
              )}
            </p>
          </div>
          <span className="adm-lead-keep">
            {archived ? (
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => void move(unarchiveStageFor(lead), 'unarchive')} disabled={!!moving} data-lead-unarchive>
                <ArchiveRestore className="size-4" aria-hidden /> Unarchive
              </button>
            ) : (
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => void move('archived')} disabled={!!moving} data-lead-archive>
                <Archive className="size-4" aria-hidden /> Archive
              </button>
            )}
            <button type="button" className="btn btn-sm btn-ghost" data-intent="danger" onClick={() => setConfirmDelete(true)} data-lead-delete>
              <Trash2 className="size-4" aria-hidden /> Delete
            </button>
          </span>
        </div>
        <dl className="adm-lead-contact">
          <div>
            <dt>Email</dt>
            <dd className="adm-lead-email">
              {lead.email ? (
                <>
                  <span className="adm-break">{lead.email}</span>
                  <CopyButton text={lead.email} className="adm-copy" />
                </>
              ) : (
                <span className="adm-muted">{NOT_SHARED}</span>
              )}
            </dd>
          </div>
          {lead.phone && (
            <div>
              <dt>Phone</dt>
              <dd>{lead.phone}</dd>
            </div>
          )}
          {(trial || lead.brand) && (
            <div>
              <dt>Brand</dt>
              <dd>
                {lead.brand || <span className="adm-muted">{NOT_SHARED}</span>} {b?.isAgency && <StatusChip tone="ink">Agency</StatusChip>}
              </dd>
            </div>
          )}
          {trial && (
            <div>
              <dt>Website</dt>
              <dd>{b?.website ? isHttpUrl(b.website, 300) ? <SafeLink url={b.website} /> : <span className="adm-break">{b.website}</span> : <span className="adm-muted">{NOT_SHARED}</span>}</dd>
            </div>
          )}
        </dl>
      </header>

      <div className="adm-lead-actions">
        {lead.email && (
          <a className="btn btn-sm btn-ink" href={mailto}>
            <Mail className="size-4" aria-hidden /> Reply by email
          </a>
        )}
        {wa && (
          <a className="btn btn-sm btn-ghost" href={wa} target="_blank" rel="noopener noreferrer">
            <Phone className="size-4" aria-hidden /> WhatsApp
          </a>
        )}
        <span className="adm-grow" />
        {lead.stage === 'new' && (
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => void move('contacted')} disabled={!!moving}>
            <UserCheck className="size-4" aria-hidden /> Mark as contacted
          </button>
        )}
        <span className="adm-stage-ctl">
          <label className="adm-stage-label" htmlFor={stageId}>
            Stage
          </label>
          <span className="adm-select-wrap">
            <select
              id={stageId}
              className="field adm-select adm-stage-select"
              value={lead.stage}
              onChange={(e) => void move(e.target.value as LeadStage)}
              disabled={!!moving}
              aria-busy={moving ? true : undefined}
              data-stage-select
            >
              {ALL_LEAD_STAGES.map((s) => (
                <option key={s} value={s}>
                  {LEAD_STAGE_LABELS[s]}
                </option>
              ))}
            </select>
          </span>
        </span>
      </div>

      {lead.stage === 'won' && (
        <div className="adm-won" data-won>
          <label className="adm-label" htmlFor={wonId}>
            Deal value, ₹ <span className="adm-optional">(ex-GST, whole rupees)</span>
          </label>
          <input
            id={wonId}
            className="field adm-won-field"
            inputMode="numeric"
            placeholder="85,000"
            maxLength={14}
            value={won}
            onChange={(e) => {
              setWon(e.target.value);
              setWonState('idle');
              setWonError('');
            }}
            onBlur={() => void saveWon()}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                void saveWon();
              }
            }}
            aria-invalid={wonState === 'error' || undefined}
            aria-describedby={`${wonId}-state`}
          />
          <p id={`${wonId}-state`} className={wonState === 'error' ? 'adm-error' : 'adm-help'} aria-live="polite" data-won-state={wonState}>
            {wonState === 'saving' ? 'Saving…' : wonState === 'saved' ? 'Saved' : wonState === 'error' ? wonError : 'Saves when you press Enter or leave the field.'}
          </p>
        </div>
      )}

      {trial && partial ? (
        <div className="adm-steps">
          {BRIEF_STEPS.map((n) => {
            const saved = lead.steps[String(n)];
            return (
              <section key={n} className="adm-step" aria-labelledby={`${headId}-s${n}`}>
                <h3 id={`${headId}-s${n}`} className="adm-step-title">
                  Step {n}: {BRIEF_STEP_TITLES[n]}
                  <span className="adm-step-when" title={saved ? exactTime(saved) : undefined}>
                    {saved ? `Saved ${relativeTime(saved)}` : n <= reached ? 'Opened, nothing saved' : 'Not reached'}
                  </span>
                </h3>
                <dl className="adm-brief">{byStep[n]}</dl>
              </section>
            );
          })}
        </div>
      ) : trial ? (
        <dl className="adm-brief">
          {BRIEF_STEPS.map((n) => byStep[n])}
        </dl>
      ) : (
        <dl className="adm-brief">
          <Item label="Question" empty={!lead.message}>
            <p className="adm-pre">{lead.message}</p>
          </Item>
        </dl>
      )}

      <div className="adm-note">
        <label className="adm-label" htmlFor={noteId}>
          Note <span className="adm-optional">(only you see this)</span>
        </label>
        <textarea
          id={noteId}
          className="field adm-note-field"
          rows={3}
          maxLength={2000}
          value={note}
          onChange={(e) => {
            const v = e.target.value;
            setNote(v);
            setNoteState('idle');
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => void saveNote(v), 1000);
          }}
          onBlur={() => void saveNote(note)}
          aria-describedby={`${noteId}-state`}
        />
        <p id={`${noteId}-state`} className="adm-help" aria-live="polite" data-note-state={noteState}>
          {noteState === 'saving' ? 'Saving…' : noteState === 'saved' ? 'Saved' : noteState === 'error' ? "Couldn't save the note. It saves again when you type." : ''}
        </p>
      </div>

      {confirmDelete && (
        <ConfirmDialog
          title="Delete this enquiry for good?"
          body={DELETE_FOREVER_BODY}
          confirmLabel="Delete permanently"
          danger
          icon={<Trash2 className="size-4" aria-hidden />}
          busy={deleting}
          onConfirm={() => void remove()}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
    </article>
  );
}
