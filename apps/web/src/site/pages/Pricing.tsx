import { averagePerVideo, formatInr, quoteFee, type Quote } from '@kreators/shared';
import { ArrowRight, Minus, Plus, X } from 'lucide-react';
import { useId, useState, type ChangeEvent, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import { FasterReply } from '../../components/FactText';
import { AddOnRow, BatchStrip, PackageCards, PackageIncludes, PricingRules } from '../../components/Packages';
import { ChipRail } from '../../components/tabs';
import { PageHero, PrimaryCta, Reveal, RollNumber, SectionHead, Seo } from '../../components/ui';
import { ADD_ON, FACTS, LATE_PAYMENT, NOT_INCLUDED, PACKAGES, PACKAGE_SIZES, PAYMENT_STEPS, PILOT_FOOTNOTE, PRICING_FAQ_SLUGS, faqBySlug, quote } from '../../lib/content';
import '../../styles/pages-f.css';
import { railStop, usePhone } from '../home/phone';

// content §3.4 and §4; layout visual §2.4. (KA-32) The three packages come first; the calculator follows them, for any other number.
// Calm: no characters, no bubbles, no street (a price needs credibility, not company). The calculator follows
// content §4's rule exactly through shared quoteBatch: a price only for 5, 10 or 20 videos or 20 plus whole blocks of 5; every other number is quoted in
// writing, never estimated. Rupees in Indian digit grouping (formatInr). The result card's result is the page's only live region.

const SLIDER_MIN = 5;
const SLIDER_MAX = 60;
/** The field takes any whole number up to the brief's own limit (shared BRIEF_LIMITS.videos), so the form it hands over to always accepts it. */
const FIELD_MAX = 1000;
const BRANDS_MAX = 10;
const PICKS = ['5', '10', '20', '25', '30'] as const;
const FIRST = PACKAGES[0];
/** (KA-31) The cost guide, linked under the pricing questions. Its title as blog/posts/vox-pop-video-cost-india.meta.ts has it (the metas stay out of
 *  this chunk). */
const COST_GUIDE = { slug: 'vox-pop-video-cost-india', title: 'How much does a vox pop video cost in India?' };

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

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

function Stepper({
  id,
  label,
  value,
  field,
  min,
  max,
  less,
  more,
  onStep,
  onField,
  onBlur,
  describedBy,
}: {
  id: string;
  label: string;
  value: number;
  field: string;
  min: number;
  max: number;
  less: string;
  more: string;
  onStep: (n: number) => void;
  onField: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  describedBy?: string;
}) {
  return (
    <div className="calc-input">
      <label htmlFor={id} className="calc-label">
        {label}
      </label>
      <div className="calc-stepper">
        <button type="button" className="calc-step" aria-label={less} aria-controls={id} disabled={value <= min} onClick={() => onStep(value - 1)}>
          <Minus className="size-5" aria-hidden />
        </button>
        <input
          id={id}
          className="calc-field"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          maxLength={String(max).length}
          value={field}
          onChange={onField}
          onBlur={onBlur}
          aria-describedby={describedBy}
        />
        <button type="button" className="calc-step" aria-label={more} aria-controls={id} disabled={value >= max} onClick={() => onStep(value + 1)}>
          <Plus className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** "20 video package + 1 block of 5" for a quote made of blocks. */
const blocksLine = (blocks: number) => `${ADD_ON.after} video package + ${blocks} ${blocks === 1 ? 'block' : 'blocks'} of ${ADD_ON.blockOf}`;

function perVideoLine(q: Quote) {
  const avg = averagePerVideo(q);
  if (!avg) return null;
  return `${avg.approx ? 'about ' : ''}${formatInr(avg.amount)} per video`;
}

function Calculator() {
  const ids = useId();
  const [videos, setVideos] = useState(10);
  const [videosField, setVideosField] = useState('10');
  const [brands, setBrands] = useState(1);
  const [brandsField, setBrandsField] = useState('1');

  const q = quote(videos);
  const fee = quoteFee(q);
  const total = fee === null ? null : fee * brands;

  const setN = (n: number) => {
    const c = clamp(Math.round(n), 1, FIELD_MAX);
    setVideos(c);
    setVideosField(String(c));
  };
  const setB = (n: number) => {
    const c = clamp(Math.round(n), 1, BRANDS_MAX);
    setBrands(c);
    setBrandsField(String(c));
  };

  // The field owns its text while you type; the number behind it changes only for a whole number, so clearing it to type 25 never flashes another answer.
  const onVideosField = (e: ChangeEvent<HTMLInputElement>) => {
    const text = e.currentTarget.value.replace(/\D/g, '');
    setVideosField(text);
    if (text) setVideos(clamp(Number(text), 0, FIELD_MAX));
  };
  const onBrandsField = (e: ChangeEvent<HTMLInputElement>) => {
    const text = e.currentTarget.value.replace(/\D/g, '');
    setBrandsField(text);
    if (text && Number(text) >= 1) setBrands(clamp(Number(text), 1, BRANDS_MAX));
  };

  const snap = (n: number) => {
    const f = quoteFee(quote(n));
    return (
      <button key={n} type="button" className="calc-snap" onClick={() => setN(n)}>
        {n} videos · {f === null ? '' : formatInr(f)}
      </button>
    );
  };

  const pick = PICKS.find((p) => Number(p) === videos) ?? null;
  const helper = `${ids}-brands-help`;

  return (
    <div className="calc plate">
      <div className="calc-inputs">
        <Stepper
          id={`${ids}-videos`}
          label="How many videos?"
          value={videos}
          field={videosField}
          min={1}
          max={FIELD_MAX}
          less="Fewer videos"
          more="More videos"
          onStep={setN}
          onField={onVideosField}
          onBlur={() => setVideosField(String(videos))}
        />
        <div className="calc-range-row">
          <input
            className="calc-range"
            type="range"
            min={SLIDER_MIN}
            max={SLIDER_MAX}
            step={1}
            value={clamp(videos, SLIDER_MIN, SLIDER_MAX)}
            onChange={(e) => setN(Number(e.currentTarget.value))}
            aria-label="How many videos?"
            aria-valuetext={`${videos} videos`}
            style={{ '--fill': (clamp(videos, SLIDER_MIN, SLIDER_MAX) - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN) } as CSSProperties}
          />
          <span className="calc-range-ends" aria-hidden>
            <span>{SLIDER_MIN}</span>
            <span>{SLIDER_MAX}</span>
          </span>
        </div>
        <ChipRail
          mode="radio"
          label="Quick picks"
          options={PICKS.map((p) => ({ value: p, label: p }))}
          value={pick}
          onChange={(v) => setN(Number(v))}
          className="calc-picks"
        />
        <div className="calc-brands">
          <Stepper
            id={`${ids}-brands`}
            label="How many brands?"
            value={brands}
            field={brandsField}
            min={1}
            max={BRANDS_MAX}
            less="Fewer brands"
            more="More brands"
            onStep={setB}
            onField={onBrandsField}
            onBlur={() => setBrandsField(String(brands))}
            describedBy={helper}
          />
          <p id={helper} className="calc-help">
            One package covers one brand. This assumes the same number of videos for each.
          </p>
        </div>
      </div>

      <div className="calc-out">
        <div className="calc-result" data-kind={q.kind}>
          <div className="calc-live" aria-live="polite">
            {total !== null ? (
              <p className="calc-big">
                <RollNumber value={total} prefix="₹" countUp={false} pop />
              </p>
            ) : (
              <p className="calc-big calc-big-words">{q.kind === 'written' ? 'Quoted in writing' : `From ${FIRST.videos} videos`}</p>
            )}
            {fee !== null && brands > 1 && (
              <p className="calc-line calc-each">
                for {brands} brands ({formatInr(fee)} each)
              </p>
            )}
            {q.kind === 'package' && (
              <p className="calc-line">
                {PACKAGES.find((p) => p.videos === q.videos)?.name}&nbsp;· {perVideoLine(q)}
              </p>
            )}
            {q.kind === 'blocks' && (
              <>
                <p className="calc-line">
                  {blocksLine(q.blocks)}&nbsp;· {perVideoLine(q)}
                </p>
                <p className="calc-small">
                  Each extra block of {ADD_ON.blockOf} is {formatInr(ADD_ON.fee)} ({formatInr(ADD_ON.perVideo)} a video).
                </p>
              </>
            )}
            {q.kind === 'written' && <p className="calc-line">{q.videos} videos falls between our packages, so we quote it in writing before work begins.</p>}
            {q.kind === 'below' && <p className="calc-line">Packages start at {FIRST.videos} videos.</p>}
          </div>
          {q.kind === 'written' && <div className="calc-snaps">{[q.lower, q.upper].map(snap)}</div>}
          {q.kind === 'below' && <div className="calc-snaps">{snap(FIRST.videos)}</div>}
          <p className="calc-terms">+ GST where it applies · Paid in full before production · Usage rights on full payment</p>
          <PrimaryCta intent={{ videos, brands }} className="calc-cta" />
        </div>
        <BatchStrip quote={q} animate className="calc-strip" />
      </div>
    </div>
  );
}

/** (founder answer 10) "Questions about pricing?", when we reply (answer 6) and (follow-up 2, 2026-11-30) the faster way: email or WhatsApp. The
 *  faster-reply line carries the WhatsApp link, so answer 10's "Message us on WhatsApp" is folded into it. */
function PricingQuietLine() {
  return (
    <p className="quiet-line">
      Questions about pricing? {FACTS.reply} <FasterReply />
    </p>
  );
}

/**
 * (growth3 CORE-23) What you get, stated plainly before the full list: finished videos, not footage. Only what PACKAGES, PACKAGE_INCLUDES and
 * FACTS.rights already say. (gate) "Usage rights", not "Yours": the fact is the right to use the videos, not ownership. (Founder answers 2026-12-01,
 * "primary is vertical") The size tile names 9:16 as the main format; other sizes are asked about when we confirm the scope (FACTS.sizes, in the
 * line under the tiles). No other size or length is listed.
 */
const GET: { figure: string; line: string }[] = [
  { figure: PACKAGE_SIZES, line: 'finished videos for one brand, each with its own idea' },
  { figure: 'Vertical 9:16', line: 'our main format, with captions, made for Reels, Shorts and other short-form feeds' },
  { figure: 'Usage rights', line: 'to post and run as ads, once paid in full' },
];

/** FACTS.otherSizes (FACTS.sizes' second sentence, "Need another size? Ask when we confirm the scope."), under the tiles, so the size fact is said
 *  once. (v-site) Read from its own key, not sliced out of FACTS.sizes by a search string that a rewording would silently break. */
const OTHER_SIZES = FACTS.otherSizes;

function WhatYouGet() {
  const phone = usePhone();
  return (
    <section id="what-you-get" className="section pr-get" aria-labelledby="pr-get-h">
      <div className="wrap">
        {/* (founder answers 2026-12-01) The consent covers use in ads, so the lead says the footage is cleared for it (FACTS.consent; no release or
            minors detail, which is still unconfirmed). */}
        <SectionHead title={<span id="pr-get-h">What you get</span>} lead={`You get each video edited and ready to post. ${FACTS.consent}`} />
        <ul className="pr-get-tiles" aria-label="What you get" {...railStop(phone)}>
          {GET.map((g, i) => (
            <Reveal key={g.figure} as="li" i={i} className="plate pr-get-tile">
              <p className="pr-get-figure">{g.figure}</p>
              <p className="pr-get-line">{g.line}</p>
            </Reveal>
          ))}
        </ul>
        <p className="pr-get-foot">
          {OTHER_SIZES} Raw footage isn't included, and you can <a href="#not-included">see the full list</a> below.
        </p>
      </div>
    </section>
  );
}

/** (founder answers 7 and 8) What no package includes, beside what every package does. */
function NotIncluded() {
  return (
    <div id="not-included" className="not-inc">
      <h3 className="h3">Not included</h3>
      <ul className="not-inc-list">
        {NOT_INCLUDED.map((line) => (
          <li key={line}>
            <span className="not-inc-mark" aria-hidden>
              <X className="size-3.5" strokeWidth={2.6} />
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <p className="not-inc-foot">
        If your shoot needs any of these, we agree it with you before the shoot. {FACTS.where}
      </p>
    </div>
  );
}

/**
 * (founder answer 22) Market prices for context: ranges from sellers' own published prices, checked on 2026-11-30, with the kind of source named and
 * no firm named (the content rules). Sources, quotes and dates: .work/v2/blog/CLAIMS.md section 9. If a range can no longer be sourced, delete its row.
 */
const MARKET: { who: string; range: string; source: string }[] = [
  { who: 'Other vox pop studios', range: 'About ₹10,600 to ₹18,000 a video', source: "A studio's own price page and an agency's directory profile" },
  { who: 'Agencies making UGC videos', range: 'About ₹7,000 to ₹15,000 a video', source: "Two agencies' own price pages" },
  { who: 'UGC creators', range: 'About ₹800 to ₹25,000 a video, often 30 to 50% more to run it as an ad', source: 'A 2026 guide to UGC prices in India' },
];

function PriceContext() {
  const high = PACKAGES[0];
  const low = PACKAGES[2];
  return (
    <section className="section pr-context">
      <div className="wrap">
        <SectionHead
          title="What the market charges"
          lead="For context, these are ranges that sellers in India publish, checked in November 2026. None is a quote, and what each includes, GST or not, differs by seller."
        />
        <Reveal>
          <dl className="mkt">
            {MARKET.map((m) => (
              <div key={m.who} className="mkt-row">
                <dt>{m.who}</dt>
                <dd>
                  <span className="mkt-range">{m.range}</span>
                  <span className="mkt-source">Source: {m.source}</span>
                </dd>
              </div>
            ))}
            <div className="mkt-row mkt-us">
              <dt>Kreators.Army</dt>
              <dd>
                <span className="mkt-range">
                  {formatInr(high.perVideo)} down to {formatInr(low.perVideo)} a video, usage rights included on full payment, including ads
                </span>
                <span className="mkt-source">From our packages above. Beyond 20 videos, it's {formatInr(ADD_ON.perVideo)} a video.</span>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Payment() {
  return (
    <section id="payment" className="section pr-pay">
      <div className="wrap">
        <SectionHead eyebrow="How payment works" title="You pay before we start" />
        <Reveal as="ol" className="pr-track">
          {PAYMENT_STEPS.map((s, i) => (
            <li key={s} className="pr-track-step" style={{ '--i': i } as CSSProperties}>
              <span className="pr-track-n" aria-hidden>
                {i + 1}
              </span>
              <p className="pr-track-text">{keepPre(s)}</p>
            </li>
          ))}
        </Reveal>
        <div className="pr-pay-foot">
          <Reveal>
            <div className="plate pr-late" data-tone="ink">
              <h3 className="pr-late-title">{LATE_PAYMENT.title}</h3>
              <ul className="pr-late-list">
                {LATE_PAYMENT.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="pr-pay-lines">
            {/* (founder answers 2 and 4) No refunds; the pilot agreement keeps its delivery guarantee terms; the pilot is not a retainer. (Follow-ups 1
                and 2) Work after the pilot is always on a retainer: 3 months minimum, paid monthly at these prices, taxes extra. */}
            <p>{FACTS.refunds}</p>
            <p>{FACTS.pilot}</p>
            <p>{FACTS.retainerOnPricing}</p>
            {/* (founder answers 2026-12-01) PILOT_FOOTNOTE, built from BATCH_DAYS, instead of the same sentence typed again here. */}
            <p>{keepPre(PILOT_FOOTNOTE)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <div className="pr">
      <Seo
        title="Vox pop video pricing: packages from ₹50,000"
        description="Vox pop video packages: 5 videos for ₹50,000, 10 for ₹85,000 or 20 for ₹1,50,000. Each is for one brand and prepaid, with GST extra. A free trial comes first."
      />
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            You pay per <span className="g-word">package</span>, up front
          </>
        }
        lead="Choose 5, 10 or 20 videos for one brand. The more you order, the less each video costs, and you start with a free trial."
      />

      <section className="section pr-packages">
        <div className="wrap">
          <SectionHead title="Three packages" />
          <Reveal className="pr-packages-in">
            <PackageCards />
            <AddOnRow />
            <p className="pr-fine">All amounts are in Indian rupees (INR), and GST is extra where it applies.</p>
            {/* (founder answer 10) The two positioning lines, and the quiet second way in. The primary action is unchanged. */}
            <ul className="pr-promises">
              <li>{FACTS.realPeople}</li>
              <li>{FACTS.rights}</li>
            </ul>
            <PricingQuietLine />
          </Reveal>
        </div>
      </section>

      <section className="section band-alt pr-calc">
        <div className="wrap">
          {/* Two phrases that break between them first: on a phone "Work / out a batch" read badly. */}
          <SectionHead
            title={
              <>
                <span className="inline-block">Need a different number?</span> <span className="inline-block">Work out your batch</span>
              </>
            }
          />
          <Reveal className="pr-calc-in">
            <Calculator />
          </Reveal>
        </div>
      </section>

      <WhatYouGet />

      <section className="section band-alt pr-includes">
        <div className="wrap">
          <SectionHead title="Every package&nbsp;includes" />
          <Reveal className="pr-includes-in">
            <PackageIncludes />
          </Reveal>
          <NotIncluded />
        </div>
      </section>

      <PriceContext />

      <section className="section pr-rules">
        <div className="wrap">
          <SectionHead title="How the packages work" />
          <Reveal className="pr-rules-in">
            <PricingRules />
          </Reveal>
        </div>
      </section>

      <Payment />

      <section className="section band-alt pr-questions">
        <div className="wrap">
          <SectionHead title="Pricing questions" />
          <Reveal className="pr-questions-in">
            <ChipRail
              mode="links"
              label="Pricing questions"
              current={null}
              wrap
              links={PRICING_FAQ_SLUGS.flatMap((slug) => {
                const f = faqBySlug(slug);
                return f ? [{ to: `/faq/${slug}`, label: f.q }] : [];
              })}
            />
          </Reveal>
          {/* (KA-31) The long answer, as a guide. */}
          <p className="tr-links pr-guide">
            <Link to={`/blog/${COST_GUIDE.slug}`} className="tr-link">
              {COST_GUIDE.title}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
