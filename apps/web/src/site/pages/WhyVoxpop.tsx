import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble, useCastLine } from '../../components/chat';
import { Street } from '../../components/street';
import { Cta, HeroCopy, PrimaryCta, Reveal, SectionHead, Seo, whenSeen } from '../../components/ui';
import { TextArrow } from '../../components/TextArrow';
import { FOUNDER_QUOTE, STILLS, type Still } from '../../lib/content';
import { PlatformStrip } from '../home/Platforms';

// Editorial: left-aligned, photo-led (V2-SPEC 5.8, visual §2.8). The hero's right side is the street in a 28-radius plate with Bolu holding the mic out.
// The photos are the reels' own frames (507 wide), so every full-bleed band is made of several, side by side, at or near their real size.

// The band sits behind our own headline, so it uses frames whose burned-in title is only at the top, and `crop` (the share of the frame's height above
// the title's last line) keeps that title above the band at every width (pages-a.css).
const OPENING: Still[] = [STILLS.streetTrio, STILLS.streetCorner, STILLS.hostGroup];

/**
 * (KA-37) Why it works, in three explained reasons instead of six bare labels, each with the guide that goes deeper. Every sentence is one the site
 * already states (content.ts: FAQS what-is-voxpop-content and are-the-answers-scripted, WE_CANNOT, POSTS what-is-vox-pop-content, PACKAGE_INCLUDES).
 * The photos are frames in neither the band above nor the spread below, so no photo shows twice within a screen or two.
 */
const REASONS: { still: Still; title: string; body: string; guide: { label: string; to: string } }[] = [
  {
    still: STILLS.fyndflow,
    title: 'Real answers hold attention',
    body: "Nobody knows what a stranger will say next. That's what makes the format work.",
    guide: { label: 'Why vox pops work', to: '/blog/psychology-of-vox-pop' },
  },
  {
    still: STILLS.eightClub,
    title: 'Made for the feed',
    body: "Real people talking, cut vertical for Reels and Shorts. It looks like something from a friend's feed, not like an ad.",
    guide: { label: 'Where to post vox pop videos', to: '/blog/where-to-post-vox-pop-videos' },
  },
  {
    still: STILLS.anshMehra,
    title: 'Planned, never scripted',
    body: "We plan the objective, the questions, the setup and who we approach. We don't script what people say.",
    guide: { label: 'What is vox pop content?', to: '/blog/what-is-vox-pop-content' },
  },
];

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
      <Seo title="Why vox pop" description="Vox pop means voice of the people: real people on the street answering real questions, built into short videos for Reels, Shorts and other feeds." />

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
            lead="We film real people answering questions about what you sell. Their reactions are natural, so they feel more real than scripted ads."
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
            They skip ads. They stop for people.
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
                <span className="sr-only">People scroll past ads. But they stop when they see real people talking.</span>
                <span aria-hidden className="vp-thesis-text" style={{ '--words': 13 } as CSSProperties}>
                  {'People scroll past ads.'.split(' ').map((w, i) => (
                    <span key={i} className="scrub-word" style={{ '--w': i } as CSSProperties}>
                      {w}{' '}
                    </span>
                  ))}
                  <b>
                    {'But they stop when they see real people talking.'.split(' ').map((w, i, all) => (
                      <span key={i} className="scrub-word" style={{ '--w': i + 4 } as CSSProperties}>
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
            <Link to="/blog/vox-pop-vs-ugc" className="vp-reason-link">
              Vox pop vs UGC vs testimonials: which should you use?
              <TextArrow />
            </Link>
          </p>
        </div>
      </section>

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
