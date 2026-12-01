import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble, useCastLine } from '../../components/chat';
import { Street } from '../../components/street';
import { CaseStudyRail } from '../../components/CaseStudyRail';
import { Cta, HeroCopy, PrimaryCta, Reveal, SectionHead, Seo, whenSeen } from '../../components/ui';
import { TextArrow } from '../../components/TextArrow';
import { CLOSING, FACTS, FOUNDER_QUOTE, SOURCES, STILLS, type Still } from '../../lib/content';
import '../../styles/pages-f.css';
import { PlatformStrip } from '../home/Platforms';

// Editorial: left-aligned, photo-led (V2-SPEC 5.8, visual §2.8). The hero's right side is the street in a 28-radius plate with Bolu holding the mic out.
// The photos are the reels' own frames (507 wide), so every full-bleed band is made of several, side by side, at or near their real size.

// The band sits behind our own headline, so it uses frames whose burned-in title is only at the top, and `crop` (the share of the frame's height above
// the title's last line) keeps that title above the band at every width (pages-a.css).
const OPENING: Still[] = [STILLS.streetTrio, STILLS.streetCorner, STILLS.hostGroup];

/**
 * (KA-37) Why it works, in three explained reasons instead of six bare labels, each with the guide that goes deeper. (growth round 2) Each now adds one
 * general truth about the format, in our own words: viewers wait for the answer, a real person stands out among AI-made ads, several voices feel like
 * proof. None is a promise.
 * The photos are frames in neither the band above nor the spread below, so no photo shows twice within a screen or two.
 */
const REASONS: { still: Still; title: string; body: string; guide: { label: string; to: string } }[] = [
  {
    still: STILLS.fyndflow,
    title: 'Real answers hold attention',
    body: 'Nobody knows what a stranger will say next, so viewers stay to find out. A good question also gets them answering it in their heads.',
    guide: { label: 'Why vox pops work', to: '/blog/psychology-of-vox-pop' },
  },
  {
    still: STILLS.eightClub,
    title: 'Made for the feed',
    body: "Real people talking, cut vertical for Reels and Shorts. Feeds are filling up with AI-made ads, and a real person on a real street stands out.",
    guide: { label: 'Where to post vox pop videos', to: '/blog/where-to-post-vox-pop-videos' },
  },
  {
    still: STILLS.anshMehra,
    title: 'Planned, never scripted',
    body: "We plan the questions and who we approach. We don't script what people say. One answer is an opinion. Five strangers in one video start to feel like proof.",
    guide: { label: 'What is vox pop content?', to: '/blog/what-is-vox-pop-content' },
  },
];

/** The two-tone statement: the plain half, then the bold half. (growth round 2) Reworded so it no longer echoes a competitor's heading. */
const THESIS = ['Ads tell people what to think.', "A stranger's honest answer lets them decide for themselves."] as const;
const THESIS_WORDS = THESIS.join(' ').split(' ').length;

interface Finding {
  figure: string;
  text: string;
  source: string;
  url: string;
}

/**
 * (growth round 2) What the research says: general findings about trust and ads, each opened and quoted (CLAIMS.md section 9), each with its source on
 * the page. About ads and trust in general, never about our videos, and never beside a promise. (growth3 CORE-11) N01, N06, N04 and C06 (Motion's
 * Creative Benchmarks 2026, re-opened 2026-12-01: about 5% of 578,750 Meta creatives reached at least 10x their account's median spend), which ties
 * the research to variety: few ideas take off, so a batch tries many. N03 moved up to the skeptic section (SKEPTIC).
 */
const RESEARCH: Finding[] = [
  {
    figure: '88%',
    text: 'trust recommendations from people they know more than any other channel. People trust people.',
    source: `${SOURCES.trust.label} (40,000+ people)`,
    url: SOURCES.trust.url,
  },
  {
    figure: SOURCES.attention.figure,
    text: 'is about how long people spend with a post in a mobile feed. So the first moment of a video has to earn the rest.',
    source: SOURCES.attention.label,
    url: SOURCES.attention.url,
  },
  {
    figure: 'Up to 89%',
    text: "of a digital ad's success comes from the creative, when the creative is strong. The video is the part you control.",
    source: 'Nielsen, 2017',
    url: 'https://www.nielsen.com/insights/2017/perspectives-want-a-successful-ad-get-creative/',
  },
  {
    figure: 'About 1 in 20',
    text: 'Meta ads went on to get at least ten times the spend of a typical ad in its account, in a study of 578,750 ads. Few ideas take off, so it pays to try many different ones.',
    source: 'Motion, Creative Benchmarks 2026',
    url: 'https://runneth.com/library/research/creative-benchmarks-2026/winners-are-rare',
  },
];

/**
 * (growth3 CORE-10) Beside "Your customers have seen every kind of ad": C01, cited as CLAIMS.md C01 says (via The Next Web; canva.com does not open
 * to fetchers, and the sample's countries are not named), and N03, moved here from RESEARCH unchanged.
 */
