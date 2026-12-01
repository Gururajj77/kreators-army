import type { Video } from '@kreators/shared';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble } from '../../components/chat';
import { HeroCopy, Reveal, Seo } from '../../components/ui';
import { CASE_STUDIES, caseStudyPath } from '../../lib/caseStudies';
import { FORMATS } from '../../lib/content';
import { FormatActions, FormatCases, FormatFaq, FormatIdeas, FormatMeasure, FormatSteps, FormatTitle, Reel, useFormat, useLineOnView } from './FormatPage';
import { RETAIL_CASES, RETAIL_LINES, RETAIL_MEASURE, RETAIL_STEPS, type FormatCase } from './formatCopy';

// A real shelf: three bays, with reels of different heights standing on one plank, and a label hanging off the edge of each bay.
// (growth3 B-FMT, 2026-12-01) Their retail page's order, our facts: the shelf now carries the three jobs of a retail video (know it on sight, the
// first try, where to buy it), then why, from brief to shelf in four steps, three case-study cards, how to tell if it's working, ideas and six
// questions. Copy: lib/content.ts FORMATS and FAQS, and formatCopy.ts for this page's blocks. No retailer names, no sales figures, none of
// their numbers.

const content = FORMATS.retail;

/** (KA-31) Where to go from here: the price, the trial, and the playbooks guide. The guide's title is shortened from its meta's ("Street interview
 *  marketing: 10 playbooks for D2C brands", which stays out of this chunk), so the link keeps to one line on a phone. */
const NEXT = [
  { to: '/pricing', label: 'See packages and pricing' },
  { to: '/trial', label: 'How the trial works' },
  { to: '/blog/street-interview-marketing-playbooks', label: 'Guide: 10 street interview playbooks' },
];

/** (founder answer 17; growth3 FMT-R6) The product brands' case studies (lib/caseStudies.ts) as cards: "What we filmed" is each one's own summary,
 *  "Why it suits the format" is ours (formatCopy RETAIL_CASES). Facts from the library and the brands' own sites, no results. */
const CASES: FormatCase[] = RETAIL_CASES.slugs.flatMap((slug) => {
  const c = CASE_STUDIES.find((x) => x.slug === slug);
  return c ? [{ brand: c.brand, meta: c.category, filmed: c.summary, why: RETAIL_CASES.why[slug] ?? '', to: caseStudyPath(c) }] : [];
});

/** Which videos stand in which bay. Whatever is not live is filled from the rest of the format's list, so a bay is never bare. */
const BAYS = [['seed-circlestore-3'], ['seed-circlestore-1', 'seed-circlestore-2'], ['seed-waxys']];

function stockBays(picks: Video[]): Video[][] {
  const placed = new Set<string>();
  const bays = BAYS.map((ids) =>
    ids.flatMap((id) => {
      const video = picks.find((p) => p.id === id);
      if (video) placed.add(video.id);
      return video ?? [];
    }),
  );
  const spare = picks.filter((p) => !placed.has(p.id));
  return bays.map((videos, i) => (videos.length > 0 ? videos : spare.splice(0, (BAYS[i] as string[]).length)));
}

export default function Retail() {
  const { picks, player, pending } = useFormat(content);
  const bays = stockBays(picks);
  // Gola, at the shelf with the parcel, says its line once the shelf is in view.
  const gola = useRef<CharacterHandle>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const cast = useLineOnView('retail.shelf', gola, shelf, 700);

  return (
    <>
      <Seo title={content.eyebrow} description={content.metaDescription} />

      <section className="page-hero rt-hero" data-align="center">
        <div className="ground" aria-hidden />
        <div className="wrap">
          <HeroCopy eyebrow={content.eyebrow} title={<FormatTitle content={content} />} lead={content.lead} titleClass="display">
            <FormatActions content={content} />
          </HeroCopy>
        </div>
      </section>

      <section className="rt-shelf-section">
        <div className="wrap">
          <div ref={shelf} className="rt-shelf" data-bubble-bounds="">
            <h2 className="rt-shelf-title h4">{content.cardsTitle}</h2>
            <div className="rt-bays">
              {content.cards.map((card, i) => {
                const slots = BAYS[i] ?? [];
                const stock = bays[i] ?? [];
                return (
                  <div key={card.name} className="rt-bay" data-bay={i + 1}>
                    <div className="rt-stock">
                      {Array.from({ length: pending ? slots.length : Math.max(1, stock.length) }, (_, n) => (
                        <div key={n} className="rt-item" data-item={n + 1}>
                          <Reel video={stock[n]} pending={pending} onOpen={player.open} eager />
                        </div>
                      ))}
                      {i === 2 && (
                        <div className="rt-gola">
                          <Character ref={gola} who="gola" size="var(--rt-gola)" prop="parcel" expression="wink">
                            <CastBubble {...cast.bubble('retail.shelf')} side="end" />
                          </Character>
                        </div>
                      )}
                    </div>
                    <div className="rt-plank" aria-hidden />
                    <div className="rt-tag">
                      <h3 className="label">{card.name}</h3>
                      <p>{card.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap rt-why">
          <Reveal variant="rise">
            <h2 className="h2">{content.whyTitle.join('')}</h2>
          </Reveal>
          <Reveal>
            <p className="lead">{content.whyBody}</p>
            {/* (growth3 FMT-R7) How each video opens, and the plan for brands that sell in several places. (gate) The 1.7-second figure is said on
                /why-voxpop, Home and How we work, not here. */}
            <p className="fmt-source-line">{RETAIL_LINES.opening}</p>
            <p className="fmt-source-line">{RETAIL_LINES.places}</p>
            <p className="tr-links fmt-next">
              {NEXT.map((l) => (
                <Link key={l.to} to={l.to} className="tr-link">
                  {l.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      <FormatSteps id="from-brief-to-shelf" copy={RETAIL_STEPS} />

      <FormatCases id="case-studies" title={RETAIL_CASES.title} lead={RETAIL_CASES.lead} cases={CASES} />

      <FormatMeasure id="how-to-judge" copy={RETAIL_MEASURE} />

      <FormatIdeas content={content} />

      <FormatFaq content={content} />

      {player.dialog}
    </>
  );
}
