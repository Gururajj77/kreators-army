import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, type CSSProperties, type FocusEvent, type PointerEvent } from 'react';
import { Link } from 'react-router';
import { Character, type CastId, type CharacterHandle } from '../../cast';
import { CastBubble, useCastLine } from '../../components/chat';
import { Reveal, RollNumber, SectionHead, Tile } from '../../components/ui';
import { ARMY_SENTENCE, AUDIENCE_STAGES, CAST, SITE, SOURCES, TEAM, castById, type CastLineKey } from '../../lib/content';
import { useVideos } from '../../lib/queries';
import { ArmySentence } from './ArmySentence';
import { railStop, usePhone } from './phone';

// #about, Why us (V2-SPEC 5.2 row 3): the section's H2 (set as the eyebrow) and the two-tone statement under it with the word scrub (M12), the Army
// sentence stage (M2) when ARMY_SENTENCE is set, then the Meet the Army bento (id="features"): the copy tile, four army tiles (pointer toys, out of
// the tab order: A11Y-03), the team figures, and the mascots note under it.

const LEDE_INK = 'We build videos around real reactions.';
const LEDE_REST = 'Real strangers, never AI or paid actors. Natural chats, made for the feed. Planned to grab attention and hold it, never scripted.';

/** The statement's words for the scrub, numbered across both tones so the whole sentence brightens in one reading order. */
function Lede() {
  const ink = LEDE_INK.split(' ');
  const rest = LEDE_REST.split(' ');
  const word = (w: string, i: number) => (
    <span key={i} className="scrub-word" style={{ '--w': i } as CSSProperties}>
      {w}
    </span>
  );
  const spaced = (words: string[], offset: number) => words.flatMap((w, i) => (i === 0 ? [word(w, offset + i)] : [' ', word(w, offset + i)]));
  return (
    <>
      <span className="sr-only">
        {LEDE_INK} {LEDE_REST}
      </span>
      <span aria-hidden style={{ '--words': ink.length + rest.length } as CSSProperties}>
        <b>{spaced(ink, 0)}</b> {spaced(rest, ink.length)}
      </span>
    </>
  );
}

/**
 * A tile that plays: a tap or a hover plays the signature move, and the character says its line once, in the plate tone. (A11Y-03) Decorative, so it
 * stays out of the tab order and the accessibility tree: four of them cost keyboard users four stops on the way to the prices, and the names are in
 * the mascots note under the bento.
 */
function ArmyTile({ id, i, className }: { id: CastId; i: number; className: string }) {
  const actor = useRef<CharacterHandle>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const button = wrap.current?.querySelector('button');
    if (!button) return;
    button.tabIndex = -1;
    button.setAttribute('aria-hidden', 'true');
  }, []);
  const member = castById(id);
  const cast = useCastLine();
  const line = `home.army.${id}` as CastLineKey;
  const say = () => void cast.say(line, { by: actor.current, expression: null });

  const onEnter = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    actor.current?.play('signature', { source: 'hover' });
    say();
  };
  const onFocus = (e: FocusEvent<HTMLElement>) => {
    if (!e.target.matches(':focus-visible')) return;
    actor.current?.play('signature', { source: 'hover' });
    say();
  };

  return (
    <Reveal i={i} className={className}>
      <div
        ref={wrap}
        className="h-full"
        onPointerEnter={onEnter}
        onFocus={onFocus}
        onPointerDown={() => actor.current?.press(true)}
        onPointerUp={() => actor.current?.press(false)}
        onPointerLeave={() => actor.current?.press(false)}
        onPointerCancel={() => actor.current?.press(false)}
      >
        <Tile
          tone={id}
          onClick={() => {
            actor.current?.play('signature', { source: 'tap' });
            say();
          }}
          label={`${member.name}, ${member.role}. Plays their move.`}
          className="army-tile h-full"
        >
          <span className="army-words">
            <span className="h4">{member.name}</span>
            <span className="army-role">{member.role}</span>
          </span>
          <span className="army-stand">
            <Character ref={actor} who={id} size="var(--army-size)">
              <CastBubble {...cast.bubble(line)} side={id === 'sochu' || id === 'gola' ? 'end' : 'center'} />
            </Character>
          </span>
        </Tile>
      </div>
    </Reveal>
  );
}

