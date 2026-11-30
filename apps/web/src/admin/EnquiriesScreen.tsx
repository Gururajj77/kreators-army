// Owner: A4 Admin. The enquiries inbox (admin brief 5.6 with V2-SPEC 4.2, C16, C17), with the lead pipeline of growth round 2 (founder answer 24):
// stage tabs New · Contacted · Qualified · Trial · Won · Lost · Spam · Test · All (Archived too while old archived rows exist) as a TabBar that
// scrolls sideways on a phone, the kind filter All · Trial briefs · Questions as a Segment, search, Export CSV with the current filters, a one-line
// pipeline summary (open enquiries, Won and the deal values added up) and "Add enquiry" for WhatsApp, phone and email leads (AddEnquiryDialog).
// Two panes on desktop; on phones the list, then the detail on its own page (/admin/enquiries/:id). (form7) A second Segment, All · Complete ·
// Partial: partial leads are briefs the visitor stopped before sending, saved step by step, each with "Stopped at step N: <title>".
// (alerts) A small "Email alerts" disclosure under the summary: On / Paused / Not set up, and "Send test" (one fake OpnForm submission).
import {
  ALL_LEAD_STAGES,
  LEAD_SOURCE_LABELS,
  LEAD_STAGE_LABELS,
  LEAD_STAGES,
  type AdminAlertsTest,
  type AdminLead,
  type AdminLeadList,
  type LeadCompletion,
  type LeadKind,
  type LeadStage,
  type LeadStatus,
} from '@kreators/shared';
import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query';
import { ChevronDown, Download, FileText, MessageCircle, Plus, Search } from 'lucide-react';
import { useDeferredValue, useEffect, useState } from 'react';
import { Link, useMatch, useNavigate, useSearchParams } from 'react-router';
import { Segment, TabBar, TabPanel } from '../components/tabs';
import { Seo } from '../components/ui';
import { AddEnquiryDialog } from './AddEnquiryDialog';
import { adminApi, keys, retryOnce, AdminApiError } from './api';
import { EmptyState, StatusChip, When, type ChipTone } from './bits';
import { LeadDetail, stageTone, stopLabel } from './LeadDetail';
import { toast } from './Toasts';

type StageFilter = LeadStage | 'all';
type KindFilter = 'all' | LeadKind;
type DoneFilter = 'all' | LeadCompletion;

