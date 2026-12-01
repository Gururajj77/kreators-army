import { formatInr } from '@kreators/shared';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Character } from '../../cast';
import { FasterReply, linkFacts } from '../../components/FactText';
import { Cta, HeroCopy, PrimaryCta, Reveal, Seo } from '../../components/ui';
import { BATCH_DAYS, CONSENT_GUIDE, FACTS as SITE_FACTS, FOUNDER_PROFILES, JOURNEY, PACKAGES, SITE, TRIAL_DAYS, TRIAL_FROM, TRIAL_TERMS_HREF } from '../../lib/content';
import '../../styles/pages-e.css';

// /about (founder answers 14 and 15, 2026-11-30). Every line comes from the verified facts in .work/growth2/research/r2-brandingbum.txt (our Terms,
// brandingbum.com, BrandingBum's own Contra and SlideShare pages, kreators.app), the blog's approved author bio, or the founder's answers 2, 3, 5,
// 6, 8, 10 and 15. No founding year, no years of experience, no client results: the public sources disagree on the years, and results are not
// ours to print. "Owned and run by BrandingBum" is the one parent line (SITE.operatorLine says it the same way); "formerly Kreators.Agency" is said here once, and nowhere else.

export const ABOUT_DESCRIPTION =
  'Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. BrandingBum owns and runs it, and Shubham Aggarwal founded it.';

const FOUNDER = 'Shubham Aggarwal';
const KREATORS_APP = 'https://kreators.app/';

/** The founder's own profiles (lib/content FOUNDER_PROFILES): their LinkedIn and X, never the studio's channels. */
const FOUNDER_LINKS = FOUNDER_PROFILES;

/** (founder answers 2026-12-01) Read from content FACTS instead of typed again here, so the consent line now says it covers ads, and the line on who
 *  runs the ads is added. */
const PROMISES: { text: string; link?: { to: string; label: string } }[] = [
  { text: SITE_FACTS.realPeople },
  { text: SITE_FACTS.consent, link: { to: CONSENT_GUIDE.to, label: 'How consent works for street interviews in India' } },
  { text: SITE_FACTS.rights },
  { text: SITE_FACTS.media },
];

const packages = PACKAGES.map((p, i) => `${i === PACKAGES.length - 1 ? 'or ' : ''}${p.videos} for ${formatInr(p.fee)}`).join(', ');

const STEPS: { name: string; body: ReactNode }[] = [
  // (growth3 CORE-08) The brief step as the journey has it: the brief starts from why people hesitate to buy.
  { name: 'Send the brief', body: JOURNEY[0]?.body ?? '' },
  {
    name: 'See a trial on your brand',
    // (founder answers 2026-12-01) The trial's days count from the scope confirmation. (voice round) The closing band on this page says the scope
    // is confirmed in writing, so this step doesn't repeat it.
    body: (
      <>
        The trial is free unless we agree otherwise in writing before it starts. Most trials are 1 to 3 videos, usually ready {TRIAL_DAYS}{' '}
        {TRIAL_FROM}. Trial videos are for review only. They can't be posted or used in ads unless you buy a package (see our <Link to={TRIAL_TERMS_HREF} className="ab-inline">Terms</Link>).
      </>
    ),
  },
  {
    name: 'Pick a package',
    body: linkFacts(
      `Choose ${packages}, for one brand. You sign the pilot agreement and pay the whole fee up front. The pilot is a month to check we're a good fit, and it isn't a retainer contract. ${SITE_FACTS.retainer}`,
      'ab-inline',
    ),
  },
  // (founder answers 2026-12-01) BATCH_DAYS. (voice round) The rights line and who runs the ads are said once on this page, in the list under "Who
  // we are" (SITE_FACTS.rights, SITE_FACTS.media).
  { name: 'Get your batch', body: `We shoot, edit and deliver your batch in one planned cycle, usually ${BATCH_DAYS}.` },
];

/** The facts card beside the hero: the answers a visitor (or an answer engine) looks for first. */
const FACTS: { term: string; detail: ReactNode }[] = [
  { term: 'Based in', detail: 'Bengaluru, India' },
  { term: 'Where we shoot', detail: 'Bengaluru. Other major Indian cities soon, at an additional cost.' },
  { term: 'Languages', detail: 'English, Hindi or Hinglish. Hindi is optional.' },
  // (founder answers 2026-12-01, "primary is vertical") The main format only; no other size is listed.
  { term: 'Main format', detail: 'Vertical (9:16) videos' },
  {
    term: 'Owned by',
    detail: (
      <a href={SITE.owner.url} target="_blank" rel="noreferrer" className="ab-out">
        {SITE.owner.name}
        <ArrowUpRight className="size-3.5" aria-hidden />
      </a>
    ),
  },
  { term: 'Founder', detail: FOUNDER },
  {
    term: 'Reply time',
    detail: (
      <>
        {SITE_FACTS.reply} <FasterReply className="ab-inline" breakEmail />
      </>
    ),
  },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" id={id} className="ab-section">
      <h2 className="h3 ab-h">{title}</h2>
      {children}
    </Reveal>
  );
}