const SKEPTIC: Finding[] = [
  {
    figure: '78%',
    text: 'of consumers said they prefer ads that people made.',
    source: "Canva's State of Marketing and AI report, 2026, as reported by The Next Web (3,547 consumers in seven countries)",
    url: 'https://thenextweb.com/news/canva-ai-marketing-consumer-trust-gap-report',
  },
  {
    figure: 'AI ads',
    text: 'Viewers spotted most of the AI-made ads they were shown, and found them more annoying, boring and confusing than other ads. Brain scans showed weaker memory activity, too.',
    source: 'NielsenIQ, 2024 (2,000+ people)',
    url: 'https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/',
  },
];

function Findings({ items, className }: { items: Finding[]; className?: string }) {
  return (
    <ul className={`vp-research${className ? ` ${className}` : ''}`}>
      {items.map((r, i) => (
        <Reveal key={r.figure} as="li" i={i % 2} className="plate vp-research-item">
          <p className="vp-research-figure">{r.figure}</p>
          <p className="vp-research-text">{r.text}</p>
          <p className="vp-research-source">
            Source:{' '}
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.source}
            </a>
          </p>
        </Reveal>
      ))}
    </ul>
  );
}

/** (growth3 gate, R-TAKE MUST-4) What the research adds up to, said plainly above the four findings: creative does most of the work, few ads ever pull
 *  ahead, so more copies of the same ad don't win belief. Our words; no heading or line of theirs, light edit or not. */
const RESEARCH_HEAD = {
  title: "More ads won't buy trust",
  lead: "The video is the part of an ad you control, and only about 1 in 20 ads ever pulls ahead. Making more copies of the same ad doesn't make people believe it. A stranger's honest answer is one of the few things people still take at face value, and every video in a batch tries a different idea.",
};

function Research() {
  return (
    <section className="section band-alt vp-research-section" aria-labelledby="vp-research-h">
      <div className="wrap">
        <SectionHead center={false} title={<span id="vp-research-h">{RESEARCH_HEAD.title}</span>} lead={RESEARCH_HEAD.lead} />
        <Findings items={RESEARCH} />
        <p className="vp-research-note">These studies are about people and ads in general, not about our videos. How a video performs depends on many things, so we never promise views or sales.</p>
      </div>
    </section>
  );
}

/** (growth3 CORE-10) The audience has learned to see through ads: the argument, in our words, beside two findings. */
function Skeptic() {
  return (
    <section className="section vp-skeptic-section" aria-labelledby="vp-skeptic-h">
      <div className="wrap vp-skeptic">
        <div className="vp-skeptic-copy">
          <SectionHead center={false} title={<span id="vp-skeptic-h">Your customers have seen every kind of ad</span>} />
          <Reveal as="p">
            First came the glossy studio ad, and people learned to skip it. Then creator videos, until viewers noticed the same script and a discount code in
            every one. Then influencers, with "paid partnership" under every post. Now AI can churn out a "homemade" ad in minutes.
          </Reveal>
          <Reveal as="p">
            So people trust less of what they see. A stranger answering a question on a real street is one of the few things that still reads as real.
          </Reveal>
        </div>
        <Findings items={SKEPTIC} />
      </div>
    </section>
  );
}

/** (growth3 CORE-12) Where it can be filmed: only the places our answers confirm, and the permission rule. */
const PLACES = ['On the street', 'At your launch or pop-up', 'At meetups and community nights', 'In your store', 'At your office'];