/** Old links (?status=contacted) still open the matching stage. */
const LEGACY_STATUS: Record<LeadStatus, StageFilter> = { new: 'new', contacted: 'contacted', archived: 'archived' };
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function EnquiriesScreen() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const match = useMatch('/admin/enquiries/:id');
  const openId = match?.params.id ?? null;
  const asked = params.get('stage') ?? LEGACY_STATUS[params.get('status') as LeadStatus] ?? 'new';
  const stage: StageFilter = asked === 'all' || ALL_LEAD_STAGES.includes(asked as LeadStage) ? (asked as StageFilter) : 'new';
  const [adding, setAdding] = useState(false);
  const kind = (params.get('kind') === 'trial' || params.get('kind') === 'question' ? params.get('kind') : 'all') as KindFilter;
  const done = (params.get('completion') === 'complete' || params.get('completion') === 'partial' ? params.get('completion') : 'all') as DoneFilter;
  const [q, setQ] = useState(params.get('q') ?? '');
  const query = useDeferredValue(q.trim().slice(0, 60));

  const setParam = (k: string, v: string | null) => {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  };

  const filters = { stage: stage === 'all' ? undefined : stage, kind: kind === 'all' ? undefined : kind, completion: done === 'all' ? undefined : done, q: query || undefined };
  const list = useInfiniteQuery({
    queryKey: keys.leads(filters),
    queryFn: ({ pageParam }) => adminApi.leads({ ...filters, cursor: pageParam ?? undefined, limit: 50 }),
    initialPageParam: null as string | null,
    getNextPageParam: (last: AdminLeadList) => last.nextCursor,
    retry: retryOnce,
  });
  const leads = list.data?.pages.flatMap((p) => p.leads) ?? [];
  const first = list.data?.pages[0];
  const stages = first?.stages;
  const partialStages = first?.partialStages;

  // Keep the shell's "Enquiries (n)" in step with what this screen sees.
  useEffect(() => {
    if (first) qc.setQueryData<AdminLeadList>(keys.leads({ counts: true }), { ...first, leads: [], nextCursor: null });
  }, [first, qc]);

  // The tabs: every pipeline stage, then All. Archived shows only while rows from before the pipeline are in it (or it is the open tab).
  const tabs: { id: StageFilter; label: string }[] = [
    ...LEAD_STAGES.map((s) => ({ id: s as StageFilter, label: LEAD_STAGE_LABELS[s] })),
    ...((stages?.archived ?? 0) + (partialStages?.archived ?? 0) > 0 || stage === 'archived' ? [{ id: 'archived' as StageFilter, label: LEAD_STAGE_LABELS.archived }] : []),
    { id: 'all', label: 'All' },
  ];
  const order = Math.max(
    0,
    tabs.findIndex((t) => t.id === stage),
  );
  const stageLabel = stage === 'all' ? 'All' : LEAD_STAGE_LABELS[stage];
  const open = stages ? stages.new + stages.contacted + stages.qualified + stages.trial : 0;

  const csv = adminApi.leadsCsvUrl({ stage, kind: kind === 'all' ? undefined : kind, completion: done === 'all' ? undefined : done });
  const search = params.toString() ? `?${params.toString()}` : '';

  let listBody;
  if (list.isPending) {
    listBody = (
      <ul className="adm-leads" aria-busy="true">
        {Array.from({ length: 5 }, (_, i) => (
          <li key={i} className="adm-lead-row adm-lead-skel">
            <span className="skeleton adm-skel-line" />
            <span className="skeleton adm-skel-line adm-skel-short" />
          </li>
        ))}
      </ul>
    );
  } else if (list.isError) {
    listBody = (
      <div className="adm-state" role="alert">
        <p className="adm-state-title">Enquiries didn't load.</p>
        {list.error instanceof AdminApiError && list.error.requestId && <p className="adm-state-meta">Request {list.error.requestId}</p>}
        <button type="button" className="btn btn-sm btn-ink" onClick={() => void list.refetch()}>
          Retry
        </button>
      </div>
    );
  } else if (!leads.length) {
    listBody =
      query || kind !== 'all' || done !== 'all' ? (
        <div className="adm-state">
          <p className="adm-state-title">No enquiries match.</p>
        </div>
      ) : stage === 'new' ? (
        <EmptyState who="bolu" size={96} title="No new enquiries. Briefs land here as soon as someone sends one." />
      ) : (
        <div className="adm-state">
          <p className="adm-state-title">{stage === 'all' ? 'No enquiries yet.' : `Nothing in ${stageLabel}.`}</p>
        </div>
      );
  } else {
    listBody = (
      <>
        <ul className="adm-leads" aria-label={`${stageLabel} enquiries`}>
          {leads.map((l) => (
            <LeadRow key={l.id} lead={l} current={l.id === openId} showStage={stage === 'all'} to={`/admin/enquiries/${encodeURIComponent(l.id)}${search}`} />
          ))}
        </ul>
        {list.hasNextPage && (
          <button type="button" className="btn btn-sm btn-ghost adm-more" onClick={() => void list.fetchNextPage()} disabled={list.isFetchingNextPage}>
            {list.isFetchingNextPage ? 'Loading…' : 'Show more'}
          </button>
        )}
      </>
    );
  }

  return (
    <section className="adm-screen adm-enq" data-open={openId ? '' : undefined} aria-labelledby="adm-enq-title">
      <Seo title="Enquiries · Library admin" description="Library admin" noindex />
      <div className="adm-head">
        <h1 id="adm-enq-title" className="adm-title">
          Enquiries
        </h1>
        <div className="adm-head-actions">
          <a className="btn btn-sm btn-ghost" href={csv} download data-csv>
            <Download className="size-4" aria-hidden /> Export CSV
          </a>
          <button type="button" className="btn btn-sm btn-ink" data-intent="positive" data-fill="" onClick={() => setAdding(true)} data-add-enquiry-open>
            <Plus className="size-4" aria-hidden /> Add enquiry
          </button>
        </div>
      </div>

      {stages && (
        <p className="adm-pipe-sum" data-pipeline-summary>
          <span>
            <b>{open}</b> open
          </span>
          <span aria-hidden>·</span>
          <span>
            <b>{stages.won}</b> won{first && first.wonTotalInr > 0 ? <> for <b>{inr(first.wonTotalInr)}</b></> : null}
          </span>
          <span aria-hidden>·</span>
          <span>
            <b>{stages.lost}</b> lost
          </span>
        </p>
      )}

      <AlertsPanel />

      <div className="adm-enq-tools">
        <TabBar
          idBase="adm-enq"
          label="Enquiry stage"
          className="adm-stage-tabs"
          value={stage}
          onChange={(v) => {
            const p = new URLSearchParams(params);
            p.delete('status');
            if (v === 'new') p.delete('stage');
            else p.set('stage', v);
            setParams(p, { replace: true });
          }}
          tabs={tabs.map((t) => ({
            id: t.id,
            label:
              t.id === 'new' || t.id === 'all' || !stages?.[t.id] ? (
                t.label
              ) : (
                <>
                  {t.label}
                  <span className="adm-tab-n">{stages[t.id]}</span>
                </>
              ),
            count: t.id === 'new' ? stages?.new : undefined,
          }))}
        />
        <Segment
          label="Kind"
          size="sm"
          className="adm-kind"
          value={kind}
          onChange={(v) => setParam('kind', v === 'all' ? null : v)}
          options={[
            { value: 'all', label: 'All' },
            { value: 'trial', label: 'Trial briefs' },
            { value: 'question', label: 'Questions' },
          ]}
        />
        <Segment
          label="Sent or partial"
          size="sm"
          className="adm-done"
          value={done}
          onChange={(v) => setParam('completion', v === 'all' ? null : v)}
          options={[
            { value: 'all', label: 'All' },
            { value: 'complete', label: 'Complete' },
            { value: 'partial', label: stage !== 'all' && partialStages?.[stage] ? `Partial (${partialStages[stage]})` : 'Partial' },
          ]}
        />
        <label className="adm-search adm-search-sm">
          <Search className="size-4" aria-hidden />
          <span className="sr-only">Search enquiries by name, email, brand or phone</span>
          <input type="search" placeholder="Search name, email, brand" value={q} maxLength={60} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <div className="adm-enq-panes">
        <TabPanel idBase="adm-enq" id={stage} order={order} className="adm-enq-list">
          {listBody}
        </TabPanel>
        <div className="adm-enq-detail">
          {openId ? (
            <LeadPane
              id={openId}
              fallback={leads.find((l) => l.id === openId)}
              back={`/admin/enquiries${search}`}
              onGone={() => navigate(`/admin/enquiries${search}`, { replace: true })}
            />
          ) : (
            <div className="adm-enq-pick">
              <p>{leads.length ? 'Choose an enquiry to read it.' : ''}</p>
            </div>
          )}
        </div>
      </div>

      {adding && (
        <AddEnquiryDialog
          onClose={() => setAdding(false)}
          onAdded={(lead) => {
            setAdding(false);
            toast('Enquiry added');
            qc.setQueryData(keys.lead(lead.id), lead);
            void qc.invalidateQueries({ queryKey: ['admin', 'leads'] });
            const p = new URLSearchParams(params);
            p.delete('status');
            if (lead.stage === 'new') p.delete('stage');
            else p.set('stage', lead.stage);
            const qs = p.toString();
            navigate(`/admin/enquiries/${encodeURIComponent(lead.id)}${qs ? `?${qs}` : ''}`);
          }}
        />
      )}
    </section>
  );
}

