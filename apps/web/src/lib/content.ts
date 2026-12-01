// Everything the site says about Kreators.Army that more than one page uses. The words come from .work/v2/content.md, verbatim; change them here and every
// page follows. Wording that one page uses alone stays in that page's file. The founder's open questions each have one default here (V2-SPEC 1.5):
// ARMY_SENTENCE, STREET_SCENE, SITE.phones, SITE.email, BRANDS, BRAND_GUIDE_UPLOAD. Changing one of those is a one-line edit.

import { quoteBatch } from '@kreators/shared';
import { matchVideos, type VideoMatch } from './videoFind';

// ---------- The site, its people and how to reach them ----------

export interface Phone {
  /** As printed: '+91 90191 71505'. */
  display: string;
  /** For tel: links: '+919019171505'. */
  tel: string;
  /** This number takes WhatsApp (the footer and Contact show it as WhatsApp). */
  whatsapp: boolean;
  /** Shown on Contact only, never in the footer. */
  contactOnly: boolean;
}

export const SITE = {
  name: 'Kreators.Army',
  email: 'kreatorsarmy@gmail.com',
  /** Terms only: the proprietor's address for agreements and invoices (D4). */
  legalEmail: 'brandingbum@gmail.com',
  /**
   * D3. Delete an entry and it disappears everywhere (whatsappHref returns null without a WhatsApp line). The founder's one number takes
   * both WhatsApp and calls, so it is shown once, as "WhatsApp / Call".
   */
  phones: [{ display: '+91 90191 71505', tel: '+919019171505', whatsapp: true, contactOnly: false }] as Phone[],
  city: 'Bengaluru, India',
  owner: { name: 'BrandingBum', url: 'https://brandingbum.com/' },
  operatorLine: 'Managed and owned by BrandingBum, Bengaluru.',
};

/** The WhatsApp line, or undefined when the founder has removed it. */
export const whatsappPhone = (): Phone | undefined => SITE.phones.find((p) => p.whatsapp);

/** The number to call where there is room for one (footer, FAQ, the form's thanks): the first not kept for Contact only. */
export const callPhone = (): Phone | undefined => SITE.phones.find((p) => !p.contactOnly);

export type FormatSlug = 'founders' | 'events' | 'retail';
const FORMAT_NAME: Record<FormatSlug, string> = { founders: 'Founders', events: 'Events', retail: 'Retail' };

/** A wa.me link with content §6.3's message, naming the format on a format page. Null when no number takes WhatsApp. Open it in a new tab, rel="noreferrer". */
export function whatsappHref(format?: FormatSlug): string | null {
  const phone = whatsappPhone();
  if (!phone) return null;
  const text = format ? `Hi Kreators.Army, I'd like to ask about a trial video for ${FORMAT_NAME[format]}.` : "Hi Kreators.Army, I'd like to ask about a trial video.";
  return `https://wa.me/${phone.tel.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

// ---------- The one primary action ----------

/** The one primary action, everywhere: same words, same red (content §6.1). The label stays as it is; the trial itself may now be called free
 *  (founder answer 2, 2026-11-30, which retires the old "never free" rule). */
export const PRIMARY_ACTION = { label: 'Request a trial video', to: '/contact' } as const;

/** The retainer's terms (founder follow-up 2, 2026-11-30), shared by every FACTS.retainer* sentence so they never drift. */
const retainerTerms = (prices: string) => `3 months minimum, paid monthly at ${prices}. Taxes are extra.`;

/** (Follow-up 2, 2026-11-30) "email or whatsapp on 9019171505 for faster response": built from SITE.email and the WhatsApp line, so it never drifts. */
const FASTER_WA = whatsappPhone();

/** The usage-rights fact, said once: FACTS.rights (as a label-like line) and FACTS.rightsPass (as a sentence for running text) are built from it. */
const RIGHTS_ON = 'on full payment, including ads';

/** (growth3 CORE-01) How long a trial usually takes (the founder's 2026-11-13 fact), said once: FACTS.trial, the closing band's title, the Home hero's
 *  note and every page sentence that gives the trial's speed are built from it. */
export const TRIAL_DAYS = '7 to 14 days';

/** (founder answers 2026-12-01) When the trial's days start: "when scope is confirmed". Every sentence that gives the trial's speed in running text
 *  says it (`usually ready ${TRIAL_DAYS} ${TRIAL_FROM}`); the short closing band title and the Home hero note may leave it to the body near them. */
export const TRIAL_FROM = 'after we confirm the scope';

/** (founder answers 2026-12-01) "general delivery timeline is 14 to 21 days only trial is 7 to 14": how long a paid batch usually takes (the pilot,
 *  a package, each retainer month's batch). Only the free trial is TRIAL_DAYS. When the 14 to 21 days starts is not confirmed, so no page says it;
 *  the exact dates stay in the pilot agreement (PILOT_FOOTNOTE). */
export const BATCH_DAYS = '14 to 21 days';

/** (founder answers 2026-12-01) "only videos": we make and deliver the videos, and the client's own team or agency runs any ads. Said once here, so
 *  FACTS.media and every "who runs the ads" line read the same. */
const WHO_RUNS_ADS = "Your team or agency runs any ads; we don't buy media.";

/** (founder answers 2026-12-01) "primary is vertical": other sizes are only something to ask about at scope confirmation, never a promise. Said once
 *  here, so FACTS.sizes and /pricing's line under the tiles read the same. */
const OTHER_SIZES = 'Need another size? Ask when we confirm the scope.';

/**
 * The founder's answers of 2026-11-30, one sentence each, so every page, the FAQ, llms.txt and the JSON-LD say the same thing. Answer numbers in
 * brackets (.work/growth/BACKLOG.md section 11 as re-listed to the founder). Change one here and every page that shows it follows.
 */
export const FACTS = {
  /** [2] Most trials are 1 to 3 videos, and free. The 7 to 14 days is the founder's 2026-11-13 fact. (Follow-up 1, 2026-11-30: "trials are free unless
   *  stated otherwise", so a direct answer on the trial's cost carries the qualifier; a CTA's "free trial" stays as it is.) (Founder answers
   *  2026-12-01) The days count from when we confirm the scope ("when scope is confirmed"). */
  trial: `The trial is free unless we agree otherwise in writing before it starts. Most trials are 1 to 3 videos, usually ready ${TRIAL_DAYS} ${TRIAL_FROM}.`,
  /** [2] Kept from before: the scope is still confirmed in writing. Only llms.txt uses it, right after FACTS.trial (which now ends on the scope), so it
   *  says "that scope" and does not repeat "in writing before ... starts". */
  trialScope: 'We confirm that scope in writing.',
  /** [3] The short restriction, linked to Terms section 4 where a page has room for a link. */
  trialUse: "Trial videos are for review only. They can't be posted or used in ads unless you buy a package.",
  /** [2] The pilot, in neutral words. */
  pilot: "The pilot is a month to check we're a good fit. It isn't a retainer contract.",
  /** (Follow-ups 1 and 2, 2026-11-30) "its always a retainer after pilot 3 months minimum" and "3 months paid monthly the pricing is exclusive of any
   *  taxes and as per the pricing page". No notice period, renewal rule or discount is stated, so none is said. Shown wherever the pilot is said not
   *  to be a retainer. Pages that render it as JSX link "our pricing page" (components/FactText.tsx). */
  retainer: `If we carry on after the pilot, it's on a retainer: ${retainerTerms('the prices on our pricing page')}`,
  /** The same fact where it sits on /pricing itself. */
  retainerOnPricing: `If we carry on after the pilot, it's on a retainer: ${retainerTerms('the package prices on this page')}`,
  /** The terms alone, for a sentence that has already named the retainer ("Is there a retainer?", whose meta description must differ from
   *  "Can we order more videos later?"). */
  retainerTerms: retainerTerms('the prices on our pricing page'),
  /** [4] The pilot agreement has delivery guarantee terms, and no refunds. */
  refunds: 'There are no refunds. Delivery guarantee terms are in the pilot agreement.',
  /** [6] */
  reply: 'We usually reply within 48 to 72 hours.',
  /** (Follow-up 2) Shown wherever FACTS.reply is. JSX renders the email as a mailto link and the number as the wa.me link (components/FactText.tsx);
   *  llms.txt and meta keep it as plain text. No email alerts are built (the founder: "no need for alerts yet"). */
  faster: `For a faster reply, email ${SITE.email}${FASTER_WA ? ` or WhatsApp ${FASTER_WA.display}` : ''}.`,
  /** [8] Schema areaServed stays Bengaluru. */
  where: "We shoot in Bengaluru. Soon we'll shoot in other major Indian cities too, at an extra cost.",
  /** [8] */
  languages: 'We shoot in English, Hindi or Hinglish. Hindi is optional.',
  /** [10] */
  realPeople: 'Real strangers, never AI or paid actors.',
  /** [10] */
  rights: `Usage rights included ${RIGHTS_ON}.`,
  /** (growth3 gate) The same fact as a full sentence, for running text and answers. */
  rightsPass: `Usage rights pass to you ${RIGHTS_ON}.`,
  /** [5] Everyone on camera consents. (Founder answers 2026-12-01) "Does the consent cover use in ads?" -> "yes", so the sentence says so. STILL NOT
   *  CONFIRMED: written releases signed on the spot, and how minors are handled, so neither is said anywhere. */
  consent: 'Everyone on camera agrees to be filmed and to the video being used, including in ads.',
  /** (founder answers 2026-12-01) "only videos": we make and deliver the videos; the client's team or agency runs and pays for any ads. */
  media: `We make and deliver the videos. ${WHO_RUNS_ADS}`,
  /** (founder answers 2026-12-01) The second half of FACTS.media alone, for a line that has already said what we deliver. */
  whoRunsAds: WHO_RUNS_ADS,
  /** (founder answers 2026-12-01) "primary is vertical". Vertical (9:16) is the main format; other sizes can be asked about when we confirm the scope.
   *  Never list or promise 4:5, 1:1, 16:9, landscape cuts or video lengths. */
  sizes: `Vertical (9:16) is our main format, made for Reels, Shorts and other short-form feeds. ${OTHER_SIZES}`,
  /** (v-site 2026-12-01) FACTS.sizes' second sentence alone, for /pricing's line under the tiles (which used to slice it out of FACTS.sizes). */
  otherSizes: OTHER_SIZES,
  /** (founder answers 2026-12-01) "clients cant come to the shoot". The rule is said about STREET shoots, then the two formats that work otherwise by
   *  design, so it never contradicts /founders (your founder is on camera: that is the format) or /events (we film at your own event, which your team
   *  runs: formatCopy EVENT_SPLIT). (v-site) No "one exception" (the event line made it two), and "which your team runs" in place of "with your team
   *  running it", which could read as your team running the shoot. No reason is given, and nothing is promised in its place. */
  shoots:
    "Street shoots are run by our crew only, and clients don't come along. A founder video is different: your founder is on camera. Event videos are filmed at your own event, which your team runs.",
} as const;