/** The sources the stages rest on, once each, in the stages' order. */
const STAGE_SOURCES = [...new Set(AUDIENCE_STAGES.flatMap((s) => (s.source ? [s.source] : [])))].map((k) => SOURCES[k]);

/**
 * (growth3 CORE-04) The audience band: stop, believe, act. Plain plates in a row of three; a snap rail on phones (nothing in it is focusable, so the
 * row takes one Tab stop there). The research each stage rests on is named under the row, never as a promise.
 */
function Stages() {
  const phone = usePhone();
  return (
    <>
      <ol className="why-stages" aria-label="How a viewer gets from the feed to your product" {...railStop(phone)}>
        {AUDIENCE_STAGES.map((st, i) => (
          <Reveal key={st.name} as="li" i={i} className="why-stage">
            <Tile className="why-stage-card">
              <span className="why-stage-n" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="h3">{st.name}</h3>
              <p className="why-stage-body">{st.body}</p>
            </Tile>
          </Reveal>
        ))}
      </ol>
      <p className="why-sources">
        Sources:{' '}
        {STAGE_SOURCES.map((src, i) => (
          <span key={src.url}>
            {i > 0 && '; '}
            <a href={src.url} target="_blank" rel="noreferrer">
              {src.label}
            </a>
          </span>
        ))}
        .
      </p>
    </>
  );
}

const MASCOTS = CAST.map((c) => c.name)
  .join(', ')
  .replace(/, ([^,]*)$/, ' and $1');

export function WhyUs() {
  // (KA-38) A checkable line instead of a vague one: the live count, or no number while the library loads.
  const { data: videos } = useVideos();
  const count = videos?.length;
  return (
    <section id="about" className="band-alt why-section">
      <div className="section">
        <div className="wrap">
          {/* (KA-38) The statement is the paragraph under the H2, set as before (home.css .why-head). (growth3 CORE-04) The H2 is the band's line,
              and the section's old name is its eyebrow. The title is not a string, so the scrub leaves it whole. */}
          <SectionHead className="why-head" center={false} eyebrow={<>Why vox pop with {SITE.name}</>} title={<>People trust people. So we film people.</>} lead={<Lede />} scrub />
          <Stages />
        </div>

        {ARMY_SENTENCE && <ArmySentence />}

        <div className="wrap">
          {/* (r20bubbles) The bubbles' bounds: a line may leave its tile (home.css .army-tile), never the bento. */}
          <div id="features" className="why-bento" data-bubble-bounds="">
            <Reveal className="why-slot-copy">
              <Tile className="h-full">
                <div className="why-copy">
                  <span className="eyebrow">Meet the Army</span>
                  <h3 className="why-copy-title">One team, from the question to the final cut</h3>
                  <p className="why-copy-body">
                    Scripted creator videos are starting to look the same. No two street answers are the same. We take your question to real people and film how they react to
                    what you sell.
                  </p>
                  <p className="why-copy-foot">
                    <Link to="/video-library" className="why-copy-foot-link">
                      {count ? `See ${count} of our videos in the library.` : 'See our videos in the library.'}
                    </Link>
                  </p>
                  <Link to="/careers" className="why-copy-link">
                    Who makes the videos <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </Tile>
            </Reveal>
            <ArmyTile id="sochu" i={1} className="why-slot-sochu" />
            <ArmyTile id="tiko" i={2} className="why-slot-tiko" />
            <ArmyTile id="bolu" i={1} className="why-slot-bolu" />
            <ArmyTile id="gola" i={2} className="why-slot-gola" />
            <Reveal i={3} className="why-slot-stats">
              <Tile className="h-full">
                <dl className="why-stats">
                  {TEAM.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>
                        <RollNumber value={s.end} suffix={s.suffix} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </Tile>
            </Reveal>
          </div>
          {/* The four are cartoons standing in for real jobs; the team is people. Said here as on /careers, from the same names. */}
          <Reveal as="p" className="why-note small">
            {MASCOTS} are our mascots. The people behind the camera are real.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
