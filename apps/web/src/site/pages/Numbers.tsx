import { formatViews, type Video } from '@kreators/shared';
import { Play } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { Character, type CharacterHandle } from '../../cast';
import { CastBubble, useCastLine } from '../../components/chat';
import { TileEmpty, ViewsSticker } from '../../components/frames';
import { BrandPill, useVideoPlayer } from '../../components/video';
import { Bento, HeroCopy, PrimaryCta, Reveal, ResultsNote, RollNumber, SectionHead, Seo, Tile, TileBody, whenSeen } from '../../components/ui';
import { IMPACT, TEAM, type Stat } from '../../lib/content';
import { useVideos } from '../../lib/queries';
import { TextArrow } from '../../components/TextArrow';

const DOTS = Array.from({ length: 100 }, (_, i) => i);

/** One idea per tile: the number, what it counts. */
function Figure({ stat, big }: { stat: Stat; big?: boolean }) {
  return (
    <div className="nb-figure" data-big={big ? '' : undefined}>
      <p className="nb-label">{stat.label}</p>
      <p className="nb-value">
        <RollNumber value={stat.end} suffix={stat.suffix} />
      </p>
    </div>
  );
}

/** 99 of 100, drawn honestly: one dot left open. Decorative; the number beside it says the same. */
function DotField({ filled }: { filled: number }) {
  return (
    <div className="nb-dots" aria-hidden>
      {DOTS.map((i) => (
        <span key={i} data-on={i < filled ? '' : undefined} style={{ '--i': i } as CSSProperties} />
      ))}
    </div>
  );
}

