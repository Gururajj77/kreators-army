import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble } from '../../components/chat';
import { StoryRing } from '../../components/frames';
import { HeroCopy, Reveal, SectionHead, Seo, Tile, TileBody } from '../../components/ui';
import { FACTS, FORMATS, LOCK_LIST, PACKAGE_INCLUDES } from '../../lib/content';
import { PhoneMore } from '../home/phone';
import { FormatActions, FormatCases, FormatFaq, FormatIdeas, FormatMeasure, FormatTitle, VideoDeck, useFormat, useLineOnView } from './FormatPage';
import { EVENT_ANGLES, EVENT_BRANDS, EVENT_CASES, EVENT_MEASURE, EVENT_SPLIT } from './formatCopy';

// A run of show: four beats down one spine. The spine fills as you scroll, from CSS alone, and just sits lit when animations are paused. Each filmed
// beat's video is a deck of posters (M8); Tiko hosts with the tally light on.
// (growth3 B-FMT, 2026-12-01) Their event page's order, our facts: the brands we've filmed at, the problem and who does what, where it fits, the
// run of show (now with the three angles back on the floor and a fourth beat, after the event), events we've filmed, how to tell if it worked,
// ideas and six questions. Copy: lib/content.ts FORMATS and FAQS, and formatCopy.ts for this page's blocks. On phones the lock list is one
// closed row, so the page stays short.

const content = FORMATS.events;

/** (KA-31) Where to go from here: the price, the trial, and the guide for brands that sell to businesses. The guide's title is shortened from its
 *  meta's ("Vox pop for B2B and SaaS: street interviews that fit"), which stays out of this chunk. */
const NEXT = [
  { to: '/pricing', label: 'See packages and pricing' },
  { to: '/trial', label: 'How the trial works' },
  { to: '/blog/vox-pop-for-b2b-brands', label: 'Guide: Vox pop for B2B and SaaS' },
];

const CUES = [
  { id: 'before-the-doors', name: 'Before the doors', job: 'Plan the questions' },
  { id: 'on-the-floor', name: 'On the floor', job: 'Interview people' },
  { id: 'the-recap', name: 'The recap', job: 'Edit the best reactions' },
  // (growth3 FMT-E4) Their fourth step, "put it to work": posting and ads. (Founder answers 2026-12-01) You or your agency run the ads (the split
  // above says so); we don't buy media.
  { id: 'after-the-event', name: 'After the event', job: 'Put the videos to work' },
];

/** A beat of the run of show. One without media (After the event) lets its words run the full width. */
function Beat({ id, name, lead, notes, children }: { id: string; name: string; lead: ReactNode; notes?: ReactNode; children?: ReactNode }) {
  return (
    <li id={id} className={`ev-beat${children ? '' : ' ev-beat-text'}`}>
      <span className="ev-dot" aria-hidden />
      <div className="ev-copy">
        <h3 className="h2">{name}</h3>
        <div className="lead ev-lead">{lead}</div>
        {notes && <div className="ev-notes">{notes}</div>}
      </div>
      {children && <div className="ev-media">{children}</div>}
    </li>
  );
}

function Note({ name, body }: { name: string; body: string }) {
  return (
    <div className="ev-note">
      <h4 className="label">{name}</h4>
      <p>{body}</p>
    </div>
  );
}