function WhereWeFilm() {
  return (
    <section className="section vp-where-section" aria-labelledby="vp-where-h">
      <div className="wrap vp-where">
        <SectionHead center={false} title={<span id="vp-where-h">Where we can film</span>} lead="Anywhere real people already are, if the place allows it." />
        <Reveal as="ul" className="vp-where-chips">
          {PLACES.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </Reveal>
        <p className="vp-where-line">
          {FACTS.where} Permits aren't part of the package, so the venue's permission comes first.{' '}
          <Link to="/faq/can-you-film-at-our-event-or-store">Can you film at our event, store or office?</Link>
        </p>
      </div>
    </section>
  );
}

/** Bolu on the street, mic out, says the band's line once the plate is in view. */
function StreetPlate() {
  const bolu = useRef<CharacterHandle>(null);
  const plate = useRef<HTMLDivElement>(null);
  const cast = useCastLine();
  const { say } = cast;
  useEffect(() => {
    const el = plate.current;
    if (!el) return;
    let t = 0;
    const stop = whenSeen(el, () => {
      t = window.setTimeout(() => void say('whyVoxpop.hero', { by: bolu.current }), 700);
    });
    return () => {
      stop();
      window.clearTimeout(t);
    };
  }, [say]);
  return (
    <div ref={plate} className="vp-street" data-bubble-bounds="">
      <Street variant="band" height="300px">
        <Character ref={bolu} who="bolu" size="clamp(112px, 12vw, 150px)" prop className="vp-bolu">
          <CastBubble {...cast.bubble('whyVoxpop.hero')} side="end" />
        </Character>
      </Street>
    </div>
  );
}

export default function WhyVoxpop() {
  return (
    <>
      <Seo
        title="Why vox pop videos work for brands"
        description="Why street interviews work: real people, honest answers, no script. What research says about trust, attention, AI-made ads and creative, with sources."
      />

      <section className="vp-cover">
        <div className="ground" aria-hidden />
        <div className="wrap vp-cover-in">
          <HeroCopy
            eyebrow="Why vox pop"
            titleClass="display-xl"
            title={
              <>
                The voice of the <span className="g-word">people</span>
              </>
            }
            lead="We film real people answering questions about what you sell. They aren't reading lines, so viewers believe them more than a scripted ad."
          >
            <PrimaryCta size="lg" />
          </HeroCopy>
          <StreetPlate />
        </div>
      </section>

      <section className="vp-band" aria-labelledby="vp-stop">
        <div className="vp-band-photos">
          {OPENING.map((p) => (
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" style={{ '--crop': p.crop } as CSSProperties} />
          ))}
        </div>
        <span className="scrim vp-band-scrim" aria-hidden />
        <div className="wrap vp-band-line">
          <h2 id="vp-stop" className="display">
            A real answer is hard to scroll past.
          </h2>
        </div>
      </section>

      <Skeptic />

      <section className="section">
        <div className="wrap vp-thesis">
          <SectionHead
            center={false}
            as="h2"
            className="vp-thesis-head"
            scrub
            title={
              <>
                <span className="sr-only">
                  {THESIS[0]} {THESIS[1]}
                </span>
                <span aria-hidden className="vp-thesis-text" style={{ '--words': THESIS_WORDS } as CSSProperties}>
                  {THESIS[0].split(' ').map((w, i) => (
                    <span key={i} className="scrub-word" style={{ '--w': i } as CSSProperties}>
                      {w}{' '}
                    </span>
                  ))}
                  <b>
                    {THESIS[1].split(' ').map((w, i, all) => (
                      <span key={i} className="scrub-word" style={{ '--w': i + THESIS[0].split(' ').length } as CSSProperties}>
                        {w}
                        {i < all.length - 1 ? ' ' : ''}
                      </span>
                    ))}
                  </b>
                </span>
              </>
            }
          />
        </div>
      </section>

      <section className="section vp-reasons-section" aria-label="Why it works">
        <div className="wrap">
          <ul className="vp-reasons">
            {REASONS.map((r, i) => (
              <Reveal as="li" key={r.title} i={i} className="vp-reason">
                <span className="vp-reason-photo">
                  <img src={r.still.src} alt="" loading="lazy" style={{ objectPosition: r.still.position }} />
                </span>
                <h3 className="h4">{r.title}</h3>
                <p className="vp-reason-body">{r.body}</p>
                <Link to={r.guide.to} className="vp-reason-link">
                  {r.guide.label}
                  <TextArrow />
                </Link>
              </Reveal>
            ))}
          </ul>
          <p className="vp-reasons-foot">
            Need a step-by-step demo or a tutorial? A creator video may do that job better.{' '}
            <Link to="/blog/vox-pop-vs-ugc" className="vp-reason-link">
              Vox pop vs UGC vs testimonials: which should you use?
              <TextArrow />
            </Link>
          </p>
        </div>
      </section>

      <Research />

      <section className="band-dark vp-spread">
        <div className="vp-spread-photo">
          <img src={STILLS.giftBox.src} alt={STILLS.giftBox.alt} loading="lazy" />
        </div>
        <div className="vp-spread-copy">
          <SectionHead className="vp-spread-head" center={false} size="h2" title="Best with a product in hand" lead="Vox pop works best for physical products. Real people can try yours and share honest reactions on camera." />
          <Reveal as="p" className="vp-spread-line">
            Your product can be part of the conversation. We just won't force a brand pitch onto a stranger.
          </Reveal>
        </div>
        <Reveal as="blockquote" className="vp-quote">
          <p>“{FOUNDER_QUOTE.quote}”</p>
          <footer>{FOUNDER_QUOTE.who}</footer>
        </Reveal>
      </section>

      <WhereWeFilm />

      {/* (growth3 CORE-13) The case studies before the feeds and the closing band. */}
      <section className="section vp-cases" aria-labelledby="vp-cases-h">
        <div className="wrap">
          <SectionHead
            center={false}
            title={<span id="vp-cases-h">Real brands, real streets</span>}
            lead="What we made for each brand, and the formats we used."
            action={
              <Cta to="/case-studies" kind="ghost" arrow>
                All case studies
              </Cta>
            }
          />
          <CaseStudyRail />
        </div>
      </section>

      <section className="section">
        <div className="wrap vp-feeds">
          <div className="vp-feeds-head">
            <SectionHead center={false} title="Made for every feed" />
            <Reveal className="vp-feeds-action">
              <Cta to="/video-library" kind="ghost" arrow>
                {CLOSING.secondary}
              </Cta>
            </Reveal>
          </div>
          <PlatformStrip className="vp-platforms" />
        </div>
      </section>
    </>
  );
}