/** [7] What no package includes. /pricing#not-included, Home #pricing and the FAQ. */
export const NOT_INCLUDED = ['Travel', 'Thank-you gifts for the people we interview', 'Permits', 'Props', 'Raw footage'] as const;

/** Terms section 4 (trial content), for the links beside FACTS.trialUse. The anchor is Reading.tsx anchor('4. Trial content'). */
export const TRIAL_TERMS_HREF = '/legal/terms#4-trial-content';

/** The consent guide (founder answer 5): linked from How we work, the FAQ answer page and About. */
export const CONSENT_GUIDE = { to: '/blog/street-interview-consent-india', title: 'Filming street interviews in India: consent and releases' } as const;

/** What the visitor already told us, carried to the form in the URL (content §2). */
export interface ContactIntent {
  package?: '5' | '10' | '20' | 'more';
  /** From the calculator: any whole number of videos. */
  videos?: number;
  brands?: number;
  format?: FormatSlug;
  /** Opens the form in question mode. */
  topic?: 'question';
}

/**
 * /contact with the intent in the URL: ?package=10, ?videos=25&brands=2, ?format=founders, ?topic=question. v1's ?plan=startups|d2c links still
 * prefill (the form reads them as packages 5 and 10); nothing on the site writes them any more.
 */
export function contactHref(it?: ContactIntent): string {
  if (!it) return PRIMARY_ACTION.to;
  const q = new URLSearchParams();
  if (it.package) q.set('package', it.package);
  if (it.videos !== undefined && Number.isInteger(it.videos) && it.videos > 0) q.set('videos', String(it.videos));
  if (it.brands !== undefined && Number.isInteger(it.brands) && it.brands > 0) q.set('brands', String(it.brands));
  if (it.format) q.set('format', it.format);
  if (it.topic) q.set('topic', it.topic);
  const s = q.toString();
  return s ? `${PRIMARY_ACTION.to}?${s}` : PRIMARY_ACTION.to;
}

/** Pages with their own one action (the form, the email for applicants, the admin): no phone action bar, no footer ask. */
export const OWN_ACTION_ROUTES: readonly string[] = ['/contact', '/contact-us', '/careers', '/admin'];

/**
 * The footer ask (content §1.3). Hidden on OWN_ACTION_ROUTES, legal pages and the 404; the secondary is hidden on /video-library. (growth3 CORE-01)
 * The title is the speed promise (a CTA may say "free trial" without the qualifier, see FACTS.trial); the body asks for the product and the audience.
 * "You bring the product truth. We bring the street." is our own How we work line (CAST_LINES 'hww.lock'). No city here. `secondary` is the one label
 * for every link to the video library (CORE-03).
 */
export const CLOSING = {
  eyebrow: 'Get started',
  title: `Your free trial, usually ready in ${TRIAL_DAYS}`,
  /** (founder answers 2026-12-01) The title stays short; the body right under it says when the days start (from the scope confirmation). */
  body: "Tell us what you sell and who it's for. You bring the product truth. We bring the street. Most trials are 1 to 3 videos. We confirm the scope in writing, and the days count from then.",
  secondary: 'Browse video library',
  /** (growth3 gate) The ask at the end of a blog post, right above the closing band: its own line with the speed, so the two never repeat each other.
   *  (Founder answers 2026-12-01) With the start point. */
  ask: `Your free trial is usually ready ${TRIAL_DAYS} ${TRIAL_FROM}. Send a short brief, and we plan the questions around your product.`,
};

/**
 * The brand's channels: the footer and Contact icons (one per FOOTER_CAST_ORDER colour, four at most). (Follow-up 2, 2026-11-30) The Instagram handle
 * is now kreators.army (the old one is not live); "linkedin page is brandingbum and youtube is same": the LinkedIn company page and the YouTube
 * channel are BrandingBum's, the parent's (blog/seo.ts puts them on the parent Organization's sameAs, Instagram on Kreators.Army's).
 */
export const SOCIALS = [
  { label: 'Instagram', url: 'https://www.instagram.com/kreators.army' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/brandingbum' },
  { label: 'X', url: 'https://x.com/brandingbum' },
  { label: 'YouTube', url: 'https://www.youtube.com/@brandingbum' },
];

/** The founder's own profiles (About's founder card, the founder's Person in the JSON-LD): their LinkedIn and X, never the studio's channels. */
export const FOUNDER_PROFILES = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/brandingbum' },
  { label: 'X', url: 'https://x.com/brandingbum' },
];

/** Each brand's one logo, keyed by its one exact name (the founder: one name per brand, no variants). Official marks, 256 px squares
 * (sources in .work/v2/logos/mapping.json). A brand not listed here, or spelled differently in the video rows, gets the letter disc. */
export const BRAND_LOGOS: Record<string, string> = {
  FyndFlow: '/logos/fyndflow.jpg',
  Offlyn: '/logos/offlyn.jpg',
  Waxys: '/logos/waxys.jpg',
  BreadBerry: '/logos/breadberry.jpg',
  Clotrio: '/logos/clotrio.jpg',
  Hackdaily: '/logos/hackdaily.jpg',
  Orgaheal: '/logos/orgaheal.jpg',
  CircleStore: '/logos/circlestore.jpg',
  '8Club': '/logos/8club.jpg',
  Rode: '/logos/rode.jpg',
  'Ansh Mehra': '/logos/ansh-mehra.jpg',
};

/** "Trusted by": outside clients only. Hackdaily was a paying client (founder, 2026-11-30, settles D5). FyndFlow and BrandingBum are the founder's own
 *  brands, so they are never listed here, or anywhere the site presents its clients. */
export const BRANDS: { name: string; logo?: string }[] = ['CircleStore', 'Hackdaily', 'Waxys', 'Rode', 'Ansh Mehra', '8Club'].map((name) => ({
  name,
  logo: BRAND_LOGOS[name],
}));

export const brandLogo = (name: string): string | undefined => BRAND_LOGOS[name];

// ---------- Track record (live-site claims, kept with "Past results, not a promise.", D6) ----------

export interface Stat {
  end: number;
  suffix: string;
  label: string;
}

export const IMPACT: Stat[] = [
  { end: 100, suffix: 'M+', label: 'Views' },
  { end: 250, suffix: 'K+', label: 'Followers' },
  { end: 280, suffix: '%', label: 'Engagement' },
];

/**
 * What the studio has made, in the founder's words (follow-up 2, 2026-11-30): "more than 500 short videos created" and "more than 100 hours of footage
 * created". The home hero's proof row shows them after IMPACT[0] ("100M+ fine"). They replace the old creators count and star rating, which the founder
 * said are not true: neither may come back anywhere on the site.
 */
export const OUTPUT: Stat[] = [
  { end: 500, suffix: '+', label: 'Short videos made' },
  { end: 100, suffix: '+', label: 'Hours of footage shot' },
];

export const TEAM: Stat[] = [
  { end: 10, suffix: '+', label: 'Creative professionals' },
  { end: 100, suffix: '+', label: 'Projects completed' },
  { end: 99, suffix: '%', label: 'Client satisfaction' },
];

/** Beside every result the site shows (content §2.8). `short` for tight spots such as a stat tile caption. */
export const RESULTS_NOTE = {
  long: 'These are past results from our work. How a video does also depends on the platform, the audience, your account history, ad spend, the offer and how it gets shared. So we never promise views.',
  short: 'Past results, not a promise.',
};

/** The platform strip (content §2.7). */
export const PLATFORMS = [
  { name: 'Instagram Reels', body: 'Street interviews cut for Reels, with captions and pacing made for the feed.' },
  { name: 'YouTube Shorts', body: 'Vertical cuts sized and paced for Shorts.' },
  { name: 'Facebook Reels', body: "The same batch, ready for Facebook's Reels." },
  { name: 'Snapchat Spotlight', body: 'Short, vertical cuts for Spotlight.' },
];

/** The strip's two-tone heading: `strong` in ink, `rest` muted. */
export const PLATFORMS_HEAD = { strong: 'Vox pop as a service for brands.', rest: 'One shoot, cut for every short-form feed your customers already watch. Post the videos, run them as ads, or both.' };

/**
 * Third-party research the pages cite (each opened and quoted on 2026-11-30 or 2026-12-01; .work/v2/blog/CLAIMS.md section 9). One link each, so the
 * same source never drifts between pages. About people and ads in general, never about our videos, and never beside a promise.
 */
