import type { Video } from '@kreators/shared';
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { Character, castLookAt, type CastId, type CharacterHandle } from '../../cast';
import { BarList, ChartCard, ChartSkeleton, Columns, Ring } from '../../components/charts';
import { CastBubble, useCastLine } from '../../components/chat';
import { FrameDeck, StoryRing, deckOrder } from '../../components/frames';
import { Street } from '../../components/street';
import { Cta, PrimaryCta, Reveal } from '../../components/ui';
import { BRANDS, CLOSING, HERO, HERO_COPY, IMPACT, NUMBERS_PANEL, OUTPUT, RESULTS_NOTE, SOURCES, TRIAL_DAYS, type CastLineKey, type Stat } from '../../lib/content';
import { libraryStats } from './libraryStats';

// The hero (hero round, 2026-12-01): the founder's headline and lead centred, the two buttons and the trial's speed, then one phone playing our
// reels on the street, with small cards on either side of it (two research figures, our own proof figures, and the library's views by category),
// and the four standing on the footpath at its foot. Phones: the copy, the buttons, then the phone with two of the cards (the trust ring and the
// proof). The deck paints HERO.poster before /api/videos answers, so the preloaded poster stays the first paint; the street's art arrives after
// that, behind everything. Then the deck is this load's random order (deckOrder), and the poster leaves the way a card leaves the deck when its
// picture is not the first card's (FrameDeck).

const INTRO_KEY = 'kreators-hero-seen';

/** The proof figures (follow-up 2, 2026-11-30): the views, then what the studio has made (content OUTPUT). The old creators count and star rating
 *  were not true and are gone. */
const FIGURES = [IMPACT[0], ...OUTPUT].filter((s): s is Stat => s !== undefined);
const CARDS = HERO_COPY.cards;

// Real logos first and letter discs after them, so the row reads as clients, not initials. Stable, so the order in content.ts holds within each group.
const PROOF_BRANDS = [...BRANDS].sort((a, b) => Number(!a.logo) - Number(!b.logo));

function firstVisit() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === null;
  } catch {
    return false;
  }
}

/** A source line under a research figure: the study's short name, linked, in a new tab. */
function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="chart-source" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** Our proof: the views, the videos made and the hours shot, then the brands as story rings, and the results note with them (KA-09). */
function ProofCard() {
  return (
    <ChartCard label={CARDS.proof.label} foot={RESULTS_NOTE.short} className="hero-proof">
      <dl className="proof">
        {FIGURES.map((f) => (
          <div key={f.label} className="proof-item">
            <dt>{f.label}</dt>
            <dd className="proof-figure">
              {f.end}
              {f.suffix}
            </dd>
          </div>
        ))}
        <div className="proof-item proof-brands">
          <dt>
            {CARDS.proof.brands}
            <span className="sr-only"> brands</span>
          </dt>
          <dd>
            <span className="sr-only">{BRANDS.map((b) => b.name).join(', ')}</span>
            {/* Story rings (M6), decorative here: the brand names are the sentence above. */}
            <span className="proof-rings" aria-hidden>
              {PROOF_BRANDS.map((b) => (
                <StoryRing key={b.name} brand={b.name} logo={b.logo} size={26} decorative />
              ))}
            </span>
          </dd>
        </div>
      </dl>
    </ChartCard>
  );
}

/** The cards beside the phone. Two columns on wider screens; on phones the trust ring and the proof only, over the phone's two edges. */
function HeroCards({ videos, failed }: { videos: Video[] | undefined; failed: boolean }) {
  const stats = useMemo(() => (videos ? libraryStats(videos) : null), [videos]);
  const labels = stats ? NUMBERS_PANEL[stats.measure] : null;
  const rows = stats?.categories.slice(0, 4) ?? [];
  return (
    <div className="hero-cards">
      <div className="hero-cards-col" data-side="start">
        <Reveal i={2} className="hero-card hero-card-trust">
          <ChartCard label={CARDS.trust.label}>
            <div className="hero-ring">
              <Ring value={SOURCES.trust.share} size={76} stroke={8} />
              <p className="hero-ring-caption">
                {CARDS.trust.caption}
                <Source href={SOURCES.trust.url}>{SOURCES.trust.short}</Source>
              </p>
            </div>
          </ChartCard>
        </Reveal>
        <Reveal i={4} className="hero-card hero-card-proof">
          <ProofCard />
        </Reveal>
      </div>
      <div className="hero-cards-col" data-side="end">
        {/* Live: the same list the library and /numbers read. Grey bars until it answers; no card if it fails or has no categories. */}
        {((!stats && !failed) || rows.length > 0) && (
          <Reveal i={3} className="hero-card hero-card-library">
            <ChartCard label={labels ? labels.categories : NUMBERS_PANEL.views.categories} foot={CARDS.library} busy={!stats}>
              {stats ? <BarList rows={rows} unit={labels?.unit} stack /> : <ChartSkeleton kind="bars" rows={4} />}
            </ChartCard>
          </Reveal>
        )}
        <Reveal i={5} className="hero-card hero-card-attention">
          <ChartCard label={CARDS.attention.label} foot={<Source href={SOURCES.attention.url}>{SOURCES.attention.label}</Source>}>
            <Columns
              unit="seconds on average"
              cols={[
                { label: CARDS.attention.mobile, value: SOURCES.attention.mobile, display: `${SOURCES.attention.mobile} s` },
                { label: CARDS.attention.desktop, value: SOURCES.attention.desktop, display: `${SOURCES.attention.desktop} s` },
              ]}
            />
          </ChartCard>
        </Reveal>
      </div>
    </div>
  );
}

const rise = (n: number) => ({ '--n': n }) as CSSProperties;

