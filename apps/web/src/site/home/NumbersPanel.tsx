import { formatViews, type Video } from '@kreators/shared';
import { useMemo, type ReactNode } from 'react';
import { Link } from 'react-router';
import { BarList, ChartCard, ChartSkeleton, Columns, LineChart, Ring } from '../../components/charts';
import { TextArrow } from '../../components/TextArrow';
import { Cta, Reveal, SectionHead } from '../../components/ui';
import { NUMBERS_PANEL, SOURCES } from '../../lib/content';
import { libraryStats, monthLabel, shareText, type LibraryStats } from './libraryStats';
import { railStop, usePhone } from './phone';

// #numbers (hero round, 2026-12-01): the chart cluster, right after Work. A tinted panel with a short heading, its link to /numbers, then five
// cards: views by category (a bar list), one research ring, top brands (short bars), a split by platform (columns) and the library's views over
// time (a line). Four of the five read live from /api/videos, the list Work has just shown, and show grey bars until it answers (so the
// prerendered page holds no figure but the research). Phones: the cards are a snap rail, one card and the edge of the next in view.

const P = NUMBERS_PANEL;

/** First, middle and last month under the line. */
function ticks(months: LibraryStats['months']): [string, string, string] {
  const n = months.length;
  const at = (i: number) => (months[i] ? monthLabel(months[i].month) : '');
  if (n < 2) return [at(0), '', ''];
  if (n === 2) return [at(0), '', at(1)];
  return [at(0), at(Math.floor((n - 1) / 2)), at(n - 1)];
}

function Cell({ i, className, children }: { i: number; className: string; children: ReactNode }) {
  return (
    <Reveal as="li" i={i} className={`numbers-cell ${className}`}>
      {children}
    </Reveal>
  );
}

export function NumbersPanel({ videos, loading, failed }: { videos: Video[]; loading: boolean; failed: boolean }) {
  const phone = usePhone();
  const stats = useMemo(() => (loading || failed ? null : libraryStats(videos)), [videos, loading, failed]);
  const labels = stats ? P[stats.measure] : P.views;
  const waiting = !stats && !failed;
  const empty = <p className="chart-empty">{P.failed}</p>;

  const line = stats?.months ?? [];
  const lineText = stats
    ? `${labels.lineAria}: ${line.map((m) => `${monthLabel(m.month)} ${stats.measure === 'views' ? formatViews(m.value) : shareText(m.value / 100)}`).join(', ')}.`
    : '';
  const corner = !stats || !line.length ? undefined : stats.measure === 'views' ? formatViews(stats.total) : `${P.videos.since} ${monthLabel(line[0]?.month ?? '')}`;

  return (
    <section id="numbers" className="numbers-section">
      <div className="section numbers-pad">
        <div className="wrap">
          <div className="numbers-panel">
            <SectionHead
              className="numbers-head"
              center={false}
              title={P.title}
              lead={P.lead}
              action={
                <Cta to="/numbers" kind="ghost" arrow className="numbers-more">
                  {P.action}
                </Cta>
              }
            />

            <ul className="numbers-grid" aria-label={P.listLabel} {...railStop(phone)}>
              {(waiting || failed || (stats && stats.categories.length > 0)) && (
                <Cell i={0} className="numbers-cell-bars">
                  <ChartCard as="h3" label={labels.categories} foot={P.from} busy={waiting}>
                    {stats ? <BarList rows={stats.categories} unit={labels.unit} /> : failed ? empty : <ChartSkeleton kind="bars" rows={7} />}
                  </ChartCard>
                </Cell>
              )}

              <Cell i={1} className="numbers-cell-ring">
                <ChartCard
                  as="h3"
                  label={P.ring.label}
                  foot={
                    <a className="chart-source" href={SOURCES.canva.url} target="_blank" rel="noreferrer">
                      {SOURCES.canva.short}
                    </a>
                  }
                >
                  <div className="numbers-ring">
                    <Ring value={SOURCES.canva.share} size={128} stroke={13} />
                    <p className="numbers-ring-caption">
                      <span className="sr-only">{SOURCES.canva.share}% </span>
                      {P.ring.caption}
                    </p>
                  </div>
                </ChartCard>
              </Cell>

              {(waiting || failed || (stats && stats.brands.length > 0)) && (
                <Cell i={2} className="numbers-cell-brands">
                  <ChartCard as="h3" label={labels.brands} foot={P.from} busy={waiting}>
                    {stats ? <BarList rows={stats.brands} unit={labels.unit} className="chart-bars-mini" /> : failed ? empty : <ChartSkeleton kind="bars" rows={4} />}
                  </ChartCard>
                </Cell>
              )}

              {(waiting || failed || stats?.split) && (
                <Cell i={3} className="numbers-cell-split">
                  <ChartCard as="h3" label={stats?.split?.by === 'length' ? labels.length : labels.platform} foot={P.from} busy={waiting}>
                    {stats?.split ? <Columns cols={stats.split.cols} unit={labels.unit} /> : failed ? empty : <ChartSkeleton kind="cols" />}
                  </ChartCard>
                </Cell>
              )}

              {(waiting || failed || line.length > 1) && (
                <Cell i={4} className="numbers-cell-line">
                  <ChartCard as="h3" label={labels.line} corner={corner} foot={P.from} busy={waiting}>
                    {stats ? <LineChart points={line.map((m) => m.value)} ticks={ticks(line)} label={lineText} fromZero /> : failed ? empty : <ChartSkeleton kind="line" />}
                  </ChartCard>
                </Cell>
              )}
            </ul>

            {/* Phones: the link to /numbers sits here, after the cards, instead of as a button under the heading (home.css). */}
            <p className="numbers-note">
              {stats && <span>{labels.note} </span>}
              <Link to="/numbers" className="how-link numbers-foot-link">
                {P.action}
                <TextArrow />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