function LeadRow({ lead, current, to, showStage }: { lead: AdminLead; current: boolean; to: string; showStage: boolean }) {
  const pkg = lead.service || (lead.brief?.package ? '' : '');
  const partial = lead.completion === 'partial';
  const byHand = lead.source !== 'form';
  return (
    <li>
      <Link
        to={to}
        className="adm-lead-row"
        data-unread={lead.stage === 'new' && !partial ? '' : undefined}
        data-partial={partial ? '' : undefined}
        aria-current={current ? 'page' : undefined}
        preventScrollReset
      >
        <span className="adm-lead-kind" aria-hidden title={lead.kind === 'trial' ? 'Trial brief' : 'Question'}>
          {lead.kind === 'trial' ? <FileText className="size-4" /> : <MessageCircle className="size-4" />}
        </span>
        <span className="adm-lead-main">
          <span className="adm-lead-name">{lead.name || 'No name'}</span>
          <span className="adm-lead-sub">{lead.kind === 'trial' ? lead.brand || lead.email || lead.phone : lead.email || lead.phone}</span>
          {partial && (
            <span className="adm-chip adm-lead-stop" data-tone="amber">
              {stopLabel(lead)}
            </span>
          )}
        </span>
        <span className="adm-lead-side">
          <When value={partial ? (lead.updatedAt ?? lead.createdAt) : lead.createdAt} className="adm-lead-when" />
          {showStage && (
            <StatusChip tone={stageTone(lead.stage)} className="adm-lead-stage">
              {LEAD_STAGE_LABELS[lead.stage]}
            </StatusChip>
          )}
          {byHand ? (
            <span className="adm-chip adm-lead-pkg" data-tone="grey" data-source={lead.source}>
              {LEAD_SOURCE_LABELS[lead.source]}
            </span>
          ) : (
            pkg && <span className="adm-chip adm-lead-pkg" data-tone="grey">{pkg}</span>
          )}
        </span>
        <span className="sr-only">
          {lead.kind === 'trial' ? ', trial brief' : ', question'}
          {partial ? ', not sent' : ''}
          {byHand ? `, added by hand (${LEAD_SOURCE_LABELS[lead.source]})` : ''}
        </span>
      </Link>
    </li>
  );
}

