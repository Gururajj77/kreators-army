import { formatInr, type Video } from '@kreators/shared';
import { BadgeCheck, CalendarClock, Check, ChevronsLeftRight, Eye, IndianRupee, Shuffle, Users, X, type LucideIcon } from 'lucide-react';
import { useMotionValueEvent, useSpring } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { Link } from 'react-router';
import { Character, type CastId, type CharacterHandle } from '../../cast';
import { CastBubble, useCastLine } from '../../components/chat';
import { usePreview } from '../../components/frames';
import { CaseStudyRail } from '../../components/CaseStudyRail';
import { linkFacts } from '../../components/FactText';
import { FormatRail } from '../../components/FormatRail';
import { PackageIncludes } from '../../components/Packages';
import { HeroCopy, PrimaryCta, Reveal, RollNumber, SectionHead, Segment, Seo, Tile, whenSeen } from '../../components/ui';
import { EditTimeline, type TimelineStep } from '../../components/visuals';
import { BATCH_DAYS, FACTS, HERO, IMPACT, JOURNEY, OUTPUT, PACKAGES, RESULTS_NOTE, SITE, STILLS, TEAM, TRIAL_DAYS, TRIAL_FROM, type Stat } from '../../lib/content';
import { railStop, usePhone } from '../home/phone';
import { motionOk, useMotionOk, useRunning } from '../../lib/motionOk';
import { useVideos } from '../../lib/queries';
import { spring } from '../../lib/spring';
import { heroVideo as findHeroVideo } from '../../lib/videoFind';
import { TextArrow } from '../../components/TextArrow';

// ---------- Scripted vs Vox pop: one stage, two worlds, a divider you can drag. ----------

const SCRIPTED = ['Feels scripted', 'Reads as an ad', 'Gets scrolled past'];
const VOXPOP = ['Real strangers, never AI or paid actors', 'Feels like a conversation', 'Built to stop the scroll'];

/** The real reels on the vox pop side. The middle one, cut in half by the divider at rest, is the one that comes alive: the hero's own video, from the library. */
const REACTIONS = [
  { still: STILLS.streetTrio, live: false },
  { still: STILLS.fyndflow, live: true },
  { still: STILLS.streetCorner, live: false },
];

/** The middle photo's video: the hero poster's own reel (heroVideo, by HERO.brand), as its bounded preview (V2-SPEC 3.4), one video on the page at a time. */
function LivePhoto({ video, playing, position, src }: { video: Video | undefined; playing: boolean; position?: string; src: string }) {
  const box = useRef<HTMLDivElement>(null);
  const pv = usePreview(video, { mode: 'active', active: playing, root: box });
  return (
    // (hover7) A hover plays it too, wherever the divider rests (usePreview's 'active' mode takes a hover).
    <div ref={box} className="vs-photo" data-playing={pv.playing ? '' : undefined} {...pv.bind}>
      <img src={src} alt="" loading="lazy" draggable={false} style={{ objectPosition: position }} />
      {pv.node}
    </div>
  );
}

type Stop = 'scripted' | 'both' | 'voxpop';

