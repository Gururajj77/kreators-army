import { CaseStudyRail } from '../../components/CaseStudyRail';
import { Cta, SectionHead } from '../../components/ui';
import { CASE_STUDIES, CASE_STUDY_VIDEOS } from '../../lib/caseStudies';

// #case-studies (growth3 CORE-06, CORE-09): between the interaction and the testimonials, where a results block would sit. Each card shows what the
// library records (the video count and the dates), never views or sales.

export function CaseStudies() {
  return (
    <section id="case-studies" className="section home-cases">
      <div className="wrap">
        <SectionHead
          center={false}
          eyebrow="Case studies"
          title="What we made, brand by brand"
          lead={`${CASE_STUDIES.length} brands and ${CASE_STUDY_VIDEOS} videos, with the formats we used for each.`}
          action={
            <Cta to="/case-studies" kind="ghost" arrow>
              All case studies
            </Cta>
          }
        />
        <CaseStudyRail />
      </div>
    </section>
  );
}
