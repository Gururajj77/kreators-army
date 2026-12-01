import type { CSSProperties, ReactNode } from 'react';

// (hero round, 2026-12-01) Small hand-built charts for Home's hero cards and numbers panel: a bar list, a ring, columns and a line, plus their
// loading skeletons. SVG and CSS only (no chart library). Styles: home.css "Charts". Each chart's numbers are text in the DOM (the bar list and
// the columns) or in an aria-label (the ring's arc and the line), so a screen reader gets the same figures the eye does. The bars, arcs and line
// draw in when their card is first seen (the card is a Reveal: data-in), never under data-still or reduced motion (theme.js sets data-still).

export interface ChartDatum {
  /** What the row or column is: a category, a brand, a platform. */
  label: string;
  /** The measure, for the bar's length or height. */
  value: number;
  /** The value as the card prints it: "12.1M", "62%". */
  display: string;
}

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** A bar's length as a share of the scale, never under 2% (a bar of 0.3% still shows as a sliver) and never over 100%. */
const pct = (value: number, max: number) => (max > 0 ? Math.min(100, Math.max(2, Math.round((value / max) * 1000) / 10)) : 0);

/**
 * The scale for a set of bars. When the leader is more than three times the runner-up (one viral video in a small library), one linear scale would
 * leave every other bar a sliver: then the others share a scale set by the runner-up, and the leader's bar runs off its end with a break mark
 * (data-off), as /numbers does. Its value is printed beside it either way.
 */
function scaleOf(values: number[]): { max: number; off: number } {
  const [a = 0, b = 0] = [...values].sort((x, y) => y - x);
  return b > 0 && a > b * 3 ? { max: b * 1.3, off: values.indexOf(a) } : { max: a, off: -1 };
}

/** The card: a small monospace label (with an optional corner figure), the chart, and a foot line. `as` sets the label's element (h3 in a section). */
export function ChartCard({
  label,
  as: Label = 'p',
  corner,
  foot,
  children,
  className,
  busy,
}: {
  label: ReactNode;
  as?: 'p' | 'h3';
  corner?: ReactNode;
  foot?: ReactNode;
  children: ReactNode;
  className?: string;
  busy?: boolean;
}) {
  return (
    <div className={`chart-card${className ? ` ${className}` : ''}`} aria-busy={busy || undefined}>
      <div className="chart-head">
        <Label className="chart-label">{label}</Label>
        {corner && <span className="chart-corner">{corner}</span>}
      </div>
      <div className="chart-body">{children}</div>
      {foot && <div className="chart-foot">{foot}</div>}
    </div>
  );
}

/**
 * Label, bar and value per row. `stack` puts the label and value on one line with the bar under them (narrow cards); otherwise the three share a
 * row, the value right-aligned. `unit` is read after each value by screen readers ("views", "of our videos").
 */