const PHONE_QUERY = '(max-width: 734px)';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function subscribePhone(onChange: () => void) {
  const mq = matchMedia(PHONE_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

const useIsPhone = () =>
  useSyncExternalStore(
    subscribePhone,
    () => matchMedia(PHONE_QUERY).matches,
    () => false,
  );

/** How far from the stage's edge the divider stops, so the handle is always there to grab and a sliver of the other side stays in view. */
const edgeOf = (width: number) => (width < 735 ? 24 : 40) / width;

const nameOf = (v: number) => (v < 0.12 ? 'Scripted content only' : v > 0.88 ? 'Vox pop only' : v < 0.42 ? 'More scripted content than vox pop' : v > 0.58 ? 'More vox pop than scripted content' : 'Half scripted content, half vox pop');

/** Three stills of the same nothing: a product on a plain ground, a line of copy, a button. Drawn, because no real client's work belongs on this side. */
function AdPanel({ kind }: { kind: 0 | 1 | 2 }) {
  return (
    <div className="vs-ad">
      <span className="vs-ad-tag">Sponsored</span>
      <span className="vs-ad-product" data-kind={kind} />
      <span className="vs-ad-lines">
        <i />
        <i />
      </span>
      <span className="vs-ad-btn">Shop now</span>
    </div>
  );
}

function Compare() {
  const phone = useIsPhone();
  const ok = useMotionOk();
  const stageRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const bolu = useRef<CharacterHandle>(null);
  const tiko = useRef<CharacterHandle>(null);
  const running = useRunning(stageRef);
  const cast = useCastLine();
  const { data: library } = useVideos();
  const heroVideo = findHeroVideo(library, HERO.brand);

  // On a phone the two worlds cannot sit side by side, so it opens on Scripted and wipes across once: the argument, made by moving. Still, it opens on the answer.
  const [start] = useState(() => (typeof matchMedia === 'function' && matchMedia(PHONE_QUERY).matches ? (motionOk() ? 0.08 : 0.92) : 0.5));
  const pos = useSpring(start, spring.smooth);
  const [segment, setSegment] = useState<Stop>(start > 0.75 ? 'voxpop' : start < 0.25 ? 'scripted' : 'both');
  // The reel only plays once someone has asked to see this side. It is a real download, so nothing fetches it on arrival.
  const [asked, setAsked] = useState(false);

  const touched = useRef(false);
  const drag = useRef<{ id: number; left: number; width: number } | null>(null);
  const lastSide = useRef<Stop>(segment);

  const paint = (value: number) => {
    const v = clamp01(value);
    // Transform only: the mask slides one way and its contents slide back, so the edge moves and the picture does not.
    const shift = (1 - v) * 100;
    if (maskRef.current) maskRef.current.style.transform = `translate3d(${shift}%,0,0)`;
    if (innerRef.current) innerRef.current.style.transform = `translate3d(${-shift}%,0,0)`;
    if (dividerRef.current) dividerRef.current.style.transform = `translate3d(${shift}%,0,0)`;
    const range = rangeRef.current;
    if (range) {
      const next = String(Math.round(v * 100));
      if (range.value !== next) range.value = next;
      const text = nameOf(v);
      if (range.getAttribute('aria-valuetext') !== text) range.setAttribute('aria-valuetext', text);
    }
  };
  useMotionValueEvent(pos, 'change', paint);
  // Each side speaks once, the first time it passes 60% of the slider: Tiko, asleep, for the scripted side; Bolu for vox pop.
  useMotionValueEvent(pos, 'change', (v) => {
    if (!touched.current) return;
    if (v >= 0.6) void cast.say('whyKreators.voxpop', { by: bolu.current });
    else if (v <= 0.4) void cast.say('whyKreators.scripted', { by: tiko.current, expression: null });
  });
  // Painted once by hand so the stage is right before the first spring frame, and again if the page is reopened with a value already set.
  useEffect(() => paint(pos.get()), [pos]);

  const width = () => stageRef.current?.clientWidth ?? 1260;
  const edge = () => edgeOf(width());
  const nearest = (v: number): Stop => (phone ? (v < 0.5 ? 'scripted' : 'voxpop') : v < 0.33 ? 'scripted' : v > 0.67 ? 'voxpop' : 'both');
  const go = (v: number) => {
    if (motionOk()) pos.set(v);
    else pos.jump(v);
  };

  // One reaction per crossing: only when the choice actually changes side, and only for a person's own move.
  const reactTo = (next: Stop) => {
    if (next === lastSide.current) return;
    lastSide.current = next;
    if (next === 'voxpop') bolu.current?.play('hop', { small: true, source: 'tap' });
  };

  const choose = (next: Stop) => {
    touched.current = true;
    setAsked((a) => a || next === 'voxpop');
    setSegment(next);
    reactTo(next);
    const e = edge();
    go(next === 'scripted' ? e : next === 'voxpop' ? 1 - e : 0.5);
  };

  // Arrival: one small move that says "this moves", then nothing.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let timer = 0;
    const stop = whenSeen(el, () => {
      timer = window.setTimeout(() => {
        bolu.current?.setExpression('celebrating', { hold: 1800 });
        if (!motionOk() || touched.current) return;
        if (matchMedia(PHONE_QUERY).matches) {
          pos.set(1 - edge());
          setSegment('voxpop');
          lastSide.current = 'voxpop';
        } else {
          pos.set(0.56);
          timer = window.setTimeout(() => {
            if (!touched.current) pos.set(0.5);
          }, 420);
        }
      }, 450);
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
    // Runs once for the stage; pos is stable and edge reads the live width.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);

  // Crossing the phone breakpoint with "Both" selected: Both does not exist on a phone.
  useEffect(() => {
    if (phone && segment === 'both') choose(pos.get() < 0.5 ? 'scripted' : 'voxpop');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone]);

  const valueAt = (clientX: number, d: { left: number; width: number }) => {
    const e = edgeOf(d.width);
    return Math.max(e, Math.min(1 - e, 1 - (clientX - d.left) / d.width));
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    drag.current = { id: e.pointerId, left: rect.left, width: rect.width };
    e.currentTarget.setPointerCapture(e.pointerId);
    touched.current = true;
    e.currentTarget.dataset.drag = '';
    // A mouse press lands the divider where you pressed. A finger waits for movement, so a thumb that is scrolling the page does nothing.
    if (e.pointerType === 'mouse') {
      const v = valueAt(e.clientX, drag.current);
      go(v);
      settle(v);
    }
  };

  const settle = (v: number) => {
    const next = nearest(v);
    setSegment(next);
    setAsked((a) => a || next === 'voxpop');
    reactTo(next);
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const v = valueAt(e.clientX, d);
    pos.jump(v);
    settle(v);
  };

  const onEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.drag;
    if (e.type === 'pointercancel') return;
    // Near a resting place it settles there, so the three stops feel like detents.
    const v = pos.get();
    const inset = edgeOf(d.width);
    const snap = Math.abs(v - 0.5) < 0.06 && !phone ? 0.5 : v < inset + 0.12 ? inset : v > 1 - inset - 0.12 ? 1 - inset : null;
    if (snap !== null) go(snap);
  };

  const onRange = (e: ChangeEvent<HTMLInputElement>) => {
    touched.current = true;
    const inset = edge();
    const v = Math.max(inset, Math.min(1 - inset, Number(e.target.value) / 100));
    go(v);
    settle(v);
  };

  // Not on a phone, where this frame is not shown; usePreview adds the device rules (fine pointer, no Save-Data) and the one-video token.
  const playing = asked && !phone && segment === 'voxpop' && ok && running;

  const options = phone
    ? ([
        { value: 'scripted', label: 'Scripted' },
        { value: 'voxpop', label: 'Vox pop' },
      ] as const)
    : ([
        { value: 'scripted', label: 'Scripted' },
        { value: 'both', label: 'Both' },
        { value: 'voxpop', label: 'Vox pop' },
      ] as const);

  return (
    <div className="vs">
      <h2 className="sr-only">Scripted content compared with vox pop</h2>
      <Segment label="Choose what to compare" options={[...options]} value={segment} onChange={choose} className="vs-segment" />
      <div ref={stageRef} className="vs-stage" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onEnd} onPointerCancel={onEnd}>
        {/* Scripted: the layer underneath. */}
        <div className="vs-world" data-world="scripted">
          <div className="vs-frames" aria-hidden>
            <AdPanel kind={0} />
            <AdPanel kind={1} />
            <AdPanel kind={2} />
          </div>
          <span className="vs-fade" aria-hidden />
          <div className="vs-copy">
            <div className="vs-copy-head">
              <h3 className="vs-title">Scripted content</h3>
              <Character ref={tiko} who="tiko" size={88} expression="sleepy" track={false} className="vs-cast">
                <CastBubble {...cast.bubble('whyKreators.scripted')} side="end" />
              </Character>
            </div>
            <ul className="vs-list">
              {SCRIPTED.map((x) => (
                <li key={x}>
                  <span className="vs-mark" aria-hidden>
                    <X className="size-4" strokeWidth={2.5} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Vox pop: a window over the stage. The mask slides, its contents counter-slide. */}
        <div ref={maskRef} className="vs-mask">
          <div ref={innerRef} className="vs-world" data-world="voxpop">
            <div className="vs-frames" aria-hidden>
              {REACTIONS.map((r) =>
                r.live ? (
                  <LivePhoto key={r.still.src} video={heroVideo} playing={playing} position={r.still.position} src={r.still.src} />
                ) : (
                  <div key={r.still.src} className="vs-photo">
                    <img src={r.still.src} alt="" loading="lazy" draggable={false} style={{ objectPosition: r.still.position }} />
                  </div>
                ),
              )}
            </div>
            <span className="scrim vs-scrim" aria-hidden />
            <div className="vs-copy">
              <div className="vs-copy-head">
                <h3 className="vs-title">Vox pop by {SITE.name}</h3>
                <Character ref={bolu} who="bolu" size={88} onDark className="vs-cast">
                  <CastBubble {...cast.bubble('whyKreators.voxpop')} side="end" />
                </Character>
              </div>
              <ul className="vs-list">
                {VOXPOP.map((x) => (
                  <li key={x}>
                    <span className="vs-mark" aria-hidden>
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div ref={dividerRef} className="vs-divider">
          <span className="vs-line" aria-hidden />
          <input ref={rangeRef} type="range" className="vs-range" min={0} max={100} step={5} defaultValue={Math.round(start * 100)} aria-label="Compare scripted content and vox pop. Higher shows more vox pop." aria-valuetext={nameOf(start)} onChange={onRange} />
          <span className="vs-knob" aria-hidden>
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>
      </div>
      <p className="vs-hint small text-muted" aria-hidden>
        Drag across to compare
      </p>
    </div>
  );
}

// ---------- The process: an editing timeline that crosses once (M9), the five journey steps, each with its character standing above its clip. ----------

const STEP_CAST: CastId[] = ['sochu', 'bolu', 'sochu', 'sochu', 'gola'];
const TIMELINE: TimelineStep[] = JOURNEY.map((s, i) => ({ ...s, who: STEP_CAST[i] }));

/** The five, still, at 56 px: no bubbles here, the cast just stands over the work it does. */
function StepCast() {
  return (
    <div className="wk-cast" aria-hidden>
      {STEP_CAST.map((who, i) => (
        <span key={i} className="wk-cast-slot">
          <Character who={who} size={56} still />
        </span>
      ))}
    </div>
  );
}

// ---------- Why brands pick Kreators.Army: six reasons, each a fact the site states elsewhere (content.ts), never a new claim. ----------

/** "5 videos for ₹50,000, 10 for ₹85,000 or 20 for ₹1,50,000", from PACKAGES, so a price change follows. */
const PRICE_PARTS = PACKAGES.map((p, i) => `${i === 0 ? `${p.videos} videos` : p.videos} for ${formatInr(p.fee)}`);
const PRICE_LINE = `${PRICE_PARTS.slice(0, -1).join(', ')} or ${PRICE_PARTS[PRICE_PARTS.length - 1]}`;

const REASONS: { Glyph: LucideIcon; title: string; body: string; link?: { label: string; to: string } }[] = [
  { Glyph: IndianRupee, title: 'Prices on the website', body: `${PRICE_LINE}. GST extra.`, link: { label: 'See pricing', to: '/pricing' } },
  // (founder answers 2026-12-01) The trial's days count from the scope confirmation; a batch is BATCH_DAYS.
  { Glyph: Eye, title: 'A free trial first', body: `A free trial on your own brand before you buy a package: usually 1 to 3 videos, ready ${TRIAL_DAYS} ${TRIAL_FROM}.`, link: { label: 'How the trial works', to: '/trial' } },
  { Glyph: Users, title: 'One team does it all', body: 'We plan the questions, pick and approach the people, run the interviews, film with pro framing and sound, and edit for the feed.' },
  { Glyph: CalendarClock, title: 'One planned batch', body: `We make your videos in one planned cycle, usually ${BATCH_DAYS}, with check-ins where useful.` },
  { Glyph: Shuffle, title: 'Variety by design', body: 'Eleven ways to set up a moment, and we take care not to repeat a question in a batch.', link: { label: 'How we work', to: '/how-we-work' } },
  { Glyph: BadgeCheck, title: 'Yours to post', body: `${FACTS.rightsPass} Use the videos on your own brand channels, on the terms of your signed agreement.` },
];

function Reasons() {
  return (
    <section className="section wk-why" aria-labelledby="wk-why-h">
      <div className="wrap">
        <Reveal variant="rise" className="wk-why-head">
          <h2 id="wk-why-h" className="h2">
            Why brands pick {SITE.name}
          </h2>
          <p className="lead">Prices on the website, a free trial on your brand first, and one team from the question to the final cut.</p>
        </Reveal>
        <ol className="wk-why-grid">
          {REASONS.map(({ Glyph, title, body, link }, i) => (
            <Reveal key={title} as="li" className="plate wk-why-tile" i={i % 3}>
              <span className="wk-why-glyph" aria-hidden>
                <Glyph className="size-6" strokeWidth={1.6} />
              </span>
              <h3 className="h4">{title}</h3>
              <p className="wk-why-body">{body}</p>
              {link && (
                <Link to={link.to} className="wk-why-link">
                  {link.label}
                  <TextArrow />
                </Link>
              )}
            </Reveal>
          ))}
        </ol>
        {/* (KA-31) The long comparison, for buyers weighing formats. Its own title as the link. */}
        <p className="wk-why-foot">
          <Link to="/blog/vox-pop-vs-ugc" className="wk-why-link">
            Vox pop vs UGC vs testimonials: which should you use?
            <TextArrow />
          </Link>
        </p>
      </div>
    </section>
  );
}

// ---------- (growth3 CORE-14) Where cheap vox pop goes wrong: four failure modes, each answered by a fact the site states elsewhere. ----------

const FAILS: { title: string; body: string }[] = [
  {
    // (founder answers 2026-12-01) FACTS.consent now says the consent covers use in ads, which is this card's point; the rights line follows it.
    title: "Footage you can't use",
    body: `If people didn't agree to be filmed, you can't use the video with confidence, least of all in an ad. With us, ${FACTS.consent.charAt(0).toLowerCase()}${FACTS.consent.slice(1)} ${FACTS.rightsPass}`,
  },
  { title: 'Answers that sound planted', body: 'People notice when an answer was set up. We plan the questions and never script the answers.' },
  {
    title: 'One lucky video',
    body: 'One good video can be luck. A good batch needs a plan. Every video starts from your brief and one of eleven ways to set up a moment, so each one tries a different idea.',
  },
  {
    title: 'The in-house saving',
    body: 'Doing it yourself looks cheap: a phone and a free afternoon. Then come questions that fall flat, dozens of people who say no, and hours of footage to cut. Our team does all of it, at a price per video shown on our pricing page.',
  },
];

function Fails() {
  const phone = usePhone();
  return (
    <div className="wrap wk-fail-block">
      <Reveal variant="rise">
        <h3 className="h3">Where cheap vox pop goes wrong</h3>
      </Reveal>
      <ul className="wk-fails" aria-label="Where cheap vox pop goes wrong" {...railStop(phone)}>
        {FAILS.map((f, i) => (
          <Reveal key={f.title} as="li" i={i % 2} className="plate wk-fail">
            <h4 className="h4">{f.title}</h4>
            <p className="wk-fail-body">{linkFacts(f.body)}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

function Figures({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <dl className={`wk-figures${className ? ` ${className}` : ''}`}>
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>
            <RollNumber value={s.end} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

// ---------- The page ----------

export default function WhyKreators() {
  return (
    <>
      <Seo
        title="Why brands pick us for vox pop"
        description="Real strangers, never AI or paid actors. Prices on the website, a free trial on your brand first, and one team from the question to the final cut."
      />

      <section className="wk-top">
        <div className="ground" aria-hidden />
        <div className="wrap wk-top-in">
          <HeroCopy
            eyebrow="Why Kreators"
            titleClass="display"
            title={
              <>
                We take it to the <span className="g-word">street</span>
              </>
            }
            lead="Scripted creator videos are starting to look the same. So we go the other way: real strangers, real answers, and nothing read from a script."
          />
          <Compare />
        </div>
      </section>

      <Reasons />

      {/* (growth3 CORE-14) The format got copied: the look is easy, the work is not. Then the four ways it goes wrong. (CORE-15a) What we have
          made sits under the results, as its own row; IMPACT is unchanged. */}
      <section className="section wk-case">
        <div className="wrap wk-case-in">
          <SectionHead
            center={false}
            eyebrow="Not another editing agency"
            title="Easy to copy the look. Hard to copy the work."
            lead="Street interviews are everywhere now. Agencies sell them, creator shops sell them, and anyone with a phone and a mic can shoot one. Look past the mic, though, and four things decide whether a vox pop works: the question, the people you pick, whether they agreed to be filmed, and the edit."
          />
          <Reveal className="wk-case-side">
            <div className="wk-figs">
              <Figures stats={IMPACT} />
              <p className="wk-note">{RESULTS_NOTE.short}</p>
              <Figures stats={OUTPUT} className="wk-figures-out" />
            </div>
            <PrimaryCta />
          </Reveal>
        </div>
        <Fails />
      </section>

      <section className="band-alt section wk-process">
        <div className="wrap">
          <SectionHead center={false} title="One team, from brief to batch" lead="Our team handles the whole process, from the questions to the edit." />
        </div>
        <div className="wrap wk-timeline">
          <EditTimeline mode="reveal" tone="plate" steps={TIMELINE} label="From brief to batch, in five steps" scene={() => <StepCast />} />
        </div>
        <div className="wrap wk-team">
          {TEAM.map((s) => (
            <p key={s.label} className="wk-team-item">
              <b>
                {s.end}
                {s.suffix}
              </b>{' '}
              {s.label.toLowerCase()}
            </p>
          ))}
        </div>
      </section>

      {/* (growth3 CORE-16) Every setting we film: the format pages, after the process. (gate) Not another "One team" heading. */}
      <section className="section wk-formats">
        <div className="wrap">
          <SectionHead center={false} title="Street, founder, event or shop" lead="Wherever the people are, the same team plans, films and edits the videos." />
          <FormatRail />
        </div>
      </section>

      <section className="section wk-learned">
        <div className="wrap wk-learned-grid">
          <Reveal>
            <Tile tone="tiko" className="wk-quote">
            <h2 className="eyebrow wk-quote-eyebrow">What we've learned</h2>
            <blockquote className="wk-quote-text">
              <p>
                Great vox pop doesn't come from asking more questions, or from making every video look totally different. It comes from a clear goal, the right mechanism, good chats with
                real people, enough variety on the street and the best moments built into the&nbsp;edit.
              </p>
            </blockquote>
            <p className="wk-quote-who">From working with brands such as Hackdaily, CircleStore and others across consumer categories.</p>
            </Tile>
          </Reveal>
          {/* (growth3 CORE-15b) The craft behind the format, as a general truth of it: no counts. */}
          <Reveal>
            <Tile tone="bolu" className="wk-street">
              <h2 className="h3">A lot of a street shoot is hearing no</h2>
              <p className="wk-street-body">
                When you stop strangers, you get turned down, often, and in public. Knowing who to ask, how to open and when to move on only comes from doing it
                again and again. That's our anchors' job, so it never has to be yours.
              </p>
            </Tile>
          </Reveal>
        </div>
        {/* (growth3 CORE-16) The case studies themselves, in place of the footnote's link. */}
        <div className="wrap">
          <CaseStudyRail compact className="wk-cases" />
        </div>
      </section>

      {/* The page's one ask is the case's, beside the figures. What is included closes the page with a link to the prices, so the footer asks once (R35). */}
      <section className="section wk-inc-section">
        <div className="wrap wk-inc">
          <div className="wk-inc-head">
            <SectionHead center={false} title="Every package&nbsp;includes" lead="The same people and production in every package, whatever its size." />
            <Reveal>
              <Link to="/pricing" className="wk-inc-link">
                See pricing<TextArrow />
              </Link>
            </Reveal>
          </div>
          <PackageIncludes className="wk-inc-list" />
        </div>
      </section>
    </>
  );
}