export const SOURCES = {
  /** N06: about 1.7 seconds with a post in a mobile feed. `figure` is the number itself, typed here once: Home's Stop card, /why-voxpop and How we
   *  work read it from here. A no-break space keeps the number and its unit on one line. */
  attention: { label: 'Facebook IQ, 2016', url: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative', figure: '1.7\u00a0seconds' },
  /** N01: 88% trust recommendations from people they know above any other channel. */
  trust: { label: 'Nielsen, Trust in Advertising, 2021', url: 'https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/' },
} as const;

/**
 * (growth3 CORE-04) Home's audience band, under "People trust people. So we film people.": stop, believe, act, in our own words. Each stage says what
 * the format does about it; none promises a result. `source` names the research a stage rests on (SOURCES).
 */
export const AUDIENCE_STAGES: { name: string; body: string; source?: keyof typeof SOURCES }[] = [
  { name: 'Stop', body: `In a phone feed, people give a post about ${SOURCES.attention.figure}. So we open on something happening, a face mid-answer, and bring your product in early.`, source: 'attention' },
  { name: 'Believe', body: "Nobody on camera reads lines, and people notice. A stranger's honest answer is the closest an ad gets to a tip from a friend.", source: 'trust' },
  { name: 'Act', body: 'Then make the next step easy. Every video can close on what it is and where to find it: your website, a marketplace or a store.' },
];

// ---------- The journey and the pilot ----------

/** Five steps, trial to batch (content §2.4). Home How it works, Why Kreators, Contact. (growth3 CORE-08) The brief starts from why people hesitate,
 *  and the shoot runs from a plan, not a script (How we work chapter 5 says the same). (growth3 gate) The brief has no hesitation field, so the line
 *  asks for it in the client's own words, as its "Desired viewer response" field does. */
export const JOURNEY = [
  { name: 'Send the brief', body: 'Tell us your goal, what every video must include and, in your own words, what stops people buying.' },
  // (founder answers 2026-12-01) The trial's days count from the scope confirmation, so the step says the scope comes first.
  { name: 'The trial', body: `We confirm the scope in writing, then make a free trial on your brand: usually 1 to 3 videos, ready ${TRIAL_DAYS} later.` },
  { name: 'Feedback and a package', body: 'Send all your feedback through one contact. Then pick a 5, 10 or 20 video package for one brand.' },
  { name: 'Prepay and plan', body: `Sign the pilot agreement and pay up front. The pilot is a month to check we're a good fit, not a retainer. ${FACTS.retainer} Before each shoot, we lock the goal, products and must-haves.` },
  {
    // (founder answers 2026-12-01) The process ends on the hand-over, as the competitor's does: we deliver the videos, and the client's team or agency
    // runs any ads (we don't buy media). A batch is BATCH_DAYS.
    name: 'Shoot, edit, deliver',
    body: `We shoot from a plan, not a script: the questions are set, the answers aren't. The batch is made in one planned cycle, usually ${BATCH_DAYS}, with check-ins where useful. Minor edits are included. Usage rights, including ads, pass to you on full payment. ${WHO_RUNS_ADS}`,
  },
];

/** After the trial: the paid pilot, seven steps (content §2.5). /trial#after. */
export const PILOT_STEPS = [
  { name: 'Trial review', body: 'We share the trial videos for you to review.' },
  { name: 'Consolidated feedback', body: 'You send feedback through one main contact. Edit changes follow our rules on revisions.' },
  { name: 'Package selection', body: 'You choose a 5, 10 or 20 video package for a single brand.' },
  {
    name: 'Pilot agreement and prepayment',
    body: `We sign a pilot agreement: a month to check we're a good fit, not a retainer contract. You pay the full package fee up front, and work starts when it arrives. There are no refunds. ${FACTS.retainer}`,
  },
  { name: 'Pre-production alignment', body: 'Before each shoot, we lock the goal, products, audience, message and must-haves. Your brief is where we start.' },
  { name: 'Shoot, edit and delivery', body: `We make the agreed batch in one planned cycle, usually ${BATCH_DAYS}, with check-ins where useful. Minor edits are included.` },
  // (founder answers 2026-12-01) The rights pass to you; your team or agency runs any ads.
  { name: 'Usage rights', body: `The rights to use the final videos, including in ads, pass to you on full payment, on the terms of your signed agreement. ${WHO_RUNS_ADS}` },
];

/** Always under the pilot steps, outside any animation. (Founder answers 2026-12-01) BATCH_DAYS; when it starts is not stated (not confirmed). */
export const PILOT_FOOTNOTE = `A batch usually takes ${BATCH_DAYS}. We confirm the exact delivery dates in the pilot agreement, once planning for the shoot is done.`;

// ---------- Packages and pricing (content §2.1 to §2.3, §3.4, §4) ----------

export const PACKAGES = [
  { videos: 5, fee: 50000, perVideo: 10000, name: '5 video package', line: 'A first batch, with a different idea in each video.' },
  { videos: 10, fee: 85000, perVideo: 8500, name: '10 video package', line: 'Twice the ideas to test, at a lower rate per video.' },
  { videos: 20, fee: 150000, perVideo: 7500, name: '20 video package', line: 'The lowest rate per video of the three.' },
] as const;

export type Package = (typeof PACKAGES)[number];

/** "5, 10 or 20", from PACKAGES, so a change to the packages follows everywhere it is said this way. */
export const PACKAGE_SIZES = PACKAGES.map((p) => String(p.videos))
  .join(', ')
  .replace(/, ([^,]*)$/, ' or $1');

/** Beyond 20 videos: blocks of 5. */
export const ADD_ON = { blockOf: 5, fee: 35000, perVideo: 7000, after: 20 } as const;

/** The calculator's rule, exactly as content §4 (shared pricing.ts does the sums; total = fee × brands is the caller's). */
export const quote = (n: number) => quoteBatch(n, { PACKAGES, ADD_ON });

/** Every package includes the same things (content §2.2). Home shows the first five on phones. */
export const PACKAGE_INCLUDES = [
  'Ideas, questions and moments planned around your goal',
  'Creative variety across the batch, not one question repeated',
  'An interviewer, the right people and direction on the street',
  'A street shoot with pro framing and sound',
  'Editing for short-form: strong openings, tight pacing, captions, clean endings',
  'Planning together before each shoot',
  'Check-ins where useful',
  'Minor edit changes',
  // (founder answers 2026-12-01) "primary is vertical": 9:16 named as the format. No other size is listed.
  'Vertical (9:16) videos ready for Reels, Shorts and other short-form feeds',
  'Usage rights on full payment, including ads',
];

/**
 * The six lines that sit with every full price table (content §2.3). Each `title` is the bold lead-in exactly as written, punctuation included, and runs
 * into its `body`: render `<strong>{title}</strong> {body}`.
 */
export const PRICING_RULES = [
  { title: 'One brand per package.', body: "You can't combine, pool or split packages across brands. That goes for agencies too: each brand needs its own package." },
  { title: 'Beyond 20 videos,', body: 'add blocks of 5 at ₹35,000 a block (₹7,000 a video).' },
  { title: 'Quantities in between', body: 'the packages are quoted in writing before work begins.' },
  { title: 'Taxes:', body: 'GST and any other taxes that apply are extra.' },
  { title: 'Fully prepaid:', body: 'you pay the whole package fee up front, before planning starts. There are no refunds.' },
  { title: 'Usage rights', body: 'for the final videos pass to you on full payment, including for ads.' },
];

/** How payment works, four steps (content §3.4 #payment). */
export const PAYMENT_STEPS = [
  'You confirm the package and sign the pilot agreement.',
  'We send an invoice.',
  'You pay the full package fee up front, before planning or filming starts.',
  'Work starts when the payment arrives.',
];

/** The box under the payment steps. */
export const LATE_PAYMENT = {
  title: 'If a payment is late or partial',
  // (founder answer 7) Raw footage is not part of any package, so it is not something we could hold back.
  lines: ['Work may be paused', 'We may hold back the edited videos', 'Usage rights stay on hold'],
};

// ---------- The creative system (content §2.6) ----------

export const WE_CONTROL = [
  'The objective and creative direction',
  'How the idea and question are framed',
  'How we approach people',
  'How each moment is set up',
  'The interviewer and follow-up questions',
  'Direction on the street',
  'Who we pick to interview',
  'The edit, the pace and the final look',
];

export const WE_CANNOT = 'Exactly how a stranger will respond in the moment.';

/** The interaction chain, in order. */
export const INTERACTION = ['Setup', 'Question', 'Participant', 'Follow-up', 'Reaction', 'Edit'];

export const MECHANISMS = [
  'Guessing and reveals',
  'A/B comparisons',
  'Challenges',
  'Rankings',
  'Debates and opposing opinions',
  'Personal experiences',
  'Product reactions',
  'Humour and playful interactions',
  'Unexpected questions',
  'Audience participation',
  'Different follow-up structures',
] as const;

export type Mechanism = (typeof MECHANISMS)[number];

/** The four example cards beside the chain; `mechanism` names the demo each card plays (visual §2.2). */
export const INTERACTION_EXAMPLES: { text: string; mechanism: Mechanism }[] = [
  { text: 'A prediction creates curiosity.', mechanism: 'Guessing and reveals' },
  { text: 'An A/B choice creates debate.', mechanism: 'A/B comparisons' },
  { text: 'An unexpected challenge creates humour.', mechanism: 'Challenges' },
  { text: 'A reveal creates surprise.', mechanism: 'Guessing and reveals' },
];

export const VIDEO_JOBS = ['Create curiosity', 'Address a specific problem', 'Generate product interest', 'Demonstrate a benefit', 'Build social proof', 'Drive consideration'];

export const EDIT_PRIORITIES = ['Strong opening moments', 'No dead air or repeats', 'Clear context', 'Tight storytelling', 'Strong reaction moments', 'The right pace', 'Clean endings'];

export const QUALITY = ['Framing', 'Audio', 'Camera positioning', 'Lighting where possible', 'Participant presentation', 'Background distractions', 'Overall composition'];

export const LOCK_LIST = [
  'Main goal',
  'Product or products to feature',
  'Who the videos are for',
  'Core message or main selling point',
  'How you want viewers to react',
  'Brand and product facts we must get right',
  'Must-haves',
  'Things to avoid',
  'Any special shoot needs',
];

/** The creative loop; the last step arrows back to the first. */
export const LOOP = ['Hypothesis', 'Interaction', 'Production', 'Edit', 'Learn', 'Improve'];

/**
 * Home #interaction: real filmed questions, each answered by its real video, as an ordered list of candidates. The thread shows the first four that
 * match a live video (lib/thread.ts), asked in display order by Bolu, Tiko, Sochu and Gola; a candidate with no live video is skipped, and no video
 * answers twice. Each finds its video by id first, then by the live re-imported ids (alsoIds), then by brand and a title phrase, in the order listed
 * (so a re-import under a new id, e.g. from the admin CSV, still answers it). Brands match loosely: "Ansh" finds "Ansh Mehra". The `fallback` ones
 * are phrased straight from a live "X Vs Y" title and fill in only when the first four are not all live; the Founders page shows the others only.
 */
export const INTERACTION_THREAD: { q: string; videoId?: string; alsoIds?: string[]; brand: string; titles: string[]; fallback?: true }[] = [
  { q: 'New phone or a Goa trip?', videoId: 'seed-circlestore-2', alsoIds: ['70eee17b-a646-4e82-996e-1826a076544b'], brand: 'CircleStore', titles: ['goa'] },
  { q: "Hot take on Valentine's Day?", videoId: 'seed-brandingbum', brand: 'BrandingBum', titles: ['valentine'] },
  { q: 'Worst thing you ever bought second-hand?', videoId: 'seed-circlestore-1', alsoIds: ['6c83cda2-0905-466b-b504-b3779374263d'], brand: 'CircleStore', titles: ['bad second hand', 'bad second-hand', 'worst'] },
  { q: 'What does AI change about design?', videoId: 'seed-ansh-mehra', brand: 'Ansh Mehra', titles: ['ai and design', 'ai & design', 'design'] },
  { q: 'Salt or sweet?', brand: 'BreadBerry', titles: ['salt vs sweet'], fallback: true },
  { q: 'Plant protein or whey?', brand: 'Orgaheal', titles: ['plant vs whey'], fallback: true },
  { q: 'Branded or unbranded?', brand: 'CircleStore', titles: ['branded vs unbranded'], fallback: true },
];

// ---------- Testimonials ----------

export const TESTIMONIALS = [
  { metric: '100x', unit: 'Views', quote: 'We tried vox pop videos and they perform way better than our usual content.', who: 'D2C Founder' },
  { metric: '500K+', unit: 'Followers', quote: 'The videos feel natural. People actually stop and watch instead of scrolling past.', who: 'Marketing Lead' },
  { metric: '150%', unit: 'Engagement', quote: 'Honestly surprised by the engagement. The reactions make the content feel real.', who: 'Brand Manager' },
  { metric: '200K+', unit: 'Subscribers', quote: 'This format works well for social. It feels more like a conversation than an ad.', who: 'Content Lead' },
  { metric: '80x', unit: 'Reach', quote: 'Our videos started reaching new audiences once we switched to this style.', who: 'Startup CMO' },
  { metric: '1M+', unit: 'Views', quote: 'People love seeing real reactions. Our videos now just feel more intriguing.', who: 'Growth Head' },
];

export const FOUNDER_QUOTE = { quote: 'Our engagement rates multiplied and connected with the right audience without feeling salesy.', who: 'Founder of Startup' };

// ---------- FAQ (content §7.1): six groups, every v1 slug kept; growth round 2 (2026-11-30) added the founder's answers 2 to 8 and 10; growth3
// (2026-12-01) added seven answers on the topics buyers ask that we lacked, and the 'Working together' group; the founder's answers of 2026-12-01
// added three (do-you-run-our-ads, can-we-come-to-the-shoot, what-sizes-do-you-deliver) ----------

/** (growth3 CORE-25) Six groups: 'Working together' holds how we work with your team, control of the message, revisions, a change of direction,
 *  confidentiality and why brands pick us. Slugs never change when an answer moves group. */
export const FAQ_GROUPS = [
  { label: 'The format', id: 'the-format' },
  { label: 'The trial', id: 'the-trial' },
  { label: 'Packages and pricing', id: 'packages-and-pricing' },
  { label: 'Production', id: 'production' },
  { label: 'Working together', id: 'working-together' },
  { label: 'Rights and results', id: 'rights-and-results' },
] as const;

export type FaqGroup = (typeof FAQ_GROUPS)[number]['label'];

export interface Faq {
  slug: string;
  group: FaqGroup;
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    slug: 'what-is-voxpop-content',
    group: 'The format',
    q: 'What is vox pop content?',
    a: 'Vox pop means "voice of the people". We take a question to the street, real people answer on camera, and we cut the best reactions into short videos. Nobody knows what a stranger will say next, so viewers stay to hear the answer. The answers aren\'t scripted, and that\'s what makes the format work.',
  },
  {
    slug: 'will-this-work-for-my-brand',
    group: 'The format',
    q: 'Will this format work for my brand?',
    a: 'It works best for brands with physical products, because real people can try the product and react honestly on camera. Apps and services can work too, when the question is about the problem you solve. Got several products? We can plan the batch across them, with one main goal per video.',
  },
  {
    slug: 'are-these-real-people',
    group: 'The format',
    q: 'Are these real people, or actors or AI?',
    a: 'Real people. We film real strangers, never AI or paid actors. We plan the questions, but we never script the answers.',
  },
  {
    slug: 'are-the-answers-scripted',
    group: 'The format',
    q: 'Are the answers scripted?',
    a: "No. We plan the objective, the questions, the setup and who we approach, but we don't script what strangers say. Your product can be part of the conversation; we just won't force a set brand pitch onto someone.",
  },
  {
    slug: 'who-asks-the-questions',
    group: 'The format',
    q: 'Who asks the questions?',
    a: "Our interviewer, or your founder if you'd like them on camera, with our team beside them. When the interviewer speaks for your brand, we agree how they introduce themselves before the shoot. That way, it's clear who they're speaking for.",
  },
  {
    slug: 'do-people-agree-to-be-filmed',
    group: 'The format',
    q: 'Do the people on camera agree to be filmed?',
    // (growth3 CORE-24) No longer one line: the consent fact, who they are, and what that means for your rights. (Founder answers 2026-12-01)
    // FACTS.consent now says the consent covers use in ads. Releases and minors are still not confirmed, so the answer says nothing about them.
    a: `Yes. ${FACTS.consent} ${FACTS.realPeople} ${FACTS.rightsPass}`,
  },
  {
    slug: 'do-participants-get-anything',
    group: 'The format',
    q: 'Do the people you interview get anything?',
    a: "Sometimes. A small thank-you helps people stop and spend time with us. It works best as something they can hold or use on the spot. It never decides what they say. We agree the exact gift before the shoot. Thank-you gifts aren't part of the package price.",
  },
  {
    slug: 'which-languages',
    group: 'The format',
    q: 'Which languages do you shoot in?',
    a: 'English, Hindi or Hinglish. Hindi is optional, so tell us which one suits your audience.',
  },
  {
    slug: 'do-i-need-to-sell-online',
    group: 'The format',
    q: 'Do I need to sell online?',
    a: 'No. Each video can end by telling people where to buy: your website, a marketplace or a store.',
  },
  {
    // (growth3 CORE-24) The format pages, as an answer.
    slug: 'what-else-do-you-film',
    group: 'The format',
    q: 'Do you only film street interviews?',
    a: 'No. Street interviews are our core format, and the same approach works in other settings: your founder holding the mic, your launch, pop-up or meetup, and products people can pick up and try. Each has its own page: Founders, Events and Retail.',
  },
  {
    // (growth3 FMT-02; gate: moved here from the format pages' own list, so it has its /faq page). A general claim about the format, never a result.
    slug: 'how-does-vox-pop-fit-with-other-content',
    group: 'The format',
    q: 'How does vox pop fit with our other content?',
    a: 'Alongside it. Creator videos, product demos and offer ads each do their own job. A vox pop adds strangers answering a real question, which none of those can show. Keep what already works, and use vox pop as one more way for people to meet your brand.',
  },
  {
    // (growth3 FMT-E8)
    slug: 'who-are-event-videos-for',
    group: 'The format',
    q: 'Who are event vox pops for?',
    a: 'Brands that launch, host or show up where people gather: launches, pop-ups, meetups, conferences, expos and shows. If people stop to talk there, it can work.',
  },
  {
    // (growth3 FMT-R5) Plans an ending per video, never extra versions per shop (a founder question).
    slug: 'can-each-video-point-to-a-different-store',
    group: 'The format',
    q: 'We sell in several places. Can each video point to a different one?',
    a: 'Yes. Tell us in the brief where you sell: your website, a marketplace, a store or all three. We plan which videos end on which place, so each one closes on a clear next step.',
  },
  {
    // (growth3 FMT-R5) The question names retail, so it reads on its own on /faq.
    slug: 'is-retail-vox-pop-only-for-launches',
    group: 'The format',
    q: 'Is retail vox pop only for launches?',
    a: 'No. Use it for a launch, for a product that has been around for years, or around a festival. Any time you want people looking for your product, a first try on camera gives them a reason to.',
  },
  {
    slug: 'is-the-trial-free',
    group: 'The trial',
    q: 'Is the trial free?',
    // (founder answers 2026-12-01) FACTS.trial now ends on the scope confirmation, so this says "that scope".
    a: `Yes. ${FACTS.trial} We confirm that scope in writing, and nothing in the trial commits you to a package.`,
  },
  {
    slug: 'how-does-the-trial-work',
    group: 'The trial',
    q: 'How does the trial work?',
    // (founder answers 2026-12-01) The days count from the scope confirmation.
    a: `You fill in a short brief, and we confirm the scope in writing. Then we make the trial on your brand, usually 1 to 3 videos, ready ${TRIAL_DAYS} later, and you review it. It's free unless we agree otherwise in writing before it starts, and nothing in it commits you, or us, to a package.`,
  },
  {
    slug: 'what-do-you-need-for-the-trial',
    group: 'The trial',
    q: 'What do you need from me for the trial?',
    a: 'The brief. It covers your goal, how much the brand should show, what every video must include, and what viewers should think, feel or do. Add a simple brand guide and 3 to 5 reference videos. The request form walks you through it.',
  },
  {
    slug: 'can-i-post-the-trial-video',
    group: 'The trial',
    q: 'Can I post the trial video?',
    a: "No. Trial videos are for review only. They can't be posted or used in ads unless you buy a package. If we don't go ahead, they stay unused. Section 4 of our Terms has the details.",
  },
  {
    slug: 'how-soon-will-you-reply',
    group: 'The trial',
    q: 'How soon will you reply?',
    a: `${FACTS.reply} ${FACTS.faster}`,
  },
  {
    slug: 'how-much-does-it-cost',
    group: 'Packages and pricing',
    q: 'How much do the videos cost?',
    a: '5 videos for ₹50,000 (₹10,000 each), 10 for ₹85,000 (₹8,500 each), or 20 for ₹1,50,000 (₹7,500 each). Beyond 20, add blocks of 5 at ₹35,000 a block. GST is extra where it applies.',
  },
  {
    // (growth3 CORE-24) What a package is, plainly: the deliverable, then what we do, then the rights. Only the sizes PACKAGE_INCLUDES states.
    // (founder answers 2026-12-01) Vertical 9:16, the main format; other sizes are answered in what-sizes-do-you-deliver.
    slug: 'whats-in-a-package',
    group: 'Packages and pricing',
    q: 'What do I get in a package?',
    a: `Edited videos, ready to post. You get ${PACKAGE_SIZES} videos for one brand, each built on its own idea. We plan the questions, find the people, run the interviews, shoot with pro framing and sound, and edit for short-form, with captions. The videos come vertical (9:16), ready for Reels, Shorts and other short-form feeds. Minor edit changes are included. ${FACTS.rightsPass}`,
  },
  {
    slug: 'is-there-a-minimum-commitment',
    group: 'Packages and pricing',
    q: 'Is there a minimum commitment?',
    a: `Not for the trial, which commits you to nothing. If you go ahead, you start with the pilot: one prepaid package for one brand. ${FACTS.pilot} After the pilot, work is on a retainer: ${FACTS.retainerTerms}`,
  },
  {
    slug: 'do-you-work-with-small-brands',
    group: 'Packages and pricing',
    q: 'Do you work with small brands and startups?',
    a: 'Yes. Packages start at ₹50,000 for 5 videos. The trial is free unless we agree otherwise in writing, so you can see the format on your own brand before you spend anything.',
  },
  {
    slug: 'is-this-a-monthly-plan',
    group: 'Packages and pricing',
    q: 'Is it a monthly plan?',
    a: `After the pilot, yes. You start with the pilot: one batch of videos for one brand, paid in full in advance. ${FACTS.pilot} ${FACTS.retainer} A batch usually takes ${BATCH_DAYS}.`,
  },
  {
    slug: 'is-there-a-retainer',
    group: 'Packages and pricing',
    q: 'Is there a retainer?',
    a: `Yes. Work after the pilot is always on a retainer: ${FACTS.retainerTerms} ${FACTS.pilot} You pay for the pilot up front, as one package for one brand.`,
  },
  {
    slug: 'what-is-not-included',
    group: 'Packages and pricing',
    q: "What isn't included in a package?",
    a: 'Travel, thank-you gifts for the people we interview, permits, props and raw footage. If your shoot needs any of them, we agree it with you before the shoot.',
  },
  {
    slug: 'do-i-get-raw-footage',
    group: 'Packages and pricing',
    q: 'Do I get the raw footage?',
    a: "No. Raw footage isn't part of any package. You get the edited videos, ready to post.",
  },
  {
    slug: 'can-i-order-a-different-number',
    group: 'Packages and pricing',
    q: 'Can I order 7 or 15 videos?',
    a: 'We quote any number between the packages in writing before work begins. Beyond 20, you add videos in blocks of 5.',
  },
  {
    slug: 'can-we-order-more',
    group: 'Packages and pricing',
    q: 'Can we order more videos later?',
    a: `Yes. ${FACTS.retainer} Need more than 20 videos in one batch? Add blocks of 5 at ₹35,000 a block.`,
  },
  {
    slug: 'can-an-agency-split-a-package',
    group: 'Packages and pricing',
    q: 'Can an agency split a package across brands?',
    a: "No. Each package is for one brand, and packages can't be combined, pooled or split, including for agencies working with several brands. Each brand needs its own package.",
  },
  {
    slug: 'are-taxes-included',
    group: 'Packages and pricing',
    q: 'Are taxes included?',
    a: "No. Fees don't include taxes. GST is added where it applies.",
  },
  {
    slug: 'how-does-payment-work',
    group: 'Packages and pricing',
    q: 'How does payment work?',
    a: `Everything is prepaid. When you confirm the package and sign the pilot agreement, we send an invoice. You pay the full fee up front, and work starts when the payment arrives. If a payment is late or partial, work may pause, delivery may be held and usage rights stay on hold. There are no refunds. Delivery guarantee terms are in the pilot agreement. ${FACTS.retainer}`,
  },
  {
    slug: 'can-i-get-a-refund',
    group: 'Packages and pricing',
    q: 'Can I get a refund?',
    a: "No. Packages are prepaid, and there are no refunds. Delivery guarantee terms are in the pilot agreement. That's why the free trial comes first: you see the format on your own brand before you pay.",
  },
  {
    slug: 'how-long-does-production-take',
    group: 'Production',
    q: 'How long does it take?',
    // (founder answers 2026-12-01) The trial is ready TRIAL_DAYS after the scope is confirmed; every paid batch (the pilot and each retainer month) is
    // BATCH_DAYS, with no start point stated (not confirmed).
    a: `The trial is usually ready ${TRIAL_DAYS} ${TRIAL_FROM}. For paid work, we make each agreed batch in one planned cycle, not one video at a time. A batch usually takes ${BATCH_DAYS}. We confirm the exact delivery dates in the pilot agreement, once planning for the shoot is done.`,
  },
  {
    slug: 'do-you-handle-the-shoot',
    group: 'Production',
    q: 'Do you handle the shoot as well as the edit?',
    a: 'Yes. We plan the ideas and questions, pick and approach the people, run the interviews and direct on the street. Then we shoot and edit.',
  },
  {
    slug: 'where-do-you-shoot',
    group: 'Production',
    q: 'Where do you shoot?',
    a: "In Bengaluru. Soon we'll shoot in other major Indian cities too, at an extra cost. Travel isn't part of the package price.",
  },
  {
    // (growth3 CORE-24, CORE-25) How we fit around a client's team, first in the 'Working together' group.
    slug: 'how-do-you-work-with-our-team',
    group: 'Working together',
    q: 'How do you work with our team?',
    // (founder answers 2026-12-01) The split ends where ours does: we deliver the videos, and your team or agency runs any ads.
    a: `You bring the goal, the facts about your product and the must-haves. We do the rest: the ideas, the questions, finding people, the interviews, the shoot and the edit. Before each shoot, we plan together and lock the brief. You send feedback through one main contact, and we share work at agreed check-ins. Nobody on your side has to run a shoot. ${FACTS.whoRunsAds}`,
  },
  {
    // (founder answers 2026-12-01, "only videos") FACTS.media, the rights, and the brief line can-event-videos-run-as-ads already uses.
    slug: 'do-you-run-our-ads',
    group: 'Working together',
    q: 'Do you run our ads?',
    a: `No. ${FACTS.media} ${FACTS.rightsPass} Tell us in the brief if you plan to run ads, so we plan the openings and endings with that in mind.`,
  },
  {
    slug: 'how-do-we-keep-control-of-the-message',
    group: 'Working together',
    q: 'How do we keep control of the message?',
    a: 'Through the brief. Before each shoot, we lock your goal, the products, your key message, the must-haves and the things to avoid. The answers on the street are real, but the questions and the edit follow your brief.',
  },
  {
    slug: 'does-our-founder-need-to-be-good-on-camera',
    group: 'Production',
    q: 'Does our founder need to be good on camera?',
    a: "No. There's no script to learn. Our anchor and crew stand beside your founder, and we plan the questions with you first.",
  },
  {
    slug: 'can-you-film-at-our-event-or-store',
    group: 'Production',
    q: 'Can you film at our event, store or office?',
    a: "Yes, if the venue allows it. Permits aren't part of the package, so the venue's permission comes first.",
  },
  {
    slug: 'is-this-event-coverage',
    group: 'Production',
    q: 'Is event vox pop the same as event coverage?',
    a: 'No. Coverage films the stage. We talk to the people in the room and cut their honest reactions into short videos.',
  },
  {
    // (growth3 FMT-F5) FACTS.where, and the venue rule of can-you-film-at-our-event-or-store.
    slug: 'where-do-we-film-a-founder-video',
    group: 'Production',
    q: 'Where do we film a founder video?',
    a: `Mostly on the street, where strangers walk past and stop. ${FACTS.where} We can also film at your store, office or event if the venue allows it. Permits aren't part of the package.`,
  },
  {
    // (growth3 FMT-E8) LOCK_LIST and NOT_INCLUDED (permits).
    slug: 'what-do-you-need-from-us-at-an-event',
    group: 'Production',
    q: 'What do you need from us for an event shoot?',
    a: "The event details and timings, access for our crew, the venue's permission and your brief: the goal, the products to feature and the must-haves. Permits aren't part of the package, so the venue's permission comes first.",
  },
  {
    // (growth3 FMT-R5)
    slug: 'do-you-have-to-film-in-a-shop',
    group: 'Production',
    q: 'Do you have to film in a shop?',
    a: "No. We film most of it on the street, where people first come across the product. If you'd like a store in the shot, we can film there too, if the store allows it. Permits aren't part of the package.",
  },
  {
    // (founder answers 2026-12-01, "clients cant come to the shoot") FACTS.shoots: the rule for street shoots, then the two formats that work
    // otherwise by design: /founders (your founder is on camera) and /events (we film at your own event). What you do before and after comes from
    // facts the site already states (PACKAGE_INCLUDES "Planning together before each shoot", LOCK_LIST, one main contact, minor edits included).
    // No reason is given, and nothing is offered instead. (v-site) The event line now lives in FACTS.shoots, so llms.txt says it the same way.
    slug: 'can-we-come-to-the-shoot',
    group: 'Production',
    q: 'Can we come to the shoot?',
    a: `${FACTS.shoots} Before any shoot, we plan together and lock your goal, products, must-haves and the things to avoid. Afterwards, you review the videos and send feedback through one main contact. Minor edit changes are included.`,
  },
  {
    slug: 'can-i-request-revisions',
    group: 'Working together',
    q: 'Can I request revisions?',
    a: 'Yes. Minor edit changes are included, such as text, trims, clip order and captions. Bigger changes are discussed separately first. That means a whole new idea, format or setup, new footage or a reshoot. Please send feedback through one main contact.',
  },
  {
    slug: 'can-we-change-direction-after-the-shoot',
    group: 'Working together',
    q: 'What if we change direction after the shoot?',
    a: "It's best to lock the creative direction, branding and must-haves before filming. New asks after the shoot may need extra editing, changed deliverables, or a reshoot if they need footage we didn't film.",
  },
  {
    slug: 'how-long-is-each-video',
    group: 'Production',
    q: 'How long is each video?',
    a: "As tight as the story allows. Every video is made for short-form viewing, but we won't cut to a fixed length if that loses the context or payoff that makes the interaction work.",
  },
  {
    // (founder answers 2026-12-01, "primary is vertical") FACTS.sizes. No other size, ratio or length is listed or promised.
    slug: 'what-sizes-do-you-deliver',
    group: 'Production',
    q: 'What sizes do you deliver?',
    a: `${FACTS.sizes} Every video in a package comes edited, with captions, ready to post.`,
  },
  {
    slug: 'will-every-video-look-different',
    group: 'Production',
    q: 'Will every video look different?',
    a: 'Each video gets its own mechanism, such as a reveal, an A/B comparison or a challenge. The look changes too, with new people, backdrops, framing and places. We shoot in batches, so we agree any special place or big prop before the shoot.',
  },
  {
    slug: 'where-can-i-use-the-videos',
    group: 'Rights and results',
    q: 'Where can I use the videos?',
    // (growth3 CORE-24) Organic and paid, said first. Nothing beyond the signed agreement's terms (websites, emails and marketplaces are still a founder
    // question). (Founder answers 2026-12-01) Who runs the ads: your team or agency (FACTS.whoRunsAds).
    a: `On your feed and in ads. Post them on your own brand channels, across Instagram, YouTube Shorts and other platforms, run them as ads, or both, on the terms of your signed agreement. Usage rights are included on full payment. ${FACTS.whoRunsAds}`,
  },
  {
    // (growth3 FMT-E8) FACTS.rightsPass. (Founder answers 2026-12-01) And who runs the ads: your team or agency; we don't buy media.
    slug: 'can-event-videos-run-as-ads',
    group: 'Rights and results',
    q: 'Can we run event videos as ads?',
    a: `Yes. ${FACTS.rightsPass} ${FACTS.whoRunsAds} Tell us in the brief if you plan to run ads, so we plan the openings and endings with that in mind. Some venues have their own filming rules, so check those before the day.`,
  },
  {
    slug: 'do-i-post-on-your-channel',
    group: 'Rights and results',
    q: 'Do I need to post on your channel?',
    a: 'No. The videos are delivered to you, so they become long-term content assets for your own brand channels.',
  },
  {
    slug: 'do-you-guarantee-views',
    group: 'Rights and results',
    q: 'Do you guarantee views or sales?',
    a: "No. We build every video to grab attention, keep people watching and serve your goal. But results also hang on things we don't control. That means the platform, the people who see it, your account history, ad spend, the offer and how it gets shared. So we can't guarantee results. That covers views, virality, reach and engagement. It also covers sales, conversions, cost per customer and return on ad spend.",
  },
  {
    // (growth3 CORE-24) How to read a batch: attention first, then behaviour over weeks. General measurement sense, never a promise.
    slug: 'how-should-we-judge-the-videos',
    group: 'Rights and results',
    q: 'How should we judge whether the videos work?',
    a: 'Start with attention: did people stop, and did they keep watching? Then look at what people do over the next few weeks, next to your other content. Sales usually come from many touches, not one video. We never promise results, because they also depend on the platform, the audience, ad spend and your offer.',
  },
  {
    slug: 'how-to-get-the-most-from-a-batch',
    group: 'Rights and results',
    q: 'How do brands get the most from a batch?',
    // (founder answers 2026-12-01) Your team or agency runs the ads, so the advice says who does it.
    a: 'Treat it as a set of ideas to test, not one ad. Each video uses a different way to spark a reaction, so post them all and see which ones people watch to the end. Have your team or agency run those as ads too, and keep your other content going alongside. Then tell us what worked. Every batch shows us what to try next.',
  },
  {
    slug: 'will-you-keep-our-information-confidential',
    group: 'Working together',
    q: 'Will you keep our information confidential?',
    a: 'Yes. Our agreements keep non-public information private on both sides. That lasts for five years after our work together ends.',
  },
  {
    // (growth3 CORE-24) "Why you?" as a question: each reason is a fact the site states elsewhere.
    slug: 'why-choose-kreators-army',
    group: 'Working together',
    q: 'Why choose Kreators.Army?',
    a: `Our prices are on the website, the trial on your own brand comes first, and one team handles everything from the question to the final cut. We plan the questions, never the answers. ${FACTS.realPeople} And every video in a batch tries a different idea, so you get more chances to find what works.`,
  },
];

