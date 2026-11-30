import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { createElement, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';
import { Link, useLocation } from 'react-router';
import { PRIMARY_ACTION, RESULTS_NOTE, contactHref, type ContactIntent, type Stat } from '../lib/content';
import { finePointer, motionOk, useMotionOk, useRunning } from '../lib/motionOk';
import { canonicalUrl, titleOf, type SeoHead } from '../lib/prerenderPage';
import { spring } from '../lib/spring';
import { LabelRoll } from './tabs';
import { WORDMARK } from './wordmark';

// Segment moved to the tab kit (tabs.tsx); re-exported so v1 imports keep working.
export { Segment, type SegmentOption } from './tabs';

/** Adds a tag to <head> for as long as the page that asked for it is showing, so the next route never inherits it. */
function useHeadTag(tag: 'meta' | 'link', attrs: Record<string, string> | null) {
  const key = attrs ? JSON.stringify(attrs) : '';
  useEffect(() => {
    if (!key) return;
    const el = document.createElement(tag);
    for (const [name, value] of Object.entries(JSON.parse(key) as Record<string, string>)) el.setAttribute(name, value);
    document.head.appendChild(el);
    return () => el.remove();
  }, [tag, key]);
}

/**
 * The build prerenders every public page (src/site/prerender.tsx, src/blog/prerender.tsx), and every tag it adds to <head> carries data-pre="<its path>".
 * They describe the page the visitor landed on, so they stay while that page shows and go as soon as another page's Seo runs. The canonical and robots
 * tags always go: Seo writes its own, the same.
 */
function dropPrerenderedHead() {
  for (const el of document.head.querySelectorAll('[data-pre]')) {
    if (el.getAttribute('data-pre') !== window.location.pathname || el.matches('link[rel="canonical"], meta[name="robots"]')) el.remove();
  }
}

/**
 * What the build's prerender reads after rendering a page in Node (src/site/prerender.tsx): every Seo rendered without a window, in order, with the
 * canonical already made absolute. Each page stays the one source of its own title and description. Never written in a browser.
 */
export const SSR_HEAD: SeoHead[] = [];

/**
 * Sets the page's title, description and canonical. Every indexable page gets a canonical: `canonical` names the one address a page with an alias should
 * be indexed under, and without it the page's own address counts (lower case, no query, no trailing slash, on SITE_ORIGIN), so www, ?package= and
 * ?utm_ variants all point at one URL. `noindex` keeps a page out of search (the 404, the admin) and gives it no canonical. `fullTitle` is used as the
 * whole <title>, with nothing appended (a blog post's metaTitle).
 */
export function Seo({ title, fullTitle, description, noindex, canonical }: SeoHead) {
  const { pathname } = useLocation();
  const href = noindex ? null : canonicalUrl(canonical, pathname);
  if (typeof window === 'undefined') SSR_HEAD.push({ title, fullTitle, description, noindex, canonical: href ?? undefined });
  useEffect(() => {
    dropPrerenderedHead();
    document.title = titleOf({ title, fullTitle });
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, fullTitle, description]);
  useHeadTag('meta', noindex ? { name: 'robots', content: 'noindex,nofollow' } : null);
  useHeadTag('link', href ? { rel: 'canonical', href } : null);
  return null;
}

// ---------- Reveal: CSS plus one shared observer. Nothing here depends on the Motion chunk. ----------

let seenObserver: IntersectionObserver | null = null;
const seenCallbacks = new Map<Element, () => void>();

/** Run `callback` the first time `el` enters the viewport. Every reveal, roll and "seen once" on the site shares one observer. */
export function whenSeen(el: Element, callback: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    callback();
    return () => undefined;
  }
  seenObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        seenObserver?.unobserve(entry.target);
        seenCallbacks.get(entry.target)?.();
        seenCallbacks.delete(entry.target);
      }
    },
    { rootMargin: '0px 0px -60px' },
  );
  seenCallbacks.set(el, callback);
  seenObserver.observe(el);
  return () => {
    seenObserver?.unobserve(el);
    seenCallbacks.delete(el);
  };
}

export interface RevealProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  as?: ElementType;
  /** Stagger position: 50 ms a step, capped at 8. */
  i?: number;
  /** Extra delay in seconds. */
  delay?: number;
  /** "rise" translates without fading: use it for headings. "tilt" (M10) tips a media-only frame in from 10° (6° on phones): never on text. */
  variant?: 'fade' | 'rise' | 'tilt';
}

