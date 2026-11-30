import type { Video } from '@kreators/shared';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble } from '../../components/chat';
import { HeroCopy, Reveal, Seo } from '../../components/ui';
import { FORMATS } from '../../lib/content';
import { FormatActions, FormatFaq, FormatIdeas, FormatTitle, Reel, useFormat, useLineOnView } from './FormatPage';

// A real shelf: three bays, with reels of different heights standing on one plank, and a label hanging off the edge of each bay.

const content = FORMATS.retail;

/** (KA-31) Where to go from here: the price, the trial, and the playbooks guide. The guide's title is shortened from its meta's ("Street interview
 *  marketing: 10 playbooks for D2C brands", which stays out of this chunk), so the link keeps to one line on a phone. */
const NEXT = [
  { to: '/pricing', label: 'See packages and pricing' },
  { to: '/trial', label: 'How the trial works' },
  { to: '/blog/street-interview-marketing-playbooks', label: 'Guide: 10 street interview playbooks' },
];

/** (founder answer 17) The product brands' case studies (lib/caseStudies.ts): facts from the library and the brands' own sites, no results. */
const CASES = [
  { to: '/case-studies/waxys', label: 'Waxys: home fragrance' },
  { to: '/case-studies/breadberry', label: 'BreadBerry: food and drink' },
  { to: '/case-studies/clotrio', label: 'Clotrio: apparel' },
];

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
            <p className="tr-links fmt-next">
              {NEXT.map((l) => (
                <Link key={l.to} to={l.to} className="tr-link">
                  {l.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              ))}
            </p>
            <h3 className="eyebrow mt-8 mb-0">Case studies</h3>
            <p className="tr-links fmt-next">
              {CASES.map((l) => (
                <Link key={l.to} to={l.to} className="tr-link">
                  {l.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      <FormatIdeas content={content} />

      <FormatFaq content={content} />

      {player.dialog}
    </>
  );
}
