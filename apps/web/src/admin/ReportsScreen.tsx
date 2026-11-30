// Owner: B3 (growth round 2). Reports kept for the founder's reference: audits, deploy notes and each round's change report. The text comes from
// GET /api/admin/reports (bundled into the Worker, behind the admin guard), never from the public bundle. /admin/reports lists them, newest first;
// /admin/reports/:slug shows one as formatted text (Markdown.tsx renders it as React elements, never as HTML), with a contents list of its sections.
import type { AdminReportMeta } from '@kreators/shared';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, FileText } from 'lucide-react';
import { useMemo, useState, type MouseEvent } from 'react';
import { Link, useMatch } from 'react-router';
import { Seo } from '../components/ui';
import { AdminApiError, adminApi, keys, retryOnce } from './api';
import { EmptyState } from './bits';
import { Markdown, readReport } from './Markdown';

/** A contents link scrolls to its section and moves the focus there, without a router navigation. */
function jumpTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const still = document.documentElement.hasAttribute('data-still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.setAttribute('tabindex', '-1');
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
}

const dateLabel = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
};

export function ReportsScreen() {
  const match = useMatch('/admin/reports/:slug');
  const slug = match?.params.slug;
  return slug ? <ReportView key={slug} slug={slug} /> : <ReportList />;
}

function LoadError({ error, what, onRetry }: { error: unknown; what: string; onRetry: () => void }) {
  const gone = error instanceof AdminApiError && error.status === 404;
  return (
    <div className="adm-state" role="alert">
      <p className="adm-state-title">{gone ? 'This report is not here any more.' : `${what} didn't load.`}</p>
      {error instanceof AdminApiError && error.requestId && <p className="adm-state-meta">Request {error.requestId}</p>}
      {gone ? (
        <Link to="/admin/reports" className="btn btn-sm btn-ghost">
          All reports
        </Link>
      ) : (
        <button type="button" className="btn btn-sm btn-ink" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

function ReportList() {
  const list = useQuery({ queryKey: keys.reports, queryFn: adminApi.reports, staleTime: 5 * 60_000, retry: retryOnce });
  let body;
  if (list.isPending) {
    body = (
      <ul className="adm-reports" aria-busy="true">
        {Array.from({ length: 2 }, (_, i) => (
          <li key={i} className="adm-report-card adm-report-skel">
            <span className="skeleton adm-skel-line" />
            <span className="skeleton adm-skel-line adm-skel-short" />
          </li>
        ))}
      </ul>
    );
  } else if (list.isError) {
    body = <LoadError error={list.error} what="Reports" onRetry={() => void list.refetch()} />;
  } else if (!list.data.length) {
    body = <EmptyState who="bolu" size={96} title="No reports yet." />;
  } else {
    body = (
      <ul className="adm-reports" aria-label="Reports, newest first">
        {list.data.map((r) => (
          <ReportCard key={r.slug} report={r} />
        ))}
      </ul>
    );
  }
  return (
    <section className="adm-screen adm-reports-screen" aria-labelledby="adm-reports-title">
      <Seo title="Reports · Library admin" description="Library admin" noindex />
      <div className="adm-head">
        <h1 id="adm-reports-title" className="adm-title">
          Reports
        </h1>
      </div>
      <p className="adm-intro">Audits, deploy notes and the change report of each round, kept here for reference. Only you can see them.</p>
      {body}
    </section>
  );
}

function ReportCard({ report }: { report: AdminReportMeta }) {
  return (
    <li>
      <Link to={`/admin/reports/${encodeURIComponent(report.slug)}`} className="adm-report-card">
        <span className="adm-report-icon" aria-hidden>
          <FileText className="size-4" />
        </span>
        <span className="adm-report-main">
          <span className="adm-report-title">{report.title}</span>
          <span className="adm-report-summary">{report.summary}</span>
        </span>
        <time className="adm-report-date" dateTime={report.date}>
          {dateLabel(report.date)}
        </time>
      </Link>
    </li>
  );
}

function ReportView({ slug }: { slug: string }) {
  const q = useQuery({ queryKey: keys.report(slug), queryFn: () => adminApi.report(slug), staleTime: 5 * 60_000, retry: retryOnce });
  const parsed = useMemo(() => (q.data ? readReport(q.data.markdown) : null), [q.data]);
  // The contents list starts open where there is room beside the text, folded on a phone.
  const [wide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1100px)').matches);

  const back = (
    <Link to="/admin/reports" className="adm-report-back">
      <ArrowLeft className="size-4" aria-hidden /> All reports
    </Link>
  );

  if (q.isPending) {
    return (
      <section className="adm-screen adm-report" aria-busy="true">
        {back}
        <span className="skeleton adm-skel-line" />
        <span className="skeleton adm-skel-block" />
      </section>
    );
  }
  if (q.isError || !q.data || !parsed) {
    return (
      <section className="adm-screen adm-report">
        {back}
        <LoadError error={q.error} what="This report" onRetry={() => void q.refetch()} />
      </section>
    );
  }
  const r = q.data;
  const minutes = Math.max(1, Math.round(parsed.words / 220));
  return (
    <section className="adm-screen adm-report" aria-labelledby="adm-report-title">
      <Seo title={`${r.title} · Reports · Library admin`} description="Library admin" noindex />
      {back}
      <header className="adm-report-head">
        <h1 id="adm-report-title" className="adm-title adm-report-h1">
          {r.title}
        </h1>
        <p className="adm-report-meta">
          <time dateTime={r.date}>{dateLabel(r.date)}</time>
          <span aria-hidden> · </span>
          <span>{minutes} min read</span>
        </p>
        <p className="adm-intro">{r.summary}</p>
      </header>
      <div className="adm-report-layout" data-has-contents={parsed.contents.length > 1 ? '' : undefined}>
        {parsed.contents.length > 1 && (
          <nav className="adm-report-contents" aria-label="Sections of this report">
            <details open={wide}>
              <summary>Contents ({parsed.contents.length})</summary>
              <ol>
                {parsed.contents.map((c) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} onClick={(e) => jumpTo(e, c.id)}>
                      {c.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          </nav>
        )}
        <article className="adm-report-body" aria-labelledby="adm-report-title">
          <Markdown blocks={parsed.blocks} />
        </article>
      </div>
    </section>
  );
}
