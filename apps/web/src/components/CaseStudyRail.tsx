import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, caseStudyPath } from '../lib/caseStudies';
import { brandLogo } from '../lib/content';
import { Reveal, Tile } from './ui';

// (growth3 CORE-06) The case studies as one rail: Home (between the interaction and the testimonials), /why-voxpop (before the feeds) and
// /why-kreators (compact, under what we've learned). Each card: the brand's mark, its name and category, two fact chips where a results block
// would show metrics (the video count and the dates, from the library), the one-line summary and the way in. No views, sales or results
// (lib/caseStudies.ts header rule). Wide screens: three over two. Below 1069 px: a sideways snap rail (the cards are links, so the rail needs no
// Tab stop of its own). Styles: styles/core3.css.

/** The brand's logo in a ring, or its first letter (the logo map, lib/content BRAND_LOGOS, has every case-study brand). */
function Mark({ brand }: { brand: string }) {
  const logo = brandLogo(brand);
  return (
    <span className="csr-mark" aria-hidden>
      {logo ? <img src={logo} alt="" width={36} height={36} loading="lazy" decoding="async" /> : <span>{brand.charAt(0)}</span>}
    </span>
  );
}

export function CaseStudyRail({ compact = false, label = 'Case studies', className }: { compact?: boolean; label?: string; className?: string }) {
  return (
    <ul className={`csr${compact ? ' csr-compact' : ''}${className ? ` ${className}` : ''}`} aria-label={label}>
      {CASE_STUDIES.map((c, i) => (
        <Reveal key={c.slug} as="li" i={i % 5} className="csr-item">
          <Tile to={caseStudyPath(c)} className="csr-card h-full">
            <span className="csr-brand">
              <Mark brand={c.brand} />
              <span className="csr-name">
                <span className="h4">{c.brand}</span>
                <span className="csr-cat">{c.category}</span>
              </span>
            </span>
            <span className="csr-facts">
              <span className="csr-chip">{c.videos} videos</span>
              <span className="csr-chip">{c.dates}</span>
            </span>
            {!compact && <span className="csr-sum">{c.summary}</span>}
            <span className="csr-go">
              Read the case study
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Tile>
        </Reveal>
      ))}
    </ul>
  );
}