export function BarList({ rows, unit, stack = false, className }: { rows: ChartDatum[]; unit?: string; stack?: boolean; className?: string }) {
  const { max, off } = scaleOf(rows.map((r) => r.value));
  return (
    <ul className={`chart-bars${className ? ` ${className}` : ''}`} data-stack={stack ? '' : undefined}>
      {rows.map((r, i) => (
        <li key={r.label} className="chart-bar-row" style={vars({ '--k': i })}>
          <span className="chart-bar-label">{r.label}</span>
          <span className="chart-bar-track" aria-hidden>
            <span className="chart-fill" data-off={i === off ? '' : undefined} style={vars({ '--w': `${pct(r.value, max)}%` })} />
          </span>
          <span className="chart-bar-value">
            {r.display}
            {unit && <span className="sr-only"> {unit}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * A ring with the share in the middle. The arc is drawn (aria-hidden); the figure is text. `value` is a percentage, 0 to 100. `size` and `stroke`
 * draw the SVG; the size on screen is CSS (--size on .chart-ring), so a stylesheet can set it per place and per screen.
 */
export function Ring({ value, size = 112, stroke, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const w = stroke ?? Math.max(6, Math.round(size / 9));
  const r = (size - w) / 2;
  const c = 2 * Math.PI * r;
  const on = Math.max(0, Math.min(100, value)) / 100;
  return (
    <span className="chart-ring">
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden focusable="false">
        <circle className="chart-ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={w} fill="none" />
        <circle
          className="chart-ring-arc"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={w}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c * on} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={vars({ '--len': c * on })}
        />
      </svg>
      <span className="chart-ring-figure">{children ?? `${Math.round(value)}%`}</span>
    </span>
  );
}

/** Vertical columns: the value on top, the label under. Two to four columns. */
export function Columns({ cols, unit, className }: { cols: ChartDatum[]; unit?: string; className?: string }) {
  const { max, off } = scaleOf(cols.map((c) => c.value));
  return (
    <ul className={`chart-cols${className ? ` ${className}` : ''}`} style={vars({ '--n': cols.length })}>
      {cols.map((c, i) => (
        <li key={c.label} className="chart-col" style={vars({ '--k': i })}>
          <span className="chart-col-value">
            {c.display}
            {unit && <span className="sr-only"> {unit}</span>}
          </span>
          <span className="chart-col-track" aria-hidden>
            <span className="chart-fill" data-off={i === off ? '' : undefined} style={vars({ '--h': `${pct(c.value, max)}%` })} />
          </span>
          <span className="chart-col-label">{c.label}</span>
        </li>
      ))}
    </ul>
  );
}

const W = 240;
const H = 96;

/**
 * A rising line over the months, with a soft area under it and a dot on the last point. Three month labels under it (first, middle, last).
 * `label` is the whole series in words for screen readers (role="img"). `fromZero`: a running total starts from nothing at the left edge (the
 * start of the first month), and each point is the total at the end of its month.
 */
export function LineChart({ points: values, ticks, label, fromZero = false }: { points: number[]; ticks: [string, string, string]; label: string; fromZero?: boolean }) {
  const points = fromZero ? [0, ...values] : values;
  const max = Math.max(0, ...points);
  const n = points.length;
  const xy = points.map((p, i) => [n > 1 ? (i / (n - 1)) * W : W / 2, H - 6 - (max > 0 ? (p / max) * (H - 14) : 0)] as const);
  const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = n > 1 ? `${line} L${W} ${H} L0 ${H} Z` : '';
  const last = xy[n - 1];
  return (
    <figure className="chart-line" role="img" aria-label={label}>
      <span className="chart-line-plot" aria-hidden>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" focusable="false">
          <line className="chart-line-grid" x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} />
          <line className="chart-line-grid" x1="0" x2={W} y1={H / 2} y2={H / 2} />
          {area && <path className="chart-line-area" d={area} />}
          {n > 1 && <path className="chart-line-path" d={line} pathLength={1} />}
        </svg>
        {last && <span className="chart-line-dot" style={vars({ '--x': `${(last[0] / W) * 100}%`, '--y': `${(last[1] / H) * 100}%` })} />}
      </span>
      <span className="chart-line-ticks" aria-hidden>
        {ticks.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </span>
    </figure>
  );
}

/** The loading shape of each chart: grey bars and no numbers, so the prerendered page never shows a made-up figure. */
export function ChartSkeleton({ kind, rows = 5 }: { kind: 'bars' | 'cols' | 'line'; rows?: number }) {
  if (kind === 'cols')
    return (
      <span className="chart-skel chart-skel-cols" aria-hidden>
        {[62, 88, 40].map((h, i) => (
          <span key={i} className="skeleton" style={vars({ '--h': `${h}%` })} />
        ))}
      </span>
    );
  if (kind === 'line') return <span className="chart-skel chart-skel-line skeleton" aria-hidden />;
  return (
    <span className="chart-skel chart-skel-bars" aria-hidden>
      {Array.from({ length: rows }, (_, i) => (
        <span key={i} className="chart-skel-row">
          <span className="skeleton chart-skel-text" />
          <span className="skeleton chart-skel-bar" style={vars({ '--w': `${92 - i * 13}%` })} />
        </span>
      ))}
    </span>
  );
}
