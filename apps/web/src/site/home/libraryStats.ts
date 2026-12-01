import { formatViews, type Video } from '@kreators/shared';
import type { ChartDatum } from '../../components/charts';
import { OWN_BRANDS } from '../../lib/content';

// (hero round, 2026-12-01) The numbers Home's charts show, computed in the browser from the same /api/videos list the library and /numbers use.
// Nothing here is typed in: every figure is a sum or a share of the list as it is right now.
//
// Views first. A video whose views are unknown is stored as 0 (the site never shows "0 views"), so the charts count views only when most of the
// library has them: at least MIN_WITH_VIEWS videos and at least half of the list. Until then (the live library on 2026-12-01 has no view counts at
// all) each chart shows the SHARE of the library's videos instead, as a percentage: never a raw count of videos, because the founder keeps the
// library's count on /video-library only.

export type Measure = 'views' | 'videos';

/** Views mode needs at least this many videos with a view count (and half the list). */
const MIN_WITH_VIEWS = 3;

export interface LibraryStats {
  measure: Measure;
  /** Top categories by the measure, most first (at most 8). */
  categories: ChartDatum[];
  /** Top brands by the measure (at most 4). The founder's own brands (OWN_BRANDS) are left out: the card reads as a client list. */
  brands: ChartDatum[];
  /** By platform when the list has two or more; else by video length (the live library is all Instagram). Null when neither has two groups. */
  split: { by: 'platform' | 'length'; cols: ChartDatum[] } | null;
  /** One point per month from the first upload's month to this month: cumulative views, or the cumulative share (0 to 100) of the dated videos. */
  months: { month: string; value: number }[];
  /** Views mode: the line's last point (the views of every dated video). Videos mode: 0. */
  total: number;
}

/** "62%", or "<1%" for a sliver. */
export const shareText = (share: number) => (share > 0 && share < 0.005 ? '<1%' : `${Math.round(share * 100)}%`);

const isOwn = (brand: string) => OWN_BRANDS.some((b) => b.toLowerCase() === brand.trim().toLowerCase());

/** Sums the weight per key (null keys skipped), largest first. */
function group(pool: Video[], key: (v: Video) => string | null, weight: (v: Video) => number) {
  const sums = new Map<string, number>();
  for (const v of pool) {
    const k = key(v)?.trim();
    if (!k) continue;
    sums.set(k, (sums.get(k) ?? 0) + weight(v));
  }
  return [...sums.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

const LENGTHS: { label: string; test: (s: number) => boolean }[] = [
  { label: 'Under 60 s', test: (s) => s < 60 },
  { label: '60 to 90 s', test: (s) => s >= 60 && s < 90 },
  { label: 'Over 90 s', test: (s) => s >= 90 },
];

const monthKey = (d: string) => d.slice(0, 7);
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-03" as "Mar 2026". */
export const monthLabel = (m: string) => `${MONTH_NAMES[Number(m.slice(5, 7)) - 1] ?? ''} ${m.slice(0, 4)}`;

export function libraryStats(videos: readonly Video[], now = new Date()): LibraryStats {
  const all = [...videos];
  const withViews = all.filter((v) => v.views > 0);
  const measure: Measure = withViews.length >= MIN_WITH_VIEWS && withViews.length * 2 >= all.length ? 'views' : 'videos';
  const pool = measure === 'views' ? withViews : all;
  const weight = measure === 'views' ? (v: Video) => v.views : () => 1;
  const whole = pool.reduce((s, v) => s + weight(v), 0);
  const datum = ([label, value]: [string, number]): ChartDatum => ({ label, value, display: measure === 'views' ? formatViews(value) : shareText(whole ? value / whole : 0) });

  const categories = group(pool, (v) => v.category, weight).slice(0, 8).map(datum);
  const brands = group(
    pool.filter((v) => !isOwn(v.brand)),
    (v) => v.brand,
    weight,
  )
    .slice(0, 4)
    .map(datum);

  let split: LibraryStats['split'] = null;
  const platforms = group(pool, (v) => v.platform, weight);
  if (platforms.length >= 2) {
    const top = platforms.slice(0, platforms.length > 3 ? 2 : 3);
    const rest = platforms.slice(top.length).reduce((s, [, n]) => s + n, 0);
    split = { by: 'platform', cols: [...top, ...(rest > 0 ? [['Other', rest] as [string, number]] : [])].map(datum) };
  } else {
    const timed = pool.filter((v) => typeof v.durationMs === 'number' && v.durationMs > 0);
    const buckets = LENGTHS.map((b) => [b.label, timed.filter((v) => b.test((v.durationMs ?? 0) / 1000)).reduce((s, v) => s + weight(v), 0)] as [string, number]);
    if (buckets.filter(([, n]) => n > 0).length >= 2) {
      // Shares here are of the videos with a known length, so the three columns add up.
      const timedWhole = timed.reduce((s, v) => s + weight(v), 0);
      split = {
        by: 'length',
        cols: buckets.map(([label, value]) => ({ label, value, display: measure === 'views' ? formatViews(value) : shareText(timedWhole ? value / timedWhole : 0) })),
      };
    }
  }

  // The line: from the first upload's month to this month, cumulative.
  const dated = pool.filter((v) => v.uploadDate && /^\d{4}-\d{2}/.test(v.uploadDate));
  const months: LibraryStats['months'] = [];
  if (dated.length) {
    const perMonth = new Map<string, number>();
    for (const v of dated) perMonth.set(monthKey(v.uploadDate as string), (perMonth.get(monthKey(v.uploadDate as string)) ?? 0) + weight(v));
    const first = [...perMonth.keys()].sort()[0] as string;
    const nowKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const lastKey = [...perMonth.keys()].sort().at(-1) as string;
    const end = nowKey > lastKey ? nowKey : lastKey;
    const datedWhole = dated.reduce((s, v) => s + weight(v), 0);
    let y = Number(first.slice(0, 4));
    let m = Number(first.slice(5, 7));
    let running = 0;
    for (let guard = 0; guard < 240; guard++) {
      const key = `${y}-${String(m).padStart(2, '0')}`;
      running += perMonth.get(key) ?? 0;
      months.push({ month: key, value: measure === 'views' ? running : datedWhole ? Math.round((running / datedWhole) * 1000) / 10 : 0 });
      if (key >= end) break;
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
  }

  return { measure, categories, brands, split, months, total: measure === 'views' ? (months.at(-1)?.value ?? 0) : 0 };
}