export const faqBySlug = (slug: string) => FAQS.find((f) => f.slug === slug);

/** Home #faq, as a chat (content §3.1 section 8). The first three are the ones a phone shows first. */
export const HOME_FAQ_SLUGS = ['is-the-trial-free', 'how-much-does-it-cost', 'are-these-real-people', 'how-long-does-production-take', 'where-do-you-shoot', 'do-you-guarantee-views'];
/** Home #pricing's four objection links. */
export const OBJECTION_SLUGS = ['is-the-trial-free', 'what-is-not-included', 'how-does-payment-work', 'where-can-i-use-the-videos'];
/** /pricing's question links. (growth3 CORE-26) What a package is and the minimum come first. (Founder answers 2026-12-01) Sizes and who runs the
 *  ads follow what a package is: both are what a buyer checks before paying. */
export const PRICING_FAQ_SLUGS = [
  'whats-in-a-package',
  'what-sizes-do-you-deliver',
  'do-you-run-our-ads',
  'is-there-a-minimum-commitment',
  'is-this-a-monthly-plan',
  'is-there-a-retainer',
  'what-is-not-included',
  'can-i-get-a-refund',
  'do-i-get-raw-footage',
  'can-i-order-a-different-number',
  'can-an-agency-split-a-package',
  'are-taxes-included',
];
/** The questions each format page answers in place (founder answers 5, 7, 8, 10). (growth3 B-FMT) Six per page, in order (/founders seven since the
 *  founder answers of 2026-12-01); (gate) every one is in FAQS,
 *  so each has its own /faq page, its llms.txt line and its place in the FAQPage JSON-LD. */