/** Content settles in as it arrives. Hidden only after theme.js has run, and never under data-still or without JS. */
export function Reveal({ children, className, style, id, as = 'div', i, delay, variant = 'fade' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return whenSeen(el, () => {
      el.dataset.in = '';
    });
  }, []);
  const vars = { ...style, '--i': i, '--reveal-delay': delay ? `${delay}s` : undefined } as CSSProperties;
  return createElement(as, { ref, id, className, style: vars, 'data-reveal': variant }, children);
}

/** A section's heading block. The heading translates only, so it never reads as half-faded. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  center = true,
  action,
  size = 'h2',
  as: Tag = 'h2',
  className,
  scrub,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  /** A link or button set to the right of the heading (below it when centred). */
  action?: ReactNode;
  size?: 'h2' | 'h2-sm' | 'h3';
  as?: 'h2' | 'h3';
  className?: string;
  /**
   * M12 word scrub, for the page's one two-tone statement: words go from 35% to full opacity as the block crosses the viewport (85% to 35% from the top).
   * A string title or lead is split for you; for mixed markup, wrap the words yourself in <ScrubWords>.
   */
  scrub?: boolean;
}) {
  const scrubRef = useScrub(Boolean(scrub));
  const words = (node: ReactNode) => (scrub && typeof node === 'string' ? <ScrubWords>{node}</ScrubWords> : node);
  const head = (
    <div ref={scrub ? scrubRef : undefined} className={`flex flex-col gap-4 ${center ? 'items-center text-center' : 'items-start'}`} data-scrub={scrub ? '' : undefined}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag className={size}>{words(title)}</Tag>
      {lead && <p className="lead">{words(lead)}</p>}
    </div>
  );
  return (
    <Reveal variant="rise" className={className}>
      {action ? (
        <div className={`flex flex-col gap-6 ${center ? 'items-center' : 'md:flex-row md:items-end md:justify-between'}`}>
          {head}
          <div className="flex-none">{action}</div>
        </div>
      ) : (
        head
      )}
    </Reveal>
  );
}

// ---------- Heroes ----------

export interface HeroCopyProps {
  eyebrow?: ReactNode;
  /** The H1. An array is a list of lines, each rising in its own clipped line box (M12); a single node rises as one. */
  title: ReactNode | ReactNode[];
  lead?: ReactNode;
  /** Actions, set in a row. */
  children?: ReactNode;
  /** Type class for the H1: display-xl, display (default), display-md, h2 or h2-sm. */
  titleClass?: string;
  /** M12 line rise on the first visit to this page in this page view (default true). Translate only, never a fade. */
  rise?: boolean;
  /** M12 word scrub on the lead (the How we work hero). The lead must be a string. */
  scrubLead?: boolean;
}

/** Paths whose hero has already risen in this page view. */
const risen = new Set<string>();

/** The hero's words without its layout. Use this inside a signature layout that is not the standard PageHero. */
export function HeroCopy({ eyebrow, title, lead, children, titleClass = 'display', rise = true, scrubLead = false }: HeroCopyProps) {
  const { pathname } = useLocation();
  // Decided once per mount: only the first arrival at a path rises, and never under Pause animations.
  const [rising] = useState(() => rise && motionOk() && !risen.has(pathname));
  useEffect(() => {
    risen.add(pathname);
  }, [pathname]);
  const scrubRef = useScrub(scrubLead);
  const lines = Array.isArray(title) ? title : [title];
  return (
    <div className="page-hero-copy">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 className={`${titleClass} line-rise`} data-rise={rising ? '' : undefined}>
        {lines.map((line, i) => (
          <span key={i} className="line-box" style={{ '--line': i } as CSSProperties}>
            <span className="line-in">{line}</span>
          </span>
        ))}
      </h1>
      {lead &&
        (scrubLead && typeof lead === 'string' ? (
          <p ref={scrubRef} className="lead" data-scrub="">
            <ScrubWords>{lead}</ScrubWords>
          </p>
        ) : (
          <p className="lead">{lead}</p>
        ))}
      {children && <div className="page-hero-actions">{children}</div>}
    </div>
  );
}

// ---------- Word scrub (M12): one scroll-linked value per block, the words read it in CSS ----------

/**
 * Publishes the block's scroll progress as `--scrub` (0 to 1, from its top at 85% of the viewport to 35%). One scroll-linked element per block; each
 * word's opacity is CSS (`.scrub-word`), never below 0.35. Off under Pause animations, where every word is full.
 */
