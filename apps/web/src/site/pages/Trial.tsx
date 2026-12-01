import { INTEGRATION_OPTIONS, MUST_HAVE_OPTIONS, OBJECTIVE_OPTIONS, type Video } from '@kreators/shared';
import { ArrowRight, DoorOpen, FileSignature, Frame, type LucideIcon } from 'lucide-react';
import { useMemo, useRef, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { BRAND_GUIDE_COVERS, BRAND_GUIDE_TITLE } from '../../components/brief/copy';
import { sayPatiently, useOnView } from '../../components/brief/onView';
import { CastBubble, useCastLine } from '../../components/chat';
import { FasterReply } from '../../components/FactText';
import { FaqItem } from '../../components/FaqItem';
import { VideoFrame } from '../../components/frames';
import { Street } from '../../components/street';
import { Cta, HeroCopy, PrimaryCta, Reveal, SectionHead, Seo } from '../../components/ui';
import { EditTimeline } from '../../components/visuals';
import { FACTS, HERO, PILOT_FOOTNOTE, PILOT_STEPS, TRIAL_DAYS, TRIAL_FAQ_SLUGS, TRIAL_FROM, TRIAL_TERMS_HREF, faqBySlug } from '../../lib/content';
import '../../styles/pages-f.css';
import { useVideos } from '../../lib/queries';
import { heroVideo } from '../../lib/videoFind';

// content §3.3; layout visual §2.3, V2-SPEC 5.4. The street under the hero with Bolu on its footpath; three plates; the brief's six cards with their
// options as display-only chips (labels from shared brief.ts, the same list the form and the inbox read); what trial videos may be used for, beside a
// decorative phone; and the seven pilot steps on the edit timeline. Each character says its line once, when its part of the page arrives.

/** (grpD13) Keeps "pre-production" on one line: at most widths the browser broke it at its hyphen ("pre- / production"). Text unchanged. */
function keepPre(s: string): ReactNode {
  return s.split('pre-production').flatMap((part, i) =>
    i
      ? [
          <span key={i} className="whitespace-nowrap">
            pre-production
          </span>,
          part,
        ]
      : [part],
  );
}

// ---------- Hero ----------

function Hero() {
  const root = useRef<HTMLElement>(null);
  const bolu = useRef<CharacterHandle>(null);
  const cast = useCastLine();
  // After the first paint has settled: the line arrives as a greeting, not with the page.
  useOnView(root, 0.4, () => void sayPatiently(() => cast.say('trial.hero', { by: bolu.current })), 900);
  return (
    <section ref={root} className="tr-hero" data-bubble-bounds="">
      <div className="ground" aria-hidden />
      <div className="wrap tr-hero-in">
        <HeroCopy
          eyebrow="The trial"
          title={
            <>
              See it on your <span className="g-word">own</span> brand, free
            </>
          }
          lead={`A short trial on your own brand, so you can judge the format before you buy a package. Most trials are 1 to 3 videos, ready ${TRIAL_DAYS} ${TRIAL_FROM}. It's free, and it doesn't commit you to anything.`}
        >
          <PrimaryCta size="lg" />
          <Cta to="#brief" kind="ghost" size="lg">
            What goes in the brief
          </Cta>
        </HeroCopy>
        <QuietLine />
      </div>
      <Street variant="band" className="tr-street">
        <span className="street-stand tr-bolu">
          <Character ref={bolu} who="bolu" size="var(--tr-bolu)" prop>
            <CastBubble {...cast.bubble('trial.hero')} side="end" />
          </Character>
        </span>
      </Street>
    </section>
  );
}

/** (founder answers 6 and 10) The quiet second way in, under the hero's actions: when we reply and (follow-up 2, 2026-11-30) the faster way, email or
 *  WhatsApp. The faster-reply line carries the WhatsApp link, so "Prefer WhatsApp? Message us." is folded into it. The primary action is unchanged. */
function QuietLine() {
  return (
    <p className="quiet-line">
      {FACTS.reply} <FasterReply />
    </p>
  );
}

// ---------- What the trial is ----------

/** (founder answers 2026-12-01) The trial's days count from the scope confirmation ("when scope is confirmed"), said in the first tile. */
const WHAT: { Glyph: LucideIcon; title: string; body: string }[] = [
  { Glyph: Frame, title: 'Free, and short', body: `Most trials are 1 to 3 videos on your own brand, usually ready ${TRIAL_DAYS} ${TRIAL_FROM}. The trial is free unless we agree otherwise in writing before it starts.` },
  // (v-site) "the scope", not "that scope": each tile is read on its own (a rail on phones), and the tile before it ends on the trial being free.
  { Glyph: FileSignature, title: 'Agreed in writing', body: "We confirm the scope in writing, so you know what you'll get and when the days start." },
  { Glyph: DoorOpen, title: 'No obligation either way', body: 'Nothing in the trial commits you, or us, to a package.' },
];

function WhatItIs() {
  return (
    <section className="section tr-what" aria-labelledby="tr-what-h">
      <div className="wrap">
        <h2 id="tr-what-h" className="eyebrow tr-what-h">
          What the trial is
        </h2>
        <ul className="tr-what-grid">
          {WHAT.map(({ Glyph, title, body }, i) => (
            <Reveal key={title} as="li" className="plate tr-what-tile" i={i}>
              <span className="tr-glyph" aria-hidden>
                <Glyph className="size-6" strokeWidth={1.6} />
              </span>
              <h3 className="h4">{title}</h3>
              <p className="tr-what-body">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------- The brief ----------

interface BriefCard {
  title: string;
  question: string;
  options?: readonly { value: string; label: string }[];
  guide?: boolean;
  /** (grpD13) A drawn, decorative stand-in for a free answer: a write-in field or the reference reels. */
  drawn?: 'write' | 'refs';
}

const BRIEF_CARDS: BriefCard[] = [
  { title: 'Objective', question: 'What are these videos mainly for?', options: OBJECTIVE_OPTIONS },
  { title: 'Brand integration', question: 'How much should the brand show?', options: INTEGRATION_OPTIONS },
  { title: 'Desired viewer response', question: 'After watching, what should people think, feel or do? (In your words.)', drawn: 'write' },
  { title: 'Non-negotiables', question: 'What must every video include?', options: MUST_HAVE_OPTIONS },
  { title: 'Brand guide', question: 'A simple guide to your brand, linked or attached.', guide: true },
  { title: 'References', question: '3 to 5 videos that best show the direction you want.', drawn: 'refs' },
];

function Brief() {
  const grid = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const sochu = useRef<CharacterHandle>(null);
  const gola = useRef<CharacterHandle>(null);
  const cast = useCastLine();
  useOnView(grid, 0.35, () => void sayPatiently(() => cast.say('trial.brief', { by: sochu.current })), 400);
  useOnView(note, 0.7, () => void sayPatiently(() => cast.say('trial.lock', { by: gola.current })), 300);

  return (
    <section id="brief" className="section band-alt tr-brief">
      <div className="wrap">
        <SectionHead
          title="The brief steers everything"
          lead="Please fill in the brief before the shoot. Every creative choice on the trial starts there. The request form walks you through it."
        />
        <div ref={grid} className="tr-brief-stage" data-bubble-bounds="">
          <span className="tr-sochu" aria-hidden>
            <Character ref={sochu} who="sochu" size="var(--tr-sochu)" expression="happy">
              <CastBubble {...cast.bubble('trial.brief')} side="end" />
            </Character>
          </span>
          <ol className="tr-brief-grid">
            {BRIEF_CARDS.map((c, i) => (
              <Reveal key={c.title} as="li" className="plate tr-card" i={i}>
                <span className="tr-card-n" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="h4 tr-card-title">{c.title}</h3>
                <p className="tr-card-q">{c.question}</p>
                {c.options && (
                  <ul className="tr-chips">
                    {c.options.map((o) => (
                      <li key={o.value} className="tr-chip">
                        {o.label}
                      </li>
                    ))}
                  </ul>
                )}
                {c.drawn === 'write' && (
                  <span className="tr-write" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                )}
                {c.drawn === 'refs' && (
                  <span className="tr-refs" aria-hidden>
                    {[0, 1, 2, 3, 4].map((n) => (
                      <i key={n} data-opt={n > 2 ? '' : undefined} />
                    ))}
                  </span>
                )}
                {c.guide && (
                  <details className="tr-guide">
                    <summary>
                      <span>{BRAND_GUIDE_TITLE}</span>
                      <span className="tr-guide-icon" aria-hidden />
                    </summary>
                    <ul className="tr-guide-list">
                      {BRAND_GUIDE_COVERS.map((g) => (
                        <li key={g.lead}>
                          <strong>{g.lead}</strong> {g.rest}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </Reveal>
            ))}
          </ol>
        </div>

        <div ref={note} className="tr-note-row" data-bubble-bounds="">
          <div className="plate tr-note" data-tone="gola">
            <div className="tr-note-copy">
              <h3 className="h3">Lock it before we film</h3>
              <p>
                Lock the creative direction, branding and must-haves before the shoot. New asks or changes after filming may need extra editing, changed
                deliverables, or a reshoot if they need footage we didn't film.
              </p>
            </div>
            <span className="tr-note-gola" aria-hidden>
              <Character ref={gola} who="gola" size="var(--tr-gola)" prop>
                <CastBubble {...cast.bubble('trial.lock')} side="end" />
              </Character>
            </span>
          </div>
        </div>
        <div className="tr-brief-cta">
          <PrimaryCta size="lg" />
        </div>
        {/* (KA-31) The long guide to the same brief, for anyone who wants it before they start. */}
        <p className="mt-4 flex justify-center text-center">
          <Link to="/blog/what-goes-in-a-vox-pop-brief" className="tr-link">
            What goes in a vox pop brief, with a template
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}

// ---------- Trial videos are for evaluation ----------

/** The decorative phone's picture: the hero poster (V2-SPEC 5.4), never a real library row. */
const SAMPLE = {
  id: 'trial-sample',
  title: '',
  brand: '',
  category: null,
  platform: null,
  aspect: 'vertical',
  views: 0,
  featured: false,
  streamUrl: null,
  fallbackUrl: null,
  embedUrl: null,
  posterUrl: HERO.poster,
  previewOk: false,
  previewUrl: null,
  durationMs: null,
  links: { instagram: null, youtube: null },
} as Video;

/** (founder answer 3) The short version; Terms section 4 keeps the full one, linked under the list. */
const RULES = ['Trial videos are for review only.', "They can't be posted or used in ads unless you buy a package.", "If we don't go ahead, they stay unused."];

/**
 * (hover7) The phone plays on hover like every video on the site: the poster's own reel (heroVideo, by HERO.brand), its stored clip only (pub8: a MEGA reel never
 * streams here; a bundled one may preview its own file). No clip: the poster stays. The frame stays the decorative sample (no brand, no links, no
 * player), so no real library row is presented as trial work.
 */
function useSample(): Video {
  const { data } = useVideos();
  const hero = heroVideo(data, HERO.brand);
  return useMemo(() => (hero ? { ...SAMPLE, source: hero.source, streamUrl: hero.streamUrl, previewOk: hero.previewOk, previewUrl: hero.previewUrl } : SAMPLE), [hero]);
}

function TrialContent() {
  const sample = useSample();
  const side = useRef<HTMLDivElement>(null);
  const tiko = useRef<CharacterHandle>(null);
  const cast = useCastLine();
  useOnView(side, 0.6, () => void sayPatiently(() => cast.say('trial.content', { by: tiko.current })), 300);
  return (
    <section id="trial-content" className="section tr-content">
      <div className="wrap tr-content-in">
        <div className="tr-content-copy">
          <SectionHead center={false} title="Trial videos are for a look, not a post" />
          <Reveal as="ul" className="tr-rules">
            {RULES.map((r, i) => (
              <li key={r} style={{ '--i': i } as CSSProperties}>
                {r}
              </li>
            ))}
          </Reveal>
          <p className="m-0">
            <Link to={TRIAL_TERMS_HREF} className="tr-link">
              The full terms for trial videos
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </div>
        <div ref={side} className="tr-content-side" data-bubble-bounds="">
          <VideoFrame video={sample} variant="phone" width="var(--tr-phone)" className="tr-phone" preview="hover">
            <span className="chip tr-eval">For evaluation</span>
          </VideoFrame>
          <span className="tr-tiko" aria-hidden>
            <Character ref={tiko} who="tiko" size="var(--tr-tiko)" prop>
              <CastBubble {...cast.bubble('trial.content')} side="start" />
            </Character>
          </span>
        </div>
      </div>
    </section>
  );
}

// ---------- (growth3 CORE-32) The trial's own questions, answered in place, single-open like /faq ----------

function TrialFaq() {
  const faqs = TRIAL_FAQ_SLUGS.flatMap((slug) => faqBySlug(slug) ?? []);
  if (!faqs.length) return null;
  return (
    <section className="section band-alt fmt-faq-section tr-faq" aria-labelledby="tr-faq-h">
      <div className="wrap fmt-faq">
        <Reveal variant="rise">
          <h2 id="tr-faq-h" className="h3">
            Trial questions
          </h2>
        </Reveal>
        <div className="qa-plate">
          {faqs.map((f) => (
            <FaqItem key={f.slug} faq={f} name="tr-faq" />
          ))}
        </div>
        <p className="fmt-faq-foot">
          <Link to="/faq#the-trial" className="tr-link">
            All questions
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}

// ---------- After the trial ----------

function After() {
  const box = useRef<HTMLDivElement>(null);
  const gola = useRef<CharacterHandle>(null);
  const cast = useCastLine();
  useOnView(box, 0.3, () => void sayPatiently(() => cast.say('trial.after', { by: gola.current })), 200);
  return (
    <section id="after" className="section band-dark tr-after">
      <div className="wrap">
        <SectionHead title="If you want to continue" lead="This is how a package runs, from your feedback to your batch." />
        <div ref={box} className="tr-after-tl">
          <EditTimeline
            mode="reveal"
            tone="plate"
            steps={PILOT_STEPS}
            label="After the trial"
            aside={
              <Character ref={gola} who="gola" size="var(--tr-aside)" onDark>
                <CastBubble {...cast.bubble('trial.after')} side="end" />
              </Character>
            }
          />
        </div>
        <p className="tr-footnote">{keepPre(PILOT_FOOTNOTE)}</p>
        <p className="tr-links">
          <Link to="/pricing" className="tr-link">
            See packages and pricing
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link to="/how-we-work" className="tr-link">
            How we work
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function Trial() {
  return (
    <div className="tr">
      <Seo
        title="Free vox pop trial video for your brand"
        description={`See vox pop on your own brand before you buy. The trial is free unless agreed otherwise in writing. Most are 1 to 3 videos, ready ${TRIAL_DAYS} ${TRIAL_FROM}.`}
      />
      <Hero />
      <WhatItIs />
      <Brief />
      <TrialContent />
      <TrialFaq />
      <After />
    </div>
  );
}