export const FORMAT_FAQ_SLUGS: Record<FormatSlug, string[]> = {
  // (founder answers 2026-12-01) /founders also answers "Can we come to the shoot?": street shoots are crew-only, and a founder video is the exception.
  founders: [
    'does-our-founder-need-to-be-good-on-camera',
    'who-asks-the-questions',
    'where-do-we-film-a-founder-video',
    'can-we-come-to-the-shoot',
    'do-i-post-on-your-channel',
    'how-does-vox-pop-fit-with-other-content',
    'are-these-real-people',
  ],
  events: ['is-this-event-coverage', 'who-are-event-videos-for', 'what-do-you-need-from-us-at-an-event', 'can-event-videos-run-as-ads', 'can-you-film-at-our-event-or-store', 'how-does-vox-pop-fit-with-other-content'],
  retail: ['do-i-need-to-sell-online', 'can-each-video-point-to-a-different-store', 'do-you-have-to-film-in-a-shop', 'is-retail-vox-pop-only-for-launches', 'will-this-work-for-my-brand', 'how-does-vox-pop-fit-with-other-content'],
};
/** (growth3 CORE-21) The questions How we work answers in place, before the closing band. (Founder answers 2026-12-01) Plus who runs the ads and
 *  who comes to the shoot, the two process questions the founder has now answered. */