function useScrub(enabled: boolean) {
  const ref = useRef<HTMLElement | null>(null);
  const ok = useMotionOk();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 35%'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (enabled && ok) ref.current?.style.setProperty('--scrub', v.toFixed(3));
  });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (enabled && ok) el.style.setProperty('--scrub', scrollYProgress.get().toFixed(3));
    else el.style.removeProperty('--scrub');
  }, [enabled, ok, scrollYProgress]);
  return (node: HTMLElement | null) => {
    ref.current = node;
  };
}

/** Splits text into words for the scrub. Screen readers get the sentence once. */
export function ScrubWords({ children }: { children: string }) {
  const parts = children.split(/(\s+)/);
  const count = parts.filter((p) => p.trim()).length;
  let i = 0;
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden style={{ '--words': count } as CSSProperties}>
        {parts.map((p, k) =>
          p.trim() ? (
            <span key={k} className="scrub-word" style={{ '--w': i++ } as CSSProperties}>
              {p}
            </span>
          ) : (
            p
          ),
        )}
      </span>
    </>
  );
}

/**
 * The top of an inner page: padded for the nav, optional G0 wash. align="left", or `aside` for a split layout, or skip it entirely and
 * compose HeroCopy into something else. It holds no opinion about what comes next.
 */
export function PageHero({
  align = 'center',
  aside,
  ground = true,
  className,
  ...copy
}: HeroCopyProps & { align?: 'center' | 'left'; aside?: ReactNode; ground?: boolean; className?: string }) {
  return (
    <section className={`page-hero ${className ?? ''}`} data-align={align} data-split={aside ? '' : undefined}>
      {ground && <div className="ground" aria-hidden />}
      <div className="wrap page-hero-in">
        <HeroCopy {...copy} />
        {aside && <div className="page-hero-aside">{aside}</div>}
      </div>
    </section>
  );
}

// ---------- Actions ----------

/** The wordmark's outlines: Google Sans Flex at weight 900, ROND 0 (wordmark.ts). */
export function Wordmark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={WORDMARK.viewBox} className={className} style={style} fill="currentColor" aria-hidden focusable="false">
      <path d={WORDMARK.d} />
    </svg>
  );
}

const BUTTON_SIZE = { sm: 'btn-sm', md: '', lg: 'btn-lg' } as const;
type ButtonSize = keyof typeof BUTTON_SIZE;

// The page's own copies of the primary action that are on screen right now. The phone's action bar steps aside while any is, rather than parking on top of
// an identical red button (and dropping the intent it carries). Each copy registers itself while mounted, so a route change never leaves a stale node behind.
const actionsInView = new Set<Element>();
const actionListeners = new Set<() => void>();
let actionObserver: IntersectionObserver | null = null;

function watchAction(el: Element): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => undefined;
  actionObserver ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) actionsInView.add(entry.target);
      else actionsInView.delete(entry.target);
    }
    actionListeners.forEach((l) => l());
  });
  actionObserver.observe(el);
  return () => {
    actionObserver?.unobserve(el);
    if (actionsInView.delete(el)) actionListeners.forEach((l) => l());
  };
}

function subscribeActions(listener: () => void) {
  actionListeners.add(listener);
  return () => actionListeners.delete(listener);
}

/** True while any in-page copy of the primary action is on screen. */
export const useActionInView = () =>
  useSyncExternalStore(
    subscribeActions,
    () => actionsInView.size > 0,
    () => false,
  );

/**
 * The one primary action, "Request a trial video": same words, same orange-red face on its lip (the --cta tokens), everywhere (content §6.1). `intent` carries
 * what the visitor chose to the form (`/contact?package=10`, `?videos=25&brands=2`, `?format=founders`). `chrome` marks the copies in the nav, the menu, the
 * footer, the player and the phone bar itself; every other copy counts as the page's own. The label rolls on hover (M5b); a trailing arrow shows on md and
 * lg sizes. The ink copy (ActionLit) is what the yellow fill shows.
 */
export function PrimaryCta({
  intent,
  size = 'md',
  className,
  chrome = false,
  disc,
}: {
  intent?: ContactIntent;
  size?: ButtonSize;
  className?: string;
  chrome?: boolean;
  /** Show the trailing arrow. Default: on for md and lg, off for sm. */
  disc?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!chrome && ref.current) return watchAction(ref.current);
  }, [chrome]);
  const withArrow = disc ?? size !== 'sm';
  return (
    <Link ref={ref} to={contactHref(intent)} className={`btn btn-accent ${BUTTON_SIZE[size]} ${className ?? ''}`}>
      <PrimaryInner arrow={withArrow} />
    </Link>
  );
}