export default function Events() {
  const { picks, player, pending } = useFormat(content);
  const ansh = picks.find((v) => v.id === 'seed-ansh-mehra') ?? picks[0];
  const rode = picks.find((v) => v.id === 'seed-rode') ?? picks.find((v) => v !== ansh);

  // Camera up, tally light on, once, when the host arrives; then its line.
  const tiko = useRef<CharacterHandle>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const cast = useLineOnView('events.hero', tiko, sheet, 1100);
  useEffect(() => {
    tiko.current?.play('signature');
  }, []);

  return (
    <>
      <Seo title={content.eyebrow} description={content.metaDescription} />

      <section className="page-hero ev-hero" data-align="left">
        <div className="ground" aria-hidden />
        <div className="wrap ev-hero-in">
          <HeroCopy eyebrow={content.eyebrow} title={<FormatTitle content={content} />} lead={content.lead} titleClass="display-xl">
            <FormatActions content={content} />
          </HeroCopy>
          <div ref={sheet} className="ev-callsheet" data-bubble-bounds="">
            <Character ref={tiko} who="tiko" size="clamp(112px, 30vw, 150px)" prop className="ev-tiko">
              <CastBubble {...cast.bubble('events.hero')} side="start" />
            </Character>
            <nav className="plate ev-cues" aria-label="Run of show">
              {CUES.map((cue) => (
                <a key={cue.id} href={`#${cue.id}`} className="ev-cue">
                  <span className="ev-cue-dot" aria-hidden />
                  <span className="label">{cue.name}</span>
                  <span className="small ev-cue-job">{cue.job}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* (growth3 FMT-E5) The brands we've filmed at events: in the Trusted-by list, with event videos in the library. */}
      <section className="fmt-logos-section" aria-label="Brands we've filmed at events">
        <div className="wrap">
          <p className="fmt-logos">
            <span className="label">At events with</span>
            {EVENT_BRANDS.map((brand) => (
              <span key={brand} className="fmt-logo">
                <StoryRing brand={brand} size={32} decorative />
                {brand}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* (growth3 FMT-E1, E3) The problem, who does what, and where it fits. */}
      <section className="section fmt-w3 ev-why-section" aria-labelledby="ev-why-h">
        <div className="wrap fmt-block">
          <SectionHead center={false} title={<span id="ev-why-h">{content.whyTitle.join('')}</span>} lead={content.whyBody} />
          <dl className="fmt-split">
            {EVENT_SPLIT.map((row) => (
              <Reveal key={row.who} className="fmt-split-row">
                <dt className="label">{row.who}</dt>
                <dd>{row.does}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="fmt-fits">
            <h3 className="eyebrow m-0">{content.cardsTitle}</h3>
            <ul className="fmt-fits-list">
              {content.cards.map((card, i) => (
                <Reveal as="li" key={card.name} i={i} className="fmt-fit">
                  <h4 className="label">{card.name}</h4>
                  <p>{card.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ev-run-section">
        <div className="wrap">
          <SectionHead center={false} eyebrow="Run of show" title="From the doors to your feed" />
          <ol className="ev-run">
            <Beat id="before-the-doors" name="Before the doors" lead="We plan the questions before the doors open.">
              {/* (growth3 FMT-E9) Open on wider screens; one closed row on phones. */}
              <Tile tone="tiko" className="ev-sheet">
                <TileBody>
                  <PhoneMore
                    level={4}
                    titleClass="h4"
                    title={
                      <>
                        What we lock before each shoot<span className="fmt-count"> ({LOCK_LIST.length} points)</span>
                      </>
                    }
                  >
                    <ul className="ev-lock">
                      {LOCK_LIST.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </PhoneMore>
                </TileBody>
              </Tile>
            </Beat>

            <Beat
              id="on-the-floor"
              name="On the floor"
              lead="We talk to people where they already are: at the stall, in the queue, after the talk."
              notes={
                <>
                  {/* (growth3 FMT-E2) The three angles, put back. */}
                  <p className="eyebrow ev-notes-title">{EVENT_ANGLES.title}</p>
                  <ul className="fmt-angles">
                    {EVENT_ANGLES.items.map((a) => (
                      <li key={a.name}>
                        <h4 className="label">{a.name}</h4>
                        <p>{a.body}</p>
                      </li>
                    ))}
                  </ul>
                </>
              }
            >
              <VideoDeck video={ansh} others={picks} pending={pending} onOpen={player.open} />
            </Beat>

            <Beat
              id="the-recap"
              name="The recap"
              lead="We edit the best reactions for your feeds."
              notes={<Note name="What you get" body={PACKAGE_INCLUDES[8] ?? ''} />}
            >
              <VideoDeck video={rode} others={picks} pending={pending} onOpen={player.open} />
            </Beat>

            <Beat
              id="after-the-event"
              name="After the event"
              lead="Post them as Reels and Shorts, run them as ads, and use them to promote your next event."
              notes={<Note name="Usage rights" body={FACTS.rightsPass} />}
            />
          </ol>
          <p className="tr-links fmt-next ev-next">
            {NEXT.map((l) => (
              <Link key={l.to} to={l.to} className="tr-link">
                {l.label}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            ))}
          </p>
        </div>
      </section>

      <FormatCases id="events-weve-filmed" title={EVENT_CASES.title} lead={EVENT_CASES.lead} cases={EVENT_CASES.items} />

      <FormatMeasure id="how-to-judge" copy={EVENT_MEASURE} />

      <FormatIdeas content={content} />

      <FormatFaq content={content} />

      {player.dialog}
    </>
  );
}