export const HWW_FAQ_SLUGS = [
  'are-the-answers-scripted',
  'how-do-you-work-with-our-team',
  'do-you-run-our-ads',
  'how-do-we-keep-control-of-the-message',
  'can-we-come-to-the-shoot',
  'do-people-agree-to-be-filmed',
  'how-should-we-judge-the-videos',
  'where-do-you-shoot',
];
/** (growth3 CORE-32) The questions /trial answers in place. */
export const TRIAL_FAQ_SLUGS = ['is-the-trial-free', 'can-i-post-the-trial-video', 'is-there-a-minimum-commitment'];

// ---------- Format pages ----------

export interface FormatPageContent {
  path: string;
  eyebrow: string;
  title: [string, string, string];
  lead: string;
  whyTitle: [string, string];
  whyBody: string;
  cardsTitle: string;
  cards: { name: string; body: string }[];
  metaDescription: string;
  /**
   * Videos that belong to this format, found by brand and title phrase (lib/videoFind matchVideos), never by id: ids change when the library is
   * re-imported. Nothing live matches: the page draws four at random (FormatPage useFormat).
   */
  videoMatch: VideoMatch[];
  /** "Ideas that suit this format": four mechanisms (content §3.11). */
  ideas: Mechanism[];
  /** Founders only: the line under "Founder with the mic" ([8.8]). */
  introLine?: string;
}

/** The caption under every "Ideas that suit this format" row; it ends in a link "How we work" to /how-we-work. (growth3 FMT-03) Each video in a batch
 *  does its own job (INTERACTION_EXAMPLES). */
export const IDEAS_CAPTION = 'Every batch mixes mechanisms, so each video does a different job: a guess makes people curious, an A/B choice starts a debate. We take care not to repeat a question.';

export const FORMATS: Record<FormatSlug, FormatPageContent> = {
  founders: {
    path: '/founders',
    eyebrow: 'Vox pop for founders',
    title: ['Put the founder ', 'on the', ' street'],
    // (growth3 FMT-F2) Who you are, what you do differently, why it matters; then the problem (a product page can't say why; filming feels like one
    // more job). Moved here from the round's formatCopy.ts by the gate, so the format copy lives once.
    lead: 'Your founder takes the mic and asks strangers about the problem your product solves. Viewers see who you are, what you do differently and why it matters. No script to learn.',
    whyTitle: ['A founder asking beats ', 'a brand telling'],
    whyBody:
      'Your product page shows what you sell. It rarely shows why you built it, and filming yourself can feel like one more job on a long list. So we plan it with you and bring the crew. Your founder asks strangers about the problem, and viewers meet the person behind the product, not a pitch.',
    cardsTitle: 'Ways to put a founder on camera',
    cards: [
      { name: 'Founder with the mic', body: 'The founder runs the interviews with our anchors and crew beside them.' },
      { name: 'Product in hand', body: 'People try the product in front of the person who made it and say what they think.' },
      { name: 'Question of the week', body: 'One sharp question from your category, asked again and again, built into a repeatable series.' },
    ],
    metaDescription: 'Founder-led vox pop from Kreators.Army. Your founder asks real people about the problem you solve, with our crew beside them. No script to learn.',
    // (founder answer 18, 2026-11-30: "none") No library video features a founder, so none is listed, and /founders shows no videos as founder examples.
    videoMatch: [],
    ideas: ['Personal experiences', 'Product reactions', 'Debates and opposing opinions', 'Unexpected questions'],
    introLine: "We agree the introduction before the shoot, so people know who's asking.",
  },
  events: {
    path: '/events',
    eyebrow: 'Vox pop at events',
    title: ['The crowd is ', 'already', ' talking'],
    // (growth3 FMT-E1) The videos keep working after the event; the problem (a room full of people with something to say, a busy team, gone when the
    // doors close). whyTitle stays: the B2B post quotes it. (FMT-E3) "Where it fits": the three earlier cards plus conferences and expos.
    lead: 'Launches, pop-ups, meetups and conferences are full of people with opinions. We bring the mic and the crew, and you get short videos you can keep posting long after the doors close.',
    whyTitle: ['Every event is ', 'a street interview'],
    whyBody:
      "An event fills a room with people who have something to say, and your team has its hands full running it. Once the doors close, those conversations are gone unless someone filmed them. We don't film the stage. We talk to the people in the room, who are already in one place and already interested.",
    cardsTitle: 'Where it fits',
    cards: [
      { name: 'Launches and pop-ups', body: 'First reactions from the first people to see or try what you made.' },
      { name: 'Meetups and community nights', body: 'Real conversations with the people who turned up, like our meetup work with Ansh Mehra.' },
      { name: 'Conferences and expos', body: 'People who work in your category, between the talks and at the stalls.' },
      { name: 'Shows and tours', body: 'Short recaps that bring people who missed it into the room, like our work with Rode.' },
    ],
    metaDescription: 'Vox pop at launches, pop-ups, meetups and shows. Kreators.Army brings the mic, talks to the crowd and turns the best reactions into short-form video.',
    videoMatch: [
      { brand: 'Rode', titles: ['rode launch'] },
      { brand: 'Ansh Mehra', titles: ['ansh design'] },
      { brand: '8Club', titles: ['8club event'] },
      { brand: 'Offlyn', titles: ['kreator events'] },
    ],
    ideas: ['Audience participation', 'Challenges', 'Rankings', 'Humour and playful interactions'],
  },
  retail: {
    path: '/retail',
    eyebrow: 'Vox pop for retail',
    title: ['From the street ', 'to the', ' shelf'],
    // (growth3 FMT-R2) A reason to try and where to buy. (FMT-R1) Three jobs; the old "Category questions" card is now step 2 of How it works.
    lead: 'Vox pop works best when people can hold the product. We put yours in their hands, film the first try, and end each video on where to buy it.',
    whyTitle: ['A reaction people can ', 'go and buy'],
    whyBody: 'Physical products are made for this format. Someone picks it up, tries it and says what they honestly think. Each video can then end by telling people where to find it: your website, a marketplace or a store.',
    cardsTitle: 'Three jobs for a retail video',
    cards: [
      { name: 'Know it on sight', body: 'Your pack in real hands, filmed up close, so people know it when they see it on a shelf or a product page.' },
      { name: 'The first try', body: "First taste, first sniff, first try. A stranger's honest reaction gives people a reason to pick it up." },
      { name: 'Where to buy it', body: "Each video can close on where it's sold, so people know where to look next." },
    ],
    metaDescription: 'Street interviews for physical products. Real people try yours on camera, and each video can close on where to buy it. Vox pop by Kreators.Army.',
    videoMatch: [
      { brand: 'Waxys', titles: ['smell it'] },
      { brand: 'BreadBerry', titles: ['blindfold bun'] },
      { brand: 'Orgaheal', titles: ['plant vs whey'] },
      { brand: 'Clotrio' },
    ],
    ideas: ['Product reactions', 'A/B comparisons', 'Guessing and reveals', 'Rankings'],
  },
};

