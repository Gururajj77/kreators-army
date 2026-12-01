import { FormatRail } from '../../components/FormatRail';
import { SectionHead } from '../../components/ui';

// #formats (growth3 CORE-07, CORE-09): between the testimonials and the pricing. The four settings we film, each a link to its page.

export function Formats() {
  return (
    <section id="formats" className="section home-formats">
      <div className="wrap">
        <SectionHead center={false} eyebrow="Formats" title="Street, founder, event or shop" />
        <FormatRail />
      </div>
    </section>
  );
}
