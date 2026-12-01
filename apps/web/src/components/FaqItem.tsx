import { useRef, type SyntheticEvent } from 'react';
import { Link } from 'react-router';
import { TRIAL_TERMS_HREF, type Faq, type FaqGroup } from '../lib/content';
import { tieLast } from '../lib/typo';
import { linkFacts } from './FactText';

/**
 * (KA-30) Where each FAQ group leads on: the page that covers it. /faq shows one per group, and every answer page shows its group's.
 */
export const FAQ_GROUP_LINK: Record<FaqGroup, { to: string; label: string }> = {
  'The format': { to: '/why-voxpop', label: 'Why vox pop' },
  'The trial': { to: '/trial', label: 'How the trial works' },
  'Packages and pricing': { to: '/pricing', label: 'See pricing' },
  Production: { to: '/how-we-work', label: 'How we work' },
  // (growth3 CORE-25)
  'Working together': { to: '/how-we-work#before-the-shoot', label: 'How we work with you' },
  'Rights and results': { to: '/pricing', label: 'See pricing and usage rights' },
};

/** A blog guide, as its link: the slug, the post's own title (posts/<slug>.meta.ts) and, optionally, the section an answer points at. */
interface Guide {
  slug: string;
  title: string;
  hash?: string;
}

const GUIDE = {
  whatIs: { slug: 'what-is-vox-pop-content', title: 'What is vox pop content? A guide for brands' },
  brief: { slug: 'what-goes-in-a-vox-pop-brief', title: 'What goes in a vox pop brief, with a template' },
  cost: { slug: 'vox-pop-video-cost-india', title: 'How much does a vox pop video cost in India?' },
  shoot: { slug: 'how-a-vox-pop-shoot-works', title: 'How a vox pop shoot works, step by step' },
  edit: { slug: 'how-to-edit-vox-pop-videos', title: 'How to edit a vox pop: hook, reaction, payoff' },
  vary: { slug: 'eleven-ways-to-vary-a-vox-pop-batch', title: 'Eleven ways to vary a vox pop batch' },
  techniques: { slug: 'street-interview-techniques', title: 'Street interview techniques: 10 frameworks with scripts' },
  where: { slug: 'where-to-post-vox-pop-videos', title: 'Where to post vox pop videos: a platform guide' },
  consent: { slug: 'street-interview-consent-india', title: 'Filming street interviews in India: consent and releases' },
  vsUgc: { slug: 'vox-pop-vs-ugc', title: 'Vox pop vs UGC vs testimonials: which should you use?' },
  metaAds: { slug: 'vox-pop-videos-in-meta-ads', title: 'How to use vox pop videos in Meta ads' },
} satisfies Record<string, Guide>;

/** (KA-30) Each group's guide, unless the answer has a closer one below. */
const GROUP_GUIDE: Record<FaqGroup, Guide> = {
  'The format': GUIDE.whatIs,
  'The trial': GUIDE.brief,
  'Packages and pricing': GUIDE.cost,
  Production: GUIDE.shoot,
  'Working together': GUIDE.brief,
  'Rights and results': GUIDE.where,
};

const ANSWER_GUIDE: Record<string, Guide> = {
  'are-the-answers-scripted': GUIDE.whatIs,
  'who-asks-the-questions': GUIDE.techniques,
  'is-the-trial-free': { ...GUIDE.cost, hash: 'is-the-trial-paid' },
  'how-much-does-it-cost': GUIDE.cost,
  'how-does-payment-work': { ...GUIDE.cost, hash: 'how-payment-works' },
  'can-i-request-revisions': GUIDE.edit,
  'how-long-is-each-video': GUIDE.edit,
  'will-every-video-look-different': GUIDE.vary,
  'where-can-i-use-the-videos': GUIDE.where,
  // (growth round 2) The founder's answers of 2026-11-30.
  'do-people-agree-to-be-filmed': GUIDE.consent,
  'are-these-real-people': GUIDE.vsUgc,
  'what-is-not-included': GUIDE.cost,
  'can-i-get-a-refund': GUIDE.cost,
  'do-you-work-with-small-brands': GUIDE.cost,
  'how-do-we-keep-control-of-the-message': GUIDE.brief,
  'does-our-founder-need-to-be-good-on-camera': GUIDE.techniques,
  // (growth3 CORE-24) The seven new answers.
  'what-else-do-you-film': GUIDE.whatIs,
  'whats-in-a-package': GUIDE.cost,
  'is-there-a-minimum-commitment': GUIDE.cost,
  'how-do-you-work-with-our-team': GUIDE.brief,
  'why-choose-kreators-army': GUIDE.vsUgc,
  'how-should-we-judge-the-videos': GUIDE.where,
  'how-to-get-the-most-from-a-batch': GUIDE.vary,
  // (growth3 gate) The format pages' eight questions, now in FAQS.
  'where-do-we-film-a-founder-video': GUIDE.shoot,
  'who-are-event-videos-for': GUIDE.whatIs,
  'can-event-videos-run-as-ads': GUIDE.metaAds,
  'can-each-video-point-to-a-different-store': GUIDE.where,
  'do-you-have-to-film-in-a-shop': GUIDE.shoot,
  // (founder answers 2026-12-01) The three new answers: the Meta ads guide is written for whoever runs the client's ads; the platform guide covers the
  // feeds vertical is made for. can-we-come-to-the-shoot keeps its group's guide (how a shoot works).
  'do-you-run-our-ads': GUIDE.metaAds,
  'what-sizes-do-you-deliver': GUIDE.where,
};

