import type { Video } from '@kreators/shared';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { MechanismChip, toneAt } from '../../components/demos';
import { Cta, HeroCopy, PrimaryCta, Reveal, Seo } from '../../components/ui';
import { VideoTile, useVideoPlayer } from '../../components/video';
import { CASE_STUDIES, caseStudyBySlug, caseStudyPath, type CaseStudy as Case } from '../../lib/caseStudies';
import { useVideos } from '../../lib/queries';
import { matchVideos } from '../../lib/videoFind';
import { NotFound } from '../../screens/NotFound';
import { BrandMark } from './caseStudyParts';
import '../../styles/pages-e.css';

// /case-studies/<slug> (founder answer 17). What a case study can honestly show: who the brand is (from its own site), what we made (from the
// library), the formats, and the videos themselves. No results, views, quotes or metrics. The words live in lib/caseStudies.ts.

/** A 9:16 slot that keeps its shape while the library loads, and still leads somewhere when a video is not live. */
function Slot({ video, pending, onOpen, brand }: { video?: Video; pending: boolean; onOpen: (v: Video) => void; brand: string }) {
  return (
    <div className="fmt-reel cs-reel">
      {video ? (
        <VideoTile video={video} onOpen={onOpen} />
      ) : pending ? (
        <div className="skeleton" aria-hidden />
      ) : (
        <Link to={`/video-library?q=${encodeURIComponent(brand)}`} className="fmt-reel-empty">
          See {brand} in the video library <ArrowRight className="inline size-4 align-[-2px]" aria-hidden />
        </Link>
      )}
    </div>
  );
}

function Study({ c }: { c: Case }) {
  const { data: videos = [], isPending } = useVideos();
  // Each example's own slot: the video found for its phrase, in the listed order (a slot whose video is not live keeps its place).
  const slots = useMemo(() => {
    const used = new Set<string>();
    return c.examples.map((e) => {
      const hit = matchVideos(
        videos.filter((v) => !used.has(v.id)),
        [{ brand: c.brand, titles: [e.phrase] }],
      )[0];
      if (hit) used.add(hit.id);
      return hit;
    });
  }, [videos, c]);
  const picks = useMemo(() => slots.filter((v): v is Video => Boolean(v)), [slots]);
  const player = useVideoPlayer(picks);
  const index = CASE_STUDIES.findIndex((s) => s.slug === c.slug);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length] as Case;
  const libraryHref = `/video-library?q=${encodeURIComponent(c.brand)}`;

  return (
    <>
      <Seo title={`${c.brand} case study`} description={c.description} />

      <section className="page-hero cs-hero" data-align="left">
        <div className="ground" aria-hidden />
        <div className="wrap cs-hero-in">
          <div className="cs-hero-copy">
            <Link to="/case-studies" className="cs-back">
              <ArrowLeft className="size-4" aria-hidden />
              All case studies
            </Link>
            <HeroCopy
              eyebrow={`Case study: ${c.brand}`}
              titleClass="display-md"
              title={
                <>
                  {c.headline[0]}
                  <span className="g-word">{c.headline[1]}</span>
                </>
              }
              lead={c.brandLine}
            >
              <PrimaryCta size="lg" />
              <Cta to={libraryHref} kind="ghost" size="lg" arrow>
                All {c.videos} videos
              </Cta>
            </HeroCopy>
          </div>

          <aside className="cs-facts plate" aria-label={`${c.brand} at a glance`}>
            <div className="cs-facts-brand">
              <BrandMark brand={c.brand} size={48} />
              <div>
                <p className="h4">{c.brand}</p>
                <p className="small cs-muted">{c.category}</p>
              </div>
            </div>
            <dl className="ab-dl">
              <div className="ab-dl-row">
                <dt>Videos</dt>
                <dd>{c.videos} vertical videos for Instagram</dd>
              </div>
              <div className="ab-dl-row">
                <dt>When</dt>
                <dd>{c.dates}</dd>
              </div>
              <div className="ab-dl-row">
                <dt>Length</dt>
                <dd>{c.lengths}</dd>
              </div>
              <div className="ab-dl-row">
                <dt>Their site</dt>
                <dd>
                  <a href={c.site.url} target="_blank" rel="noreferrer" className="ab-out">
                    {c.site.label}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </dd>
              </div>
            </dl>
            <p className="caption cs-note">The dates are upload dates from the video library.</p>
          </aside>
        </div>
      </section>

      <section className="section cs-watch" aria-labelledby="cs-watch-h">
        <div className="wrap">
          <div className="cs-row-head">
            <h2 id="cs-watch-h" className="h3">
              Watch a few
            </h2>
            <Link to={libraryHref} className="tr-link">
              See all {c.videos} in the library
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="cs-reels" data-count={slots.length}>
            {slots.map((v, i) => (
              <Slot key={c.examples[i]?.phrase ?? i} video={v} pending={isPending} onOpen={player.open} brand={c.brand} />
            ))}
          </div>
        </div>
      </section>

      <div className="wrap cs-body">
        <Reveal as="section" className="cs-block" id="what-we-made">
          <h2 className="h3">What we made</h2>
          <p className="ab-p">{c.made}</p>
          <h3 className="h4 cs-sub">What the videos talk about</h3>
          <ul className="cs-list">
            {c.topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="section" className="cs-block" id="formats">
          <h2 className="h3">The formats we used</h2>
          <ul className="cs-formats">
            {c.formats.map((f) => (
              <li key={f.name} className="cs-format plate">
                <h3 className="h4">{f.name}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
          <h3 className="h4 cs-sub">The mechanisms behind them</h3>
          <ul className="fmt-ideas-list cs-mechs">
            {c.mechanisms.map((name, i) => (
              <MechanismChip key={name} as="li" name={name} tone={toneAt(i)} />
            ))}
          </ul>
          <p className="small cs-muted">
            <Link to="/how-we-work" className="ab-inline">
              See how we mix mechanisms in a batch
            </Link>
          </p>
        </Reveal>

        {/* (growth3 CORE-29) Why the format suits the brand: a reason about the format and the product, never a result. */}
        <Reveal as="section" className="cs-block" id="why-the-format">
          <h2 className="h3">Why the format suits {c.brand}</h2>
          <div className="plate cs-why" data-tone="sochu">
            <p>{c.why}</p>
          </div>
        </Reveal>

        <Reveal as="section" className="cs-block" id="what-the-brand-got">
          <h2 className="h3">What {c.brand} got</h2>
          <ul className="cs-list">
            <li>{c.videos} finished videos, edited for Reels and ready to post.</li>
          </ul>
          <p className="small cs-muted">You won't see views or sales here, because those numbers belong to the brand.</p>
        </Reveal>
      </div>

      <section className="section cs-next-section">
        <div className="wrap">
          <Link to={caseStudyPath(next)} className="cs-next plate plate-link">
            <BrandMark brand={next.brand} size={44} />
            <span className="cs-next-text">
              <span className="caption cs-muted">Next case study</span>
              <span className="h4">
                {next.brand}: {next.headline.join('')}
              </span>
            </span>
            <ArrowRight className="size-5 cs-next-arrow" aria-hidden />
          </Link>
        </div>
      </section>

      {player.dialog}
    </>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const c = caseStudyBySlug(slug);
  if (!c) return <NotFound />;
  return <Study key={c.slug} c={c} />;
}
