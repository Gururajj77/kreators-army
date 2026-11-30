import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble, useCastLine } from '../../components/chat';
import { Street } from '../../components/street';
import { Cta, HeroCopy, PrimaryCta, Reveal, SectionHead, Seo, whenSeen } from '../../components/ui';
import { TextArrow } from '../../components/TextArrow';
import { FACTS, FOUNDER_QUOTE, STILLS, type Still } from '../../lib/content';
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

/**
 * (growth round 2) What the research says: four general findings about trust and ads, each opened and quoted on 2026-11-30 (CLAIMS.md section 9:
 * N01, N06, N03, N04), each with its source on the page. About ads and trust in general, never about our videos, and never beside a promise.
 */
const RESEARCH: { figure: string; text: string; source: string; url: string }[] = [
  {
    figure: '88%',
    text: 'trust recommendations from people they know more than any other channel. People trust people.',
    source: 'Nielsen, Trust in Advertising, 2021 (40,000+ people)',
    url: 'https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/',
  },
  {
    figure: '1.7 seconds',
    text: 'is about how long people spend with a post in a mobile feed. So the first moment of a video has to earn the rest.',
    source: 'Facebook IQ, 2016',
    url: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative',
  },
  {
    figure: 'AI ads',
    text: 'were spotted by most viewers, who found them more annoying, boring and confusing than other ads. Brain scans showed weaker memory activity, too.',
    source: 'NielsenIQ, 2024 (2,000+ people)',
    url: 'https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/',
  },
  {
    figure: 'Up to 89%',
    text: "of a digital ad's success comes from the creative, when the creative is strong. The video is the part you control.",
    source: 'Nielsen, 2017',
    url: 'https://www.nielsen.com/insights/2017/perspectives-want-a-successful-ad-get-creative/',
  },
];

function Research() {
  return (
    <section className="section band-alt vp-research-section" aria-labelledby="vp-research-h">
      <div className="wrap">
        <SectionHead center={false} title={<span id="vp-research-h">What the research says</span>} lead={`${FACTS.realPeople} Here is why that matters.`} />
        <ul className="vp-research">
          {RESEARCH.map((r, i) => (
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
        <p className="vp-research-note">These studies are about people and ads in general, not about our videos. How a video performs depends on many things, so we never promise views or sales.</p>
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

      <section className="section">
        <div className="wrap vp-feeds">
          <div className="vp-feeds-head">
            <SectionHead center={false} title="Made for every feed" />
            <Reveal className="vp-feeds-action">
              <Cta to="/video-library" kind="ghost" arrow>
                See the reactions
              </Cta>
            </Reveal>
          </div>
          <PlatformStrip className="vp-platforms" />
        </div>
      </section>
    </>
  );
}