/** The primary action's face inside: the rolling label, the trailing arrow and the ink copy the yellow fill shows. */
function PrimaryInner({ arrow }: { arrow: boolean }) {
  return (
    <>
      <LabelRoll>{PRIMARY_ACTION.label}</LabelRoll>
      {arrow && <ArrowRight className="btn-arrow size-4" aria-hidden />}
      <ActionLit label={PRIMARY_ACTION.label} roll arrow={arrow} />
    </>
  );
}

/**
 * (r20audit) The primary action's face drawn inside a card that is itself the link (the library's end card): the same button as PrimaryCta, as a
 * span, so there is one link. It stays a real pointer target (never pointer-events: none), so the shared system gives it the fill, the label
 * split, the outline, the magnet and the press; a click on it reaches the card's link. Hidden from assistive tech: the card carries the words.
 */
export function PrimaryFace({ size = 'md', className, disc }: { size?: ButtonSize; className?: string; disc?: boolean }) {
  return (
    <span className={`btn btn-accent ${BUTTON_SIZE[size]} ${className ?? ''}`} aria-hidden>
      <PrimaryInner arrow={disc ?? size !== 'sm'} />
    </span>
  );
}

/**
 * The primary action's filled face: the same label (and arrow) again, in warm ink on Sochu yellow, laid over the white one and clipped to the hover fill's
 * circle (styles/buttons.css), so the label is ink exactly where the yellow has reached. Put it last inside every `.btn-accent`. The words are drawn from
 * data-label by CSS, so the button's text and accessible name stay as they were. `roll` mirrors a LabelRoll label; `arrow` a trailing ArrowRight.
 */
export function ActionLit({ label, roll = false, arrow = false }: { label: string; roll?: boolean; arrow?: boolean }) {
  return (
    <span className="btn-lit" aria-hidden>
      {roll ? (
        <span className="label-roll">
          <span data-label={label} />
          <span aria-hidden data-label={label} />
        </span>
      ) : (
        <span data-label={label} />
      )}
      {arrow && <ArrowRight className="btn-arrow size-4" aria-hidden />}
    </span>
  );
}

/**
 * A button-shaped link. `to` for a route, `href` for mailto or an outside site, neither for a real <button>. Press and hover are CSS. Ink by default: the
 * orange-red primary face belongs to the primary action (PrimaryCta, and the brief's Next and Send) alone; `ghost` is the secondary (the orange tint),
 * `ink` and `light` the neutral. The arrow points across for a link that stays on the site, and up and out for one that opens a new tab.
 */
export function Cta({
  to,
  href,
  children,
  kind = 'ink',
  size = 'md',
  arrow,
  className,
  onClick,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  kind?: 'accent' | 'ink' | 'ghost' | 'light';
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const classes = `btn btn-${kind} ${BUTTON_SIZE[size]} ${className ?? ''}`;
  const external = Boolean(href && /^https?:/.test(href));
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      {children}
      {arrow && <Arrow className={`btn-arrow size-4 ${external ? 'btn-arrow-out' : ''}`} aria-hidden />}
      {kind === 'accent' && typeof children === 'string' && <ActionLit label={children} arrow={arrow && !external} />}
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={classes} onClick={onClick} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {inner}
      </a>
    );
  return (
    <button type="button" className={classes} onClick={onClick}>
      {inner}
    </button>
  );
}

