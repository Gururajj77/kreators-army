import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import { DeckCard } from '../../components/frames';
import { Cta, HeroCopy, PrimaryCta, Reveal, Seo } from '../../components/ui';
import { CLOSING } from '../../lib/content';
import { CASE_STUDIES, CASE_STUDIES_PAGE, CASE_STUDY_VIDEOS, caseStudyMatch, caseStudyPath } from '../../lib/caseStudies';
import { useVideos } from '../../lib/queries';
import { matchVideos } from '../../lib/videoFind';
import { BrandMark } from './caseStudyParts';
import '../../styles/pages-e.css';

// /case-studies (founder answer 17): one card per brand, each a deck of that brand's own posters (tone plates until the library answers, and in
// the prerendered HTML). The words live in lib/caseStudies.ts.

export default function CaseStudies() {
  const { data: videos = [] } = useVideos();
  const decks = useMemo(() => CASE_STUDIES.map((c) => matchVideos(videos, caseStudyMatch(c))), [videos]);

  return (
    <>
      <Seo title={CASE_STUDIES_PAGE.title} description={CASE_STUDIES_PAGE.description} />

      <section className="page-hero cs-index-hero" data-align="left">
        <div className="ground" aria-hidden />
        <div className="wrap">
          <HeroCopy
            eyebrow="Case studies"
            title={
              <>
                What we made, <span className="g-word">brand by brand</span>
              </>
            }
            lead={`${CASE_STUDIES.length} brands and ${CASE_STUDY_VIDEOS} videos. For each one: who the brand is, what we made, the formats we used, and the videos to watch.`}
          >
            <PrimaryCta size="lg" />
            <Cta to="/video-library" kind="ghost" size="lg" arrow>
              {CLOSING.secondary}
            </Cta>
          </HeroCopy>
        </div>
      </section>

      <section className="section cs-index" aria-labelledby="cs-index-h">
        <div className="wrap">
          <h2 id="cs-index-h" className="sr-only">
            The case studies
          </h2>
          <ul className="cs-grid">
            {CASE_STUDIES.map((c, i) => (
              <Reveal as="li" key={c.slug} i={i} className="cs-cell">
                <DeckCard videos={decks[i] ?? []} to={caseStudyPath(c)} stat={`${c.videos} videos`} className="cs-card">
                  <span className="cs-card-brand">
                    <BrandMark brand={c.brand} size={32} />
                    <span className="h4">{c.brand}</span>
                  </span>
                  <span className="small cs-muted">{c.category}</span>
                  {/* (growth3 CORE-29) Facts where a results card would show metrics: the count, the dates and the lengths, from the library. */}
                  <span className="csr-facts">
                    <span className="csr-chip">{c.videos} videos</span>
                    <span className="csr-chip">{c.dates}</span>
                    <span className="csr-chip">{c.lengths}</span>
                  </span>
                  <span className="cs-card-sum">{c.summary}</span>
                  <span className="cs-card-why">{c.why}</span>
                  <span className="cs-card-go">
                    Read the case study
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </DeckCard>
              </Reveal>
            ))}
          </ul>
          <p className="small cs-muted cs-index-note">
            Each case study shows who the brand is, what we made and the formats we used. We leave out views and sales: those numbers belong to the brand.
          </p>
        </div>
      </section>
    </>
  );
}