/** A character on the street that answers a hover (mouse) or a tap with its line. */
function Talker({ who, line, cast, size, intro, className, children }: { who: CastId; line: CastLineKey; cast: ReturnType<typeof useCastLine>; size: string; intro?: number; className: string; children?: ReactNode }) {
  const actor = useRef<CharacterHandle>(null);
  const say = () => void cast.say(line, { by: actor.current });
  return (
    <span
      className={`hero-char ${className}`}
      onPointerEnter={(e: PointerEvent) => e.pointerType === 'mouse' && say()}
      onPointerUp={(e: PointerEvent) => e.pointerType !== 'mouse' && say()}
    >
      <Character ref={actor} who={who} size={size} intro={intro} interactive>
        <CastBubble {...cast.bubble(line)} />
        {children}
      </Character>
    </span>
  );
}

/** How many reels the phone deals: it shows one at a time and turns every 4.5 s. */
const DEAL = 5;

export function Hero({ videos, failed = false, onOpen, paused }: { videos: Video[] | undefined; failed?: boolean; onOpen: (v: Video) => void; paused: boolean }) {
  // Read once on the first render, written after it, so a strict-mode double render agrees with itself.
  const [intro] = useState(firstVisit);
  const bolu = useRef<CharacterHandle>(null);
  const cast = useCastLine();
  const { say } = cast;
  const deck = useMemo(() => videos && deckOrder(videos, undefined, DEAL), [videos]);

  useEffect(() => {
    if (intro) {
      try {
        sessionStorage.setItem(INTRO_KEY, '1');
      } catch {
        // only costs a repeated intro
      }
    }
    // After the four have landed, one wave, then Bolu's question. The cue waits for the rig if it is late.
    const wave = intro ? window.setTimeout(() => bolu.current?.play('wave'), 1500) : 0;
    // (r20bubbles) The stage can start under the fold, where say() turns the line down for good: then it comes when Bolu scrolls in. And a busy
    // token (another character's move) gets two more tries, as in How it works.
    let io: IntersectionObserver | null = null;
    let retry = 0;
    let tries = 0;
    const speak = () =>
      void say('home.hero.intro', { by: bolu.current }).then((ok) => {
        if (!ok && ++tries < 3 && bolu.current?.el()?.isConnected) retry = window.setTimeout(speak, 500);
      });
    const ask = window.setTimeout(
      () => {
        const el = bolu.current?.el();
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.bottom > 0 && r.top < window.innerHeight) return speak();
        if (!r.width) return;
        io = new IntersectionObserver(
          (entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            io?.disconnect();
            retry = window.setTimeout(speak, 400);
          },
          { threshold: 0.75 },
        );
        io.observe(el);
      },
      intro ? 2100 : 1100,
    );
    return () => {
      window.clearTimeout(wave);
      window.clearTimeout(ask);
      window.clearTimeout(retry);
      io?.disconnect();
    };
  }, [intro, say]);

  const onAction = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const target = (e.target as Element).closest('.btn-accent');
    if (!target) return;
    castLookAt(target, 1200);
    void cast.say('home.hero.cta', { by: bolu.current });
  };

  // 70 ms apart, starting just after the headline has settled.
  const cue = (i: number) => (intro ? 620 + i * 70 : undefined);
  const { title } = HERO_COPY;

  return (
    <section className="hero" data-intro={intro ? '' : undefined}>
      <div className="ground" aria-hidden />
      <Street variant="hero" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <span className="eyebrow" style={rise(0)}>
            {HERO_COPY.eyebrow}
          </span>
          <h1 className="display-md hero-title" style={rise(1)}>
            <span className="hero-title-line">{title.before}</span>{' '}
            <span className="hero-title-line">
              <span className="g-word">{title.word}</span> {title.after}
            </span>
          </h1>
          <p className="lead hero-lead" style={rise(2)}>
            {HERO_COPY.lead}
          </p>
          <div className="hero-actions" style={rise(3)} onPointerOver={onAction}>
            <PrimaryCta size="lg" className="hero-cta" />
            <Cta to="/video-library" kind="ghost" size="lg" arrow className="hero-cta">
              {CLOSING.secondary}
            </Cta>
          </div>
          {/* (growth3 CORE-02) The speed promise beside the button, as the closing band makes it. No city in the hero (founder answer 9). */}
          <p className="hero-note" style={rise(3)}>
            Free trial on your own brand · usually ready in {TRIAL_DAYS}
          </p>
        </div>

        {/* .street-floor: --floor-front and --floor-back, the footpath's edges, from the hero's own width (a container) and --street-h. */}
        <div className="hero-stage street-floor">
          <Talker who="sochu" line="home.hero.sochu" cast={cast} size="var(--c-sochu)" intro={cue(3)} className="hero-sochu" />
          <Talker who="gola" line="home.hero.gola" cast={cast} size="var(--c-gola)" intro={cue(2)} className="hero-gola" />
          <FrameDeck className="hero-deck" videos={deck} poster={HERO.poster} onOpen={onOpen} paused={paused} flat />
          {/* The cards' box is the phone's own box, so each card is placed against the phone's edges. */}
          <div className="hero-floats">
            <HeroCards videos={videos} failed={failed} />
          </div>
          <span className="hero-char hero-bolu">
            <Character ref={bolu} who="bolu" size="var(--c-bolu)" prop intro={cue(0)} interactive>
              <CastBubble {...cast.bubble('home.hero.intro')} />
              <CastBubble {...cast.bubble('home.hero.cta')} />
            </Character>
          </span>
          <Talker who="tiko" line="home.hero.tiko" cast={cast} size="var(--c-tiko)" intro={cue(1)} className="hero-tiko" />
        </div>
      </div>
    </section>
  );
}