/** The format's own videos, in the order listed; empty when none of them is live (Events and Retail then draw at random; Founders shows none). */
export function formatVideos<V extends { id: string; brand: string; title: string }>(content: FormatPageContent, videos: readonly V[]): V[] {
  return matchVideos(videos, content.videoMatch);
}

/**
 * (growth3 CORE-07) The four settings we film, one line each, for the format rail on Home and Why Kreators (components/FormatRail.tsx). Street
 * interviews lead to How we work; the others to their format pages (FORMATS paths). Each line restates its page's lead, nothing new.
 */
export const FORMAT_CARDS: { name: string; line: string; to: string }[] = [
  { name: 'Street interviews', line: 'For brands that want honest answers about what they sell.', to: '/how-we-work' },
  { name: 'Founders', line: 'For founders who want to take the mic and ask people themselves.', to: FORMATS.founders.path },
  { name: 'Events', line: 'For brands with a launch, pop-up or meetup full of people with opinions.', to: FORMATS.events.path },
  { name: 'Retail', line: 'For brands with a product people can pick up and try.', to: FORMATS.retail.path },
];

// ---------- Blog (content §3.12) ----------

export interface PostSection {
  heading?: string;
  /** Paragraphs, in order. */
  body: string[];
  /** A plain list after the paragraphs. */
  list?: readonly string[];
  /** Draw this section's list as the eleven static MechanismChip figures (post 5). */
  figure?: 'mechanisms';
}

export interface Post {
  slug: string;
  title: string;
  summary: string;
  sections: PostSection[];
  /** A link after the last section. */
  next?: { label: string; to: string };
}

export const POSTS: Post[] = [
  {
    slug: 'what-is-vox-pop-content',
    title: 'What is vox pop content?',
    summary: 'The short version of a format built on real people and honest answers.',
    sections: [
      { body: ['Vox pop means "voice of the people". A host takes a question to the street, real people answer on camera, and the best reactions become short videos.'] },
      {
        heading: 'Why it holds attention',
        body: [
          "Most influencer and UGC videos today feel scripted. Vox pop does the opposite. The conversation is real, so it looks like something from a friend's feed and not like an ad.",
          'People scroll past ads. But they stop when they see real people talking.',
        ],
      },
      {
        heading: "Why the answers aren't scripted",
        body: ["The format works because the responses aren't scripted. So the craft is in engineering the interaction, not scripting the outcome: the question, the setup, who we approach, the follow-up and the edit."],
      },
      { heading: 'Who it works best for', body: ['It works best for brands with physical products, because real people can try the product and share honest reactions on camera.'] },
    ],
  },
  {
    slug: 'how-a-vox-pop-shoot-works',
    title: 'How a vox pop shoot works, step by step',
    summary: 'From the setup to the edit: the six parts of a street interaction that works.',
    sections: [
      { body: ["A question that looks interesting on paper doesn't automatically make an engaging video. The whole interaction matters."] },
      { heading: '1. Setup', body: ["How the moment is framed before the question lands, from where we stand to what's in shot."] },
      { heading: '2. Question', body: ['A prediction creates curiosity. An A/B choice creates debate. An unexpected challenge creates humour. A reveal creates surprise.'] },
      { heading: '3. Participant', body: ['Who we approach, and how. A small on-the-spot thank-you helps people stop, and never decides what they say.'] },
      { heading: '4. Follow-up', body: ["The interviewer is free to follow an interesting answer and go deeper. We'd rather follow a genuinely good moment than force a script."] },
      { heading: '5. Reaction', body: ["We can't guarantee any one stranger will be funny or surprised. We can create more chances for it to happen."] },
      { heading: '6. Edit', body: ['Strong openings, no dead air, clear context, tight storytelling, clean endings. As tight as the story allows.'] },
    ],
  },
  {
    slug: 'where-to-post-vox-pop-videos',
    title: 'Where to post your vox pop videos',
    summary: 'One shoot, cut for every short-form feed your customers already watch.',
    sections: [
      { body: ['Vertical street interviews travel well because they already look like what the feed is full of. You can post them across Instagram, YouTube Shorts and other platforms, including ads.'] },
      ...PLATFORMS.map((p) => ({ heading: p.name, body: [p.body] })),
      { heading: "They're yours to post", body: ['Once usage rights transfer, on full payment, the videos go out on your own brand channels as long-term content assets.'] },
    ],
  },
  {
    slug: 'what-goes-in-a-vox-pop-brief',
    title: 'What goes in a vox pop brief',
    summary: "The six things that steer every creative decision, and why they're locked before the shoot.",
    sections: [
      { body: ["Please complete the brief before the shoot. It's the starting point for every creative decision on the trial. The request form walks you through it."] },
      {
        heading: 'Objective',
        body: ['What are these videos mainly for?'],
        list: ['Organic content (value or entertainment first)', 'Organic content with subtle brand awareness', 'Paid ads or performance marketing', 'Something else'],
      },
      {
        heading: 'Brand integration',
        body: ['How prominently should the brand appear?'],
        list: ['Minimal (story first)', 'Subtle branding throughout', 'Product visible throughout', 'Product only in the intro or outro', 'Creator holding the product', 'Something else'],
      },
      { heading: 'Desired viewer response', body: ['After watching, what should people think, feel or do? (In your words.)'] },
      {
        heading: 'Non-negotiables',
        body: ['What must every video include?'],
        list: ['Product shots', 'Logo visible', 'Brand mention', 'Call to action', 'People trying the product', 'Intro hooks', 'Closing statements', 'Disclaimers', 'Something else'],
      },
      {
        heading: 'Brand guide',
        body: ['A simple guide to your brand, linked or attached. What a simple brand guide covers:'],
        list: [
          'Brand identity: personality in 3 to 5 words, positive keywords, negative keywords, things to avoid',
          'Editing and design: overall editing style (fast-paced, premium, cinematic, documentary, raw UGC and so on), typography, brand colours, motion graphics style, caption style, music direction, sound effects (minimal, energetic, meme-style and so on), transitions, pacing, logo usage, product shot guidelines',
        ],
      },
      { heading: 'References', body: ['3 to 5 videos that best show the direction you want.'] },
      {
        heading: 'Why lock it before filming',
        body: ["All creative direction, branding expectations and must-haves should be final before the shoot. New requirements or changes after filming may need extra editing, revised deliverables, or a reshoot if they depend on footage we didn't capture."],
      },
    ],
    next: { label: 'The trial', to: '/trial' },
  },
  {
    slug: 'eleven-ways-to-vary-a-vox-pop-batch',
    title: 'Eleven ways to vary a vox pop batch',
    summary: "Variety doesn't need a new set for every video. It needs a new mechanism.",
    sections: [
      {
        heading: 'Variety without a new set every time',
        body: [
          'For a batch of five videos, we actively avoid repeating the same question or interaction. Each video gets its own creative mechanism, so it has its own identity, while the production stays efficient and authentic.',
          "We've found this a far more sustainable way to create variety than treating every video as a separate production.",
        ],
      },
      { heading: 'The eleven mechanisms', body: [], list: MECHANISMS, figure: 'mechanisms' },
      {
        heading: 'One main job per video',
        body: ["If you're featuring several products, we're happy to plan the batch across them. We recommend each video has one primary creative objective, rather than trying to say every product, feature, benefit and call to action at once. A video might be built to:"],
        list: VIDEO_JOBS,
      },
      { body: ['Each video gets a clear purpose, and the batch still covers the wider range.'] },
    ],
  },
];

// ---------- The cast ----------

export type CastId = 'bolu' | 'tiko' | 'gola' | 'sochu';

/** The brand cast. Mascots, never staff: the real claim stays TEAM's "10+ creative professionals". */
export const CAST: { id: CastId; name: string; shape: string; colour: string; role: string; prop: string; signature: string }[] = [
  { id: 'bolu', name: 'Bolu', shape: 'green square', colour: '#47c349', role: 'Anchors', prop: 'mic', signature: 'Raises the mic and talks' },
  { id: 'tiko', name: 'Tiko', shape: 'purple triangle', colour: '#6d61fe', role: 'Camera and sound', prop: 'camera', signature: 'Tally light on, follows you' },
  { id: 'gola', name: 'Gola', shape: 'orange circle', colour: '#ff8d3a', role: 'Video editors', prop: 'clapperboard', signature: 'Claps the board' },
  { id: 'sochu', name: 'Sochu', shape: 'yellow flower', colour: '#fbd43f', role: 'Content strategists', prop: 'clipboard', signature: 'Opens its eyes and ticks a line' },
];