function LeadPane({ id, fallback, back, onGone }: { id: string; fallback?: AdminLead; back: string; onGone: () => void }) {
  const q = useQuery({ queryKey: keys.lead(id), queryFn: () => adminApi.lead(id), initialData: fallback, staleTime: 10_000, retry: retryOnce });
  if (q.isPending) {
    return (
      <div className="adm-lead" aria-busy="true">
        <span className="skeleton adm-skel-line" />
        <span className="skeleton adm-skel-block" />
      </div>
    );
  }
  if (q.isError || !q.data) {
    return (
      <div className="adm-state" role="alert">
        <p className="adm-state-title">{q.error instanceof AdminApiError && q.error.status === 404 ? 'This enquiry is gone.' : "This enquiry didn't load."}</p>
        <Link to={back} className="btn btn-sm btn-ghost">
          Back to the list
        </Link>
      </div>
    );
  }
  return <LeadDetail key={q.data.id} lead={q.data} back={back} onGone={onGone} />;
}

/** The test's answer in plain words: the outcome first, then how the field names matched. */
function testLines(r: AdminAlertsTest): { ok: boolean; head: string; matched: string | null } {
  const total = r.matched + r.missing.length;
  return {
    ok: r.ok,
    head: r.ok ? 'Sent. Check your inbox and spam folder.' : (r.error ?? 'The test did not go through.'),
    matched: total > 0 ? `${r.matched} of ${total} fields matched` : null,
  };
}