/** Sochu's one moment: the count lands, its eyes open, then surprise and its one line. Nothing else on this page performs. */
function ViewsTile({ stat }: { stat: Stat }) {
  const tile = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLDivElement>(null);
  const sochu = useRef<CharacterHandle>(null);
  const cast = useCastLine();
  const { say } = cast;

  useEffect(() => {
    const el = tile.current;
    if (!el) return;
    let timer = 0;
    // Sochu rests with drawn eyes, so it opens them to look, and the look runs on into 'surprised' rather than ending as the ball eyes arrive.
    const stop = whenSeen(el, () => {
      if (number.current) sochu.current?.lookAt(number.current, 2000);
      sochu.current?.setExpression('open', { hold: 900 });
      timer = window.setTimeout(() => {
        sochu.current?.setExpression('surprised', { hold: 2400 });
        void say('numbers.count', { by: sochu.current, expression: null });
      }, 850);
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [say]);

  return (
    <Reveal className="nb-cell nb-wide">
      <Tile tone="ink" className="h-full">
        <div ref={tile} className="nb-hero-tile" data-bubble-bounds="">
          <div ref={number}>
            <Figure stat={stat} big />
          </div>
          <div className="nb-sochu">
            <Character ref={sochu} who="sochu" size="clamp(112px, 12vw, 150px)" prop>
              <CastBubble {...cast.bubble('numbers.count')} side="end" />
            </Character>
          </div>
        </div>
      </Tile>
    </Reveal>
  );
}

/** The video's poster as a small frame that tips in when its row arrives (M10). Media only, so it may tilt. */
function Thumb({ video, i }: { video: Video; i: number }) {
  return (
    <Reveal as="span" variant="tilt" i={i % 8} className="nb-thumb">
      {video.posterUrl ? <img src={video.posterUrl} alt="" loading="lazy" /> : <TileEmpty video={video} />}
    </Reveal>
  );
}

/** A ranking by views: a video whose views are unknown (0) has no place in it. Most first. */
const rankByViews = (videos: Video[] | undefined) => [...(videos ?? [])].filter((v) => v.views > 0).sort((a, b) => b.views - a.views);

/** (KA-11) The lead and the description mention the ranking only once it holds this many videos. */
const RANKING_NAMED_FROM = 3;

/** The ranking, once the library has answered with views. Numbers renders it only then: no empty board under the figures (KA-11). */
function Ranking({ ranked }: { ranked: Video[] }) {
  const player = useVideoPlayer(ranked);

  // View counts run from 50K to 11M. One linear scale would leave every bar but the leader as a sliver, so when the leader is an outlier the others share a scale and the leader's bar runs off it, marked as such.
  const [first, second] = ranked;
  const leaderBreaks = Boolean(first && second && first.views > second.views * 3);
  const scale = (leaderBreaks ? second?.views : first?.views) ?? 1;
  const total = ranked.reduce((sum, v) => sum + v.views, 0);

  return (
    <>
      <p className="nb-selection">
        {ranked.length} {ranked.length === 1 ? 'video' : 'videos'}, {formatViews(total)} views between them
      </p>
      <Reveal as="ol" className="frame nb-board">
        {ranked.map((v, i) => {
          const off = leaderBreaks && i === 0;
          const pct = off ? 100 : Math.max(2, Math.round((v.views / scale) * 100));
          return (
            <li key={v.id} className="nb-row-wrap" style={{ '--i': i } as CSSProperties}>
              <button type="button" className="nb-row" data-lead={i === 0 ? '' : undefined} onClick={() => player.open(v)} aria-label={`Number ${i + 1}: ${v.title} by ${v.brand}. ${formatViews(v.views)} views. Play video.`}>
                <span className="nb-rank">{i + 1}</span>
                <Thumb video={v} i={i} />
                <span className="nb-info">
                  <span className="nb-title">{v.title}</span>
                  <span className="nb-brand">
                    <BrandPill brand={v.brand} />
                  </span>
                </span>
                <span className="nb-bar" aria-hidden>
                  <span className="nb-fill" data-off={off ? '' : undefined} style={{ width: `${pct}%` }} />
                </span>
                <span className="nb-views">
                  <ViewsSticker views={v.views} tilt={i % 2 ? -4 : -6} />
                </span>
                <span className="nb-play" aria-hidden>
                  <Play className="size-3.5 fill-current" />
                </span>
              </button>
            </li>
          );
        })}
      </Reveal>
      {leaderBreaks && <p className="nb-note">Bars share one scale. The first video runs off the end of it.</p>}
      {player.dialog}
    </>
  );
}

export default function Numbers() {
  // (KA-11) The "Video by video" section shows only when at least one video has a view count. Until the library answers, or when it fails,
  // the page is the figures alone: never an empty or broken board under a 100M+ claim (the founder: hide what is missing).
  const { data: videos } = useVideos();
  const ranked = rankByViews(videos);
  const named = ranked.length >= RANKING_NAMED_FROM;
  const views = IMPACT[0];
  const followers = IMPACT[1];
  const engagement = IMPACT[2];
  const people = TEAM[0];
  const projects = TEAM[1];
  const satisfaction = TEAM[2];

  return (
    <>
      <Seo
        title="The numbers"
        description={`The reach behind Kreators.Army vox pop street interviews: views, followers and engagement from past work${named ? ', and our top videos ranked by views' : ''}.`}
      />

      <section className="nb-top">
        <div className="ground" aria-hidden />
        <div className="wrap nb-top-in">
          <HeroCopy
            eyebrow="The numbers"
            titleClass="display"
            title={
              <>
                The work,&nbsp;<span className="g-word">counted</span>
              </>
            }
          />
          <p className="lead nb-top-lead">These figures come from our past work{named ? ', and our top videos are ranked by views below' : ''}.</p>
        </div>
      </section>

      <section className="wrap">
        <Bento className="nb-bento">
          {views && <ViewsTile stat={views} />}
          {followers && (
            <Reveal i={1} className="nb-cell">
              <Tile className="h-full">
                <TileBody>
                  <Figure stat={followers} />
                </TileBody>
              </Tile>
            </Reveal>
          )}
          {engagement && (
            <Reveal i={2} className="nb-cell">
              <Tile className="h-full">
                <TileBody>
                  <Figure stat={engagement} />
                </TileBody>
              </Tile>
            </Reveal>
          )}
          {people && (
            <Reveal i={3} className="nb-cell">
              <Tile className="h-full">
                <TileBody>
                  <Figure stat={people} />
                </TileBody>
              </Tile>
            </Reveal>
          )}
          {projects && (
            <Reveal i={4} className="nb-cell">
              <Tile className="h-full">
                <TileBody>
                  <Figure stat={projects} />
                </TileBody>
              </Tile>
            </Reveal>
          )}
          {satisfaction && (
            <Reveal i={5} className="nb-cell nb-wide">
              <Tile tone="tiko" className="h-full">
                <div className="nb-sat">
                  <Figure stat={satisfaction} big />
                  <DotField filled={satisfaction.end} />
                </div>
              </Tile>
            </Reveal>
          )}
        </Bento>
        <ResultsNote className="nb-note-results" />
        {/* (growth round 2) Where the honest answer and the detail live. */}
        <p className="tr-links mt-6">
          <Link to="/faq/do-you-guarantee-views" className="tr-link">
            Why we never promise views
            <TextArrow />
          </Link>
          <Link to="/case-studies" className="tr-link">
            Read the case studies
            <TextArrow />
          </Link>
        </p>
        {/* (KA-34) The page's own ask, after the figures. */}
        <div className="mt-10 flex">
          <PrimaryCta size="lg" />
        </div>
      </section>

      {ranked.length > 0 && (
        <section className="section">
          <div className="wrap nb-rank-in">
            <SectionHead center={false} title="Video by video" lead={`A selection of our videos, ranked by views. It's only a sample of the work behind the ${views ? `${views.end}${views.suffix}` : '100M+'} figure.`} />
            <Ranking ranked={ranked} />
          </div>
        </section>
      )}
    </>
  );
}