export const castById = (id: CastId) => CAST.find((c) => c.id === id) as (typeof CAST)[number];

/**
 * Every line a character says, verbatim from content §9.2 (keys from V2-SPEC 3.1.1). Bubbles are flavour (aria-hidden), one on screen site-wide, shown
 * once per key per page view. Never on Pricing, Testimonials, blog posts, FAQ answers, legal, the player or the admin.
 */
export const CAST_LINES = {
  'home.hero.intro': { who: 'bolu', line: 'Excuse me! Got a minute for one question?' },
  'home.hero.tiko': { who: 'tiko', line: 'Rolling. Act natural.' },
  'home.hero.gola': { who: 'gola', line: 'Pauses out. Payoff in.' },
  'home.hero.sochu': { who: 'sochu', line: 'Objective first. Questions second.' },
  'home.hero.cta': { who: 'bolu', line: 'Good choice. See it on your own brand.' },
  'home.army.bolu': { who: 'bolu', line: 'I ask. Strangers answer. Nobody reads a script.' },
  'home.army.tiko': { who: 'tiko', line: 'Framing, sound, background. I watch all three.' },
  'home.army.gola': { who: 'gola', line: 'As tight as the story allows. Not tighter.' },
  'home.army.sochu': { who: 'sochu', line: 'Clear goal. Right mechanism. Real people.' },
  'home.how.1': { who: 'sochu', line: 'What must every video include? Write it down.' },
  'home.how.2': { who: 'bolu', line: "Trial day. Let's see it on your brand." },
  'home.how.3': { who: 'sochu', line: 'One point of contact, one clear direction.' },
  'home.how.4': { who: 'sochu', line: 'Locked before the shoot. Tick, tick, tick.' },
  'home.how.5': { who: 'gola', line: 'Batch done. Minor trims are included.' },
  'home.work.empty': { who: 'tiko', line: 'New reels are on their way.' },
  'home.work.error': { who: 'tiko', line: "Hmm, the reels didn't load." },
  'hww.cannot': { who: 'bolu', line: "I can't script a stranger. I can set up a moment." },
  'hww.chain': { who: 'tiko', line: 'Setup. Question. Then I keep rolling.' },
  'hww.mechanisms': { who: 'sochu', line: 'Eleven ways in, so we rarely ask the same thing twice.' },
  'hww.reason': { who: 'bolu', line: 'A small thank-you helps. It never picks the answer.' },
  'hww.follow': { who: 'bolu', line: 'If a chat gets good, I follow it.' },
  'hww.varied': { who: 'tiko', line: 'New corner, new people, same day.' },
  'hww.edit': { who: 'gola', line: 'Strong open. Clean ending.' },
  'hww.lock': { who: 'sochu', line: 'You bring the product truth. We bring the street.' },
  'hww.loop': { who: 'sochu', line: 'Learn, improve, then round again.' },
  'trial.hero': { who: 'bolu', line: 'Your brand, our street. Shall we?' },
  'trial.brief': { who: 'sochu', line: 'Fill this in before the shoot. It steers everything.' },
  'trial.lock': { who: 'gola', line: "Changes after filming? I'd need new footage." },
  'trial.content': { who: 'tiko', line: 'Trial videos are for a look, not a post.' },
  'trial.after': { who: 'gola', line: 'Seven steps from here to your batch.' },
  'contact.step1': { who: 'bolu', line: "First up: who's asking?" },
  'contact.phone': { who: 'tiko', line: 'Not looking. Promise.' },
  'contact.email': { who: 'sochu', line: 'Perfect.' },
  'contact.agency': { who: 'sochu', line: 'One package per brand, so each client gets its own.' },
  'contact.step2': { who: 'sochu', line: "What's the main job of these videos?" },
  'contact.step3': { who: 'tiko', line: 'How much of the product should I see?' },
  'contact.step4': { who: 'gola', line: 'Tell me the must-haves before I start cutting.' },
  'contact.step5': { who: 'sochu', line: 'Three to five references help a lot.' },
  'contact.fiveRefs': { who: 'gola', line: "That's five. Perfect." },
  'contact.review': { who: 'bolu', line: "Looks good. Send it when you're ready." },
  'contact.error': { who: 'tiko', line: 'Hmm, something needs a look.' },
  'contact.success': { who: 'bolu', line: "Brief received. That's my favourite kind." },
  'contact.question': { who: 'bolu', line: 'Ask away. I love a good question.' },
  'whyKreators.scripted': { who: 'tiko', line: 'Zzz. Another ad.' },
  'whyKreators.voxpop': { who: 'bolu', line: 'Real answers only.' },
  'whyVoxpop.hero': { who: 'bolu', line: 'Good question first. Good answers follow.' },
  'founders.hero': { who: 'bolu', line: "Your founder takes the mic. I'll hold the cable." },
  'events.hero': { who: 'tiko', line: 'Doors open. Tally light on.' },
  'retail.shelf': { who: 'gola', line: 'Fresh stock. Who wants to try it first?' },
  'numbers.count': { who: 'sochu', line: 'That many views? Past ones, mind you.' },
  'careers.hero': { who: 'bolu', line: 'Like talking to strangers? Same.' },
  'faq.open': { who: 'sochu', line: 'Good question.' },
  'library.empty': { who: 'tiko', line: 'Nothing in frame. Try fewer filters.' },
  'library.error': { who: 'tiko', line: "The reels didn't load. Try again?" },
  'notFound.ask': { who: 'bolu', line: 'Excuse me, have you seen this page?' },
  'notFound.sochu': { who: 'sochu', line: 'Never heard of it.' },
  'notFound.tiko': { who: 'tiko', line: 'Not in my footage.' },
  'notFound.gola': { who: 'gola', line: 'Cut from the edit, maybe?' },
} as const satisfies Record<string, { who: CastId; line: string }>;

export type CastLineKey = keyof typeof CAST_LINES;

/**
 * D1: the Army sentence on Home (motion M2). `parts` concatenated with spaces is `plain`; each part starts with its character's name, and the stage puts
 * that character's slot just before it. `null` removes the M2 stage and leaves the Meet the Army bento.
 */
export const ARMY_SENTENCE: { plain: string; parts: { who: CastId; text: string }[] } | null = {
  plain: 'Sochu plans the question, Bolu asks it on the street, Tiko films the reaction and Gola cuts it into your video.',
  parts: [
    { who: 'sochu', text: 'Sochu plans the question,' },
    { who: 'bolu', text: 'Bolu asks it on the street,' },
    { who: 'tiko', text: 'Tiko films the reaction and' },
    { who: 'gola', text: 'Gola cuts it into your video.' },
  ],
};

/** D2: the illustrated street under the heroes, the 404 and the footer. `null` falls back to v1's G0 wash and no street anywhere. */
export const STREET_SCENE: 'bengaluru' | null = 'bengaluru';

/** D7: the brief's brand guide is a link only. No upload control, no upload endpoint. */
export const BRAND_GUIDE_UPLOAD = false;

// ---------- Media the pages show (the only /media/ paths in src, V2-SPEC 3.5) ----------

/**
 * Home hero first paint: the front card before /api/videos answers. `poster` must equal the preload in public/theme.js (copy lint). `brand` is the
 * poster's own reel, found by brand and never by id (ids change on a re-import): lib/videoFind heroVideo, for the Trial phone, the Why Kreators photo
 * and the kit's deck.
 */
export const HERO = { brand: 'FyndFlow', poster: '/media/fyndflow.jpg' } as const;

export interface Still {
  src: string;
  /** Empty for a still that only decorates. */
  alt: string;
  /** Share of the frame's height above the burned-in title's last line (Why vox pop's opening band). */
  crop?: number;
  /** object-position. */
  position?: string;
}

/** Editorial frames used by pages, by what they show. They are the reels' own 507-wide frames. */
export const STILLS = {
  streetTrio: { src: '/media/circlestore-1.jpg', alt: 'Three people talking on the street in front of a shuttered shop.', crop: 0.185, position: '50% 62%' },
  streetCorner: { src: '/media/circlestore-3.jpg', alt: 'Two people standing on a street corner, smiling as they listen to a question.', crop: 0.205, position: '50% 60%' },
  hostGroup: { src: '/media/circlestore-2.jpg', alt: 'A host in a maroon blazer talking with a group of people on the street.', crop: 0.15, position: '50% 18%' },
  giftBox: { src: '/media/brandingbum.jpg', alt: 'Three people on the street, one holding a gift box up to camera.', position: '50% 50%' },
  fyndflow: { src: '/media/fyndflow.jpg', alt: '', position: '50% 72%' },
  eightClub: { src: '/media/8club.jpg', alt: '', position: '50% 50%' },
  anshMehra: { src: '/media/ansh-mehra.jpg', alt: '', position: '50% 50%' },
  rode: { src: '/media/rode.jpg', alt: '', position: '50% 50%' },
  waxys: { src: '/media/waxys.jpg', alt: '', position: '50% 50%' },
} satisfies Record<string, Still>;

// ---------- Navigation and footer (content §1.2, §1.3) ----------

export const NAV_GROUPS = [
  { label: 'The work', links: [['Video library', '/video-library'], ['Case studies', '/case-studies'], ['Testimonials', '/testimonials'], ['The numbers', '/numbers'], ['Pricing', '/pricing']] },
  { label: 'How we work', links: [['How we work', '/how-we-work'], ['The trial', '/trial'], ['Why Kreators', '/why-kreators'], ['Why vox pop', '/why-voxpop']] },
  { label: 'Formats', links: [['Founders', '/founders'], ['Events', '/events'], ['Retail', '/retail']] },
  { label: 'Company', links: [['About us', '/about'], ['Blog', '/blog'], ['Careers', '/careers'], ['FAQ', '/faq'], ['Contact', '/contact']] },
] as const;

/** The desktop nav: Work and How we work go straight to a page and also have a menu; Formats and Company open a menu only. Pricing is the last
 *  link in the Work menu (and the footer's "The work" column), the founder's call (round 17). */
export const NAV_TOP = [
  { label: 'Work', to: '/video-library', group: 'The work' },
  { label: 'How we work', to: '/how-we-work', group: 'How we work' },
  { label: 'Formats', group: 'Formats' },
  { label: 'Company', group: 'Company' },
] as const;

/** The footer's link columns: the same four groups. */
export const FOOTER_GROUPS = NAV_GROUPS;

/** The cast member standing over each footer column, in column order. */
export const FOOTER_CAST_ORDER: CastId[] = ['tiko', 'sochu', 'bolu', 'gola'];