// ---------- Numbers ----------

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function Digit({ d, delay }: { d: number; delay: number }) {
  const ok = useMotionOk();
  const col = useRef<HTMLSpanElement>(null);
  const spin = useSpring(d, spring.roll);
  useMotionValueEvent(spin, 'change', (v) => {
    if (col.current) col.current.style.transform = `translateY(${-v * 10}%)`;
  });
  // M11: columns start right to left, 30 ms apart, so a change reads as counting.
  useEffect(() => {
    if (!ok) {
      spin.jump(d);
      return;
    }
    if (!delay) {
      spin.set(d);
      return;
    }
    const t = window.setTimeout(() => spin.set(d), delay);
    return () => window.clearTimeout(t);
  }, [d, ok, spin, delay]);
  return (
    <span className="roll-window">
      <span ref={col} className="roll-col" style={{ transform: `translateY(${-spin.get() * 10}%)` }}>
        {DIGITS.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * A number that rolls digit by digit, like an odometer (M11). The real value is sr-only text; the digits are decoration on a physics spring, so a
 * value that changes mid-roll keeps its velocity. The digit window is soft-edged, columns start right to left. `countUp` rolls in from zero the first
 * time it enters the viewport; `pop` gives the number a small 1 → 1.08 → 1 pop each time the value changes (the views card, the calculator's total).
 */
export function RollNumber({
  value,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  countUp = true,
  pop = false,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  countUp?: boolean;
  pop?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLSpanElement>(null);
  const ok = useMotionOk();
  const [seen, setSeen] = useState(!countUp);
  useEffect(() => {
    if (seen || !ok || !root.current) return;
    return whenSeen(root.current, () => setSeen(true));
  }, [seen, ok]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!pop || !ok || !root.current?.animate) return;
    root.current.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 280, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }, [value, pop, ok]);

  const text = new Intl.NumberFormat(locale).format(value);
  const chars = [...text];
  const rolled = seen || !ok;
  const digitsAfter = (i: number) => chars.slice(i + 1).filter((c) => /\d/.test(c)).length;

  return (
    <span ref={root} className={`${className ?? ''} ${pop ? 'roll-pop' : ''}`}>
      <span className="sr-only">
        {prefix}
        {text}
        {suffix}
      </span>
      <span className="roll" aria-hidden>
        {prefix && <span className="roll-char">{prefix}</span>}
        {chars.map((c, i) =>
          /\d/.test(c) ? (
            <Digit key={chars.length - i} d={rolled ? Number(c) : 0} delay={digitsAfter(i) * 30} />
          ) : (
            <span key={chars.length - i} className="roll-char">
              {c}
            </span>
          ),
        )}
        {suffix && <span className="roll-char">{suffix}</span>}
      </span>
    </span>
  );
}

/** Three big numbers on plates. `big` for the headline set. */
export function StatRow({ stats, big, className }: { stats: Stat[]; big?: boolean; className?: string }) {
  return (
    <dl className={`stat-row ${className ?? ''}`}>
      {stats.map((s) => (
        <div key={s.label} className="stat" data-big={big ? '' : undefined}>
          <dt>{s.label}</dt>
          <dd>
            <RollNumber value={s.end} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

// ---------- Marquee ----------

/**
 * A slow strip of logos or names. One copy is real and is the only copy assistive tech and keyboards can reach; the rest are clones.
 * Paused (data-still) it stops being a marquee: the clones go and the row scrolls by hand, so nothing is trapped.
 */
export function Marquee<T>({ items, render, speed, gap, label }: { items: T[]; render: (item: T, i: number) => ReactNode; speed?: string; gap?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const running = useRunning(ref);
  const style = { '--speed': speed, '--gap-m': gap } as CSSProperties;
  const clones = (copy: number) =>
    items.map((item, i) => (
      <li key={`${copy}-${i}`} className="marquee-clone flex-none" aria-hidden inert>
        {render(item, i)}
      </li>
    ));
  return (
    <div ref={ref} className="marquee" style={style} data-run={running}>
      <ul className="marquee-track" aria-label={label}>
        {items.map((item, i) => (
          <li key={i} className="flex-none">
            {render(item, i)}
          </li>
        ))}
        {clones(1)}
        {clones(2)}
      </ul>
      <ul className="marquee-track marquee-clone" aria-hidden inert>
        {clones(3)}
        {clones(4)}
        {clones(5)}
      </ul>
    </div>
  );
}

// ---------- Bento ----------

let tileObserver: ResizeObserver | null = null;

/** Linked tiles need their own width in CSS, as a plain number, for R20's fixed +6px grow. One shared observer. Mouse only. */
function observeTile(el: HTMLElement): () => void {
  if (typeof ResizeObserver === 'undefined' || !finePointer()) return () => undefined;
  tileObserver ??= new ResizeObserver((entries) => {
    for (const entry of entries) (entry.target as HTMLElement).style.setProperty('--tile-w', String(Math.round(entry.contentRect.width)));
  });
  tileObserver.observe(el);
  return () => tileObserver?.unobserve(el);
}

export type TileTone = 'plate' | 'sochu' | 'bolu' | 'gola' | 'tiko' | 'ink' | 'media';

export interface TileProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Plain plate by default. The colour tones are G1: once per bento (except Meet the Army). */
  tone?: TileTone;
  /** Tile becomes a route link, and gets the linked hover. */
  to?: string;
  /** Tile becomes an outside link, and gets the linked hover. */
  href?: string;
  /** Tile becomes a real button, and gets the linked hover. */
  onClick?: () => void;
  /** Accessible name when the tile's own text is not enough. */
  label?: string;
}

/**
 * The bento plate. Opaque, 28 radius, flat at rest, on the surface opposite its section. Linked (to, href or onClick) it grows 6px of width and
 * gains a tinted outline; a tile with no action does nothing, on purpose.
 */
export function Tile({ children, className, style, tone = 'plate', to, href, onClick, label }: TileProps) {
  const linked = Boolean(to || href || onClick);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (linked && ref.current) return observeTile(ref.current);
  }, [linked]);
  const shared = {
    className: `plate ${linked ? 'plate-link' : ''} ${className ?? ''}`,
    style,
    'data-tone': tone === 'plate' ? undefined : tone,
    'aria-label': label,
  };
  if (to)
    return (
      <Link to={to} {...shared} ref={ref as Ref<HTMLAnchorElement>}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a href={href} {...shared} ref={ref as Ref<HTMLAnchorElement>} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    );
  if (onClick)
    return (
      <button type="button" onClick={onClick} {...shared} ref={ref as Ref<HTMLButtonElement>}>
        {children}
      </button>
    );
  return (
    <div {...shared} ref={ref as Ref<HTMLDivElement>}>
      {children}
    </div>
  );
}

/** The 4-column grid, gap 20, rows of 260. Spans use Tailwind: lg:col-span-2 lg:row-span-2. */
export function Bento({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`bento ${className ?? ''}`} style={style}>
      {children}
    </div>
  );
}

/** Media that bleeds to the tile's edges. Put <img> or <video> directly inside (the zoom selector uses a child combinator). `scrim` lays G4 over it. */
export function TileMedia({ children, scrim, className }: { children: ReactNode; scrim?: boolean; className?: string }) {
  return (
    <div className={`plate-media ${className ?? ''}`}>
      {children}
      {scrim && <span className="scrim" aria-hidden />}
    </div>
  );
}

/** The words of a tile: padded, stacked, foot pinned with .plate-foot. */
export function TileBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`plate-body ${className ?? ''}`}>{children}</div>;
}

// ---------- Results note and copy button ----------

/**
 * "Past results from our work. …" beside every result the site shows (content §2.8). `short` gives "Past results, not a promise."; 'phone' gives the
 * long sentence on wider screens and the short one on phones.
 */
export function ResultsNote({ short = false, className }: { short?: boolean | 'phone'; className?: string }) {
  if (short === 'phone')
    return (
      <p className={`results-note ${className ?? ''}`}>
        <span className="results-note-long">{RESULTS_NOTE.long}</span>
        <span className="results-note-short">{RESULTS_NOTE.short}</span>
      </p>
    );
  return <p className={`results-note ${className ?? ''}`}>{short ? RESULTS_NOTE.short : RESULTS_NOTE.long}</p>;
}

/**
 * Copies `text` and says so (M5i): the icon turns to a check and a small toast rises from 8 px on --spring-bouncy, leaving after 1.6 s. The button's own
 * name changes too, so a screen reader hears the result. Defaults are for the site email.
 */
export function CopyButton({
  text,
  label = 'Copy email address',
  copied = 'Email address copied',
  failed = 'Could not copy the email address',
  className,
}: {
  text: string;
  label?: string;
  copied?: string;
  failed?: string;
  className?: string;
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = () => {
    window.clearTimeout(timer.current);
    const done = (next: 'copied' | 'failed') => {
      setState(next);
      timer.current = window.setTimeout(() => setState('idle'), 1600);
    };
    if (!navigator.clipboard) return done('failed');
    navigator.clipboard.writeText(text).then(
      () => done('copied'),
      () => done('failed'),
    );
  };
  const name = state === 'copied' ? copied : state === 'failed' ? failed : label;
  return (
    <span className={`copy ${className ?? ''}`} data-state={state}>
      <button type="button" className="copy-btn" onClick={copy} aria-label={name}>
        <Copy className="copy-a size-4" aria-hidden />
        <Check className="copy-b size-4" aria-hidden />
      </button>
      <span className="copy-toast" aria-live="polite">
        {state === 'idle' ? '' : name}
      </span>
    </span>
  );
}
