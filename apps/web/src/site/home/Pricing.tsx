import { formatInr } from '@kreators/shared';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { PackageCards, PackageIncludes } from '../../components/Packages';
import { Reveal, SectionHead } from '../../components/ui';
import { ADD_ON, FOUNDER_QUOTE, NOT_INCLUDED, OBJECTION_SLUGS } from '../../lib/content';
import { TextArrow } from '../../components/TextArrow';
import { PhoneMore } from './phone';

// #pricing (V2-SPEC 5.2 row 7, content §3.1.7): a summary of /pricing. The three packages with their static batch strips, the add-on and GST line in
// view of every price, what every package includes, the founder's words, and the four doubts people have at a price, each linking to its answer.
// No characters here: a price needs credibility, not company.

/** "travel, thank-you gifts for the people we interview, permits, props and raw footage". */
const NOT_INCLUDED_LINE = NOT_INCLUDED.map((x) => x.toLowerCase())
  .join(', ')
  .replace(/, ([^,]*)$/, ' and $1');

/** content §3.1.7's labels for the four objection links, in OBJECTION_SLUGS order. */
const OBJECTION_LABELS: Record<string, string> = {
  'is-the-trial-free': 'Is the trial free?',
  'what-is-not-included': "What isn't included?",
  'how-does-payment-work': 'How does payment work?',
  'where-can-i-use-the-videos': 'Where can I use the videos?',
};

export function Pricing() {
  return (
    <section id="pricing" className="section price-section">
      <div className="wrap">
        <SectionHead eyebrow="Pricing" title="Priced per batch, paid up front" lead="Every package is for one brand and paid in full before production. The bigger the batch, the lower the rate per video. Usage rights, including ads, come with full payment." />
        <PackageCards compact className="price-cards" />

        <Reveal className="price-row">
          <p>
            More than {ADD_ON.after}? Add blocks of {ADD_ON.blockOf} videos at {formatInr(ADD_ON.fee)} a block.
          </p>
          <p className="price-gst">Prices in INR. GST extra where it applies.</p>
          <Link to="/pricing" className="price-link">
            See full pricing<TextArrow />
          </Link>
        </Reveal>

        <div className="price-more">
          <Reveal className="price-includes">
            {/* (growth round 2, founder answer 13) On phones the list is one closed row (PhoneMore); the line under it stays in view. */}
            <PhoneMore title="Every package includes" titleClass="eyebrow">
              <PackageIncludes phoneLimit={5} />
            </PhoneMore>
            {/* (founder answer 7) What no package includes, in one line (the full list is on /pricing). (growth3 gate) Who is on camera (answer 10) is
                said once on Home, in the Why us statement, so it is not repeated here. */}
            <p className="mt-6 mb-0 small text-muted">
              <strong>Not included:</strong> {NOT_INCLUDED_LINE}.{' '}
              <Link to="/pricing#not-included" className="text-ink underline underline-offset-4">
                Details<span className="sr-only">: what isn't included</span>
              </Link>
            </p>
          </Reveal>
          <div className="price-side">
            <Reveal className="price-quote">
              <figure>
                <blockquote>“{FOUNDER_QUOTE.quote}”</blockquote>
                <figcaption>{FOUNDER_QUOTE.who}</figcaption>
              </figure>
            </Reveal>
            <Reveal as="ul" className="price-answers" i={1}>
              {OBJECTION_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link to={`/faq/${slug}`} className="price-answer">
                    <span>{OBJECTION_LABELS[slug] ?? slug}</span>
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