/** (post-gate N5) An answer that points at a page section gets that link beside it (founder answer 3: the trial restriction links to the Terms). */
export const ANSWER_LINK: Record<string, { to: string; label: string }> = {
  'can-i-post-the-trial-video': { to: TRIAL_TERMS_HREF, label: 'Read section 4 of our Terms' },
  // (growth3 CORE-24)
  'what-else-do-you-film': { to: '/founders', label: 'Vox pop for founders' },
  'whats-in-a-package': { to: '/pricing#not-included', label: "What isn't included" },
  'how-do-you-work-with-our-team': { to: '/trial#brief', label: 'What goes in the brief' },
  'why-choose-kreators-army': { to: '/why-kreators', label: 'Why brands pick Kreators.Army' },
  'how-should-we-judge-the-videos': { to: '/how-we-work#results', label: 'How to judge the videos' },
  // (growth3 gate) The deeper links the format pages gave these two answers, kept when they moved into FAQS.
  'how-does-vox-pop-fit-with-other-content': { to: `/blog/${GUIDE.vsUgc.slug}`, label: 'Vox pop vs UGC vs testimonials' },
  'what-do-you-need-from-us-at-an-event': { to: '/trial#brief', label: 'What goes in the brief' },
  // (founder answers 2026-12-01) Each where a page section answers the rest: the batch advice (for whoever runs the ads), the pricing tiles (what a
  // package delivers), and what we lock with you before a shoot.
  'do-you-run-our-ads': { to: '/faq/how-to-get-the-most-from-a-batch', label: 'How brands get the most from a batch' },
  'what-sizes-do-you-deliver': { to: '/pricing#what-you-get', label: 'What you get in a package' },
  'can-we-come-to-the-shoot': { to: '/how-we-work#before-the-shoot', label: 'What we lock before each shoot' },
};

/** The one blog guide an answer page links to, as its title and href. */
export function faqGuide(faq: Faq): { title: string; to: string } {
  const g = ANSWER_GUIDE[faq.slug] ?? GROUP_GUIDE[faq.group];
  return { title: g.title, to: `/blog/${g.slug}${g.hash ? `#${g.hash}` : ''}` };
}

/**
 * One question and its answer (M5e): a plus that turns 45° into a cross on --spring-bouncy, the open row's tint fading in, the answer's first line
 * rising 6 px. `name` groups items so only one stays open, using the browser's own exclusive accordion. `onOpen` gets the answer element (Sochu looks at
 * it on the FAQ page). (KA-30) Each answer links its own page, /faq/<slug>. Styles: `.faqi` in components.css.
 */
export function FaqItem({ faq, open, name, onOpen, id }: { faq: Faq; open?: boolean; name?: string; onOpen?: (answer: HTMLElement) => void; id?: string }) {
  const answer = useRef<HTMLParagraphElement>(null);
  const extra = ANSWER_LINK[faq.slug];
  const onToggle = (e: SyntheticEvent<HTMLDetailsElement>) => {
    if (e.currentTarget.open && answer.current) onOpen?.(answer.current);
  };
  return (
    <details className="faqi" id={id} open={open} name={name} onToggle={onOpen ? onToggle : undefined}>
      <summary>
        <span>{faq.q}</span>
        <span className="faqi-icon" aria-hidden />
      </summary>
      <div className="faqi-a">
        <div className="faqi-a-in">
          <p ref={answer}>{linkFacts(tieLast(faq.a))}</p>
          {extra && (
            <Link to={extra.to} className="faqi-link mr-5">
              {extra.label}
            </Link>
          )}
          <Link to={`/faq/${faq.slug}`} className="faqi-link">
            Link to this answer<span className="sr-only">: {faq.q}</span>
          </Link>
        </div>
      </div>
    </details>
  );
}