export default function About() {
  return (
    <>
      <Seo title="About us" description={ABOUT_DESCRIPTION} />

      <section className="page-hero ab-hero" data-align="left">
        <div className="ground" aria-hidden />
        <div className="wrap ab-hero-in">
          <HeroCopy
            eyebrow="About us"
            title={
              <>
                We take your question to the <span className="g-word">street</span>
              </>
            }
            lead="Kreators.Army is a Bengaluru studio that makes vox pop videos for D2C brands. Our host asks strangers one question on the street, and we cut the best answers into short videos for your Reels and Shorts."
          >
            <PrimaryCta size="lg" />
            <Cta to="/case-studies" kind="ghost" size="lg" arrow>
              See case studies
            </Cta>
          </HeroCopy>

          <aside className="ab-facts plate" aria-labelledby="ab-facts-h">
            <Character who="bolu" size={88} prop className="ab-facts-cast" />
            <h2 id="ab-facts-h" className="caption ab-facts-title">
              At a glance
            </h2>
            <dl className="ab-dl">
              {FACTS.map((f) => (
                <div key={f.term} className="ab-dl-row">
                  <dt>{f.term}</dt>
                  <dd>{f.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <div className="wrap ab-body">
        <Section id="who-we-are" title="Who we are">
          <p className="ab-p">
            We make vox pop videos, which are short street interviews built around your product or your category. People answer in their own words, on
            camera, with no script. A stranger's first reaction makes a strong opening and feels more honest than an ad.
          </p>
          <p className="ab-p">Our team plans the questions, runs the interviews, films the shoot and edits each video for your short-form feeds.</p>
          <ul className="ab-promises">
            {PROMISES.map((p) => (
              <li key={p.text}>
                <span className="ab-tick" aria-hidden>
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <span>
                  {p.text}
                  {p.link && (
                    <>
                      {' '}
                      <Link to={p.link.to} className="ab-inline">
                        {p.link.label}
                      </Link>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="brandingbum" title="Owned and run by BrandingBum">
          <p className="ab-p">
            Kreators.Army is owned and run by{' '}
            <a href={SITE.owner.url} target="_blank" rel="noreferrer" className="ab-inline">
              BrandingBum
            </a>
            , a Bengaluru studio led by {FOUNDER}. BrandingBum started in brand design, making brand identities, brand strategy and websites for startups. Today it
            also helps founders and creators with personal branding and content. Kreators.Army is the part that makes videos for brands.
          </p>
          <p className="ab-p">
            Kreators.Army is part of{' '}
            <a href={KREATORS_APP} target="_blank" rel="noreferrer" className="ab-inline">
              Kreators.App
            </a>
            , the daily planner app for creators, freelancers, founders and students. BrandingBum builds it too.
          </p>
        </Section>

        <Section id="founder" title="The founder">
          <div className="ab-person plate">
            <div className="ab-person-head">
              <span className="ab-monogram" aria-hidden>
                SA
              </span>
              <div>
                <p className="h4 ab-person-name">{FOUNDER}</p>
                <p className="small ab-person-role">Founder, Kreators.Army and BrandingBum</p>
              </div>
            </div>
            {/* (growth3 CORE-30) No pronouns for the founder (house style). */}
            <p className="ab-p">
              {FOUNDER} founded Kreators.Army and BrandingBum. At BrandingBum, that means brand strategy, personal branding and content for founders and
              creators. {FOUNDER} also writes the guides on our blog, which share the methods our team uses on its shoots.
            </p>
            <p className="tr-links ab-links">
              <Link to="/blog" className="tr-link">
                Read the guides
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              {FOUNDER_LINKS.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="tr-link">
                  {s.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ))}
            </p>
          </div>
        </Section>

        <Section id="how-we-work" title="How we work">
          <ol className="ab-steps">
            {STEPS.map((s, i) => (
              <li key={s.name} className="ab-step">
                <span className="ab-step-n" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="h4">{s.name}</h3>
                  <p className="ab-p">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="tr-links ab-links">
            <Link to="/how-we-work" className="tr-link">
              How we work, step by step
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/pricing" className="tr-link">
              Packages and pricing
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </Section>

        <Section id="where-we-shoot" title="Where do you shoot?">
          <p className="ab-p">
            We shoot in Bengaluru, and soon in other major Indian cities too, at an additional cost. Interviews can be in English, Hindi or Hinglish, so
            pick what suits your audience.
          </p>
        </Section>

        <Section id="formerly-kreators-agency" title="Our old name">
          <p className="ab-p">Before Kreators.Army, we were called Kreators.Agency. If you followed us under that name, you're in the right place.</p>
        </Section>
      </div>
    </>
  );
}