/**
 * (alerts) Email alerts: each sent enquiry is relayed to a private OpnForm form that emails the founder (apps/api src/alerts.ts). Closed by
 * default, one line tall; on a phone it shows above the list and is hidden while an enquiry is open on its own page.
 */
function AlertsPanel() {
  const q = useQuery({ queryKey: keys.alerts, queryFn: adminApi.alerts, staleTime: 60_000, retry: retryOnce });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<AdminAlertsTest | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const s = q.data;
  const ready = !!s && s.formSet && s.tokenSet;
  const state: { label: string; tone: ChipTone } = !s
    ? { label: q.isError ? 'Unknown' : '…', tone: 'grey' }
    : s.on
      ? { label: 'On', tone: 'green' }
      : ready
        ? { label: 'Paused', tone: 'amber' }
        : { label: 'Not set up', tone: 'grey' };
  const missingSecrets = s ? [s.formSet ? '' : 'OPNFORM_FORM', s.tokenSet ? '' : 'OPNFORM_TOKEN'].filter(Boolean) : [];

  const send = async () => {
    setSending(true);
    setResult(null);
    setFailed(null);
    try {
      setResult(await adminApi.testAlerts());
    } catch (e) {
      setFailed(e instanceof AdminApiError ? e.message : 'The test did not run.');
    } finally {
      setSending(false);
    }
  };
  const lines = result ? testLines(result) : null;

  return (
    <details className="adm-alerts" data-alerts>
      <summary>
        <span className="adm-alerts-title">Email alerts</span>
        <StatusChip tone={state.tone}>{state.label}</StatusChip>
        <ChevronDown className="size-4 adm-alerts-chev" aria-hidden />
      </summary>
      <div className="adm-alerts-body">
        <p className="adm-help">
          {!s
            ? q.isError
              ? "Couldn't check the alerts."
              : 'Checking…'
            : s.on
              ? 'Each sent enquiry is also emailed to you through OpnForm.'
              : ready
                ? 'OPNFORM_ALERTS is off: enquiries still arrive here, but no email is sent. Send test still works.'
                : `Set up in the 'Email alerts setup' report.${missingSecrets.length === 1 ? ` Missing: ${missingSecrets[0]}.` : ''}`}
        </p>
        <div className="adm-alerts-actions">
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => void send()} disabled={!ready || sending} data-alerts-test>
            {sending ? 'Sending…' : 'Send test'}
          </button>
          {!ready && s && (
            <Link to="/admin/reports/email-alerts-setup-2026-11-30" className="adm-link-btn adm-alerts-how">
              Open the setup report
            </Link>
          )}
        </div>
        <div className="adm-alerts-result" aria-live="polite" data-alerts-result>
          {failed && <p className="adm-error">{failed}</p>}
          {lines && (
            <>
              <p className={lines.ok ? 'adm-alerts-ok' : 'adm-error'}>{lines.head}</p>
              {lines.matched && <p className="adm-help">{lines.matched}</p>}
              {result && result.missing.length > 0 && (
                <>
                  <p className="adm-help">Not on the OpnForm form (add them with these exact names):</p>
                  <ul className="adm-alerts-names">
                    {result.missing.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </>
              )}
              {result && result.required?.length > 0 && (
                <>
                  <p className="adm-help" data-alerts-required>
                    Set to Required on the OpnForm form. Turn Required off for each (until then, an enquiry that leaves one empty is sent with
                    &quot;-&quot; in it):
                  </p>
                  <ul className="adm-alerts-names">
                    {result.required.map((n, i) => (
                      <li key={`${i}-${n}`}>{n}</li>
                    ))}
                  </ul>
                </>
              )}
              {result && result.extra.length > 0 && (
                <p className="adm-help">On the form but not in our list: {result.extra.map((n) => `"${n}"`).join(', ')}</p>
              )}
            </>
          )}
        </div>
      </div>
    </details>
  );
}
