import { FACTS, NOT_INCLUDED, PACKAGE_INCLUDES } from '../../lib/content';
import type { VideoMatch } from '../../lib/videoFind';

// (growth3 B-FMT, 2026-12-01) The format pages' copy for round 3. The founder: "the websites content is still not inspired or taken from
// streettalk.com why?" Wave 2 kept the competitor's page structure out on purpose; this round takes it: the problem and who does what, where it
// fits, how it works in four steps, cases, how to judge the videos with an honest caveat, and a six-question FAQ (.work/growth3/map-fmt/PLAN.txt,
// items FMT-*). Every word is ours (no run of 8 words matches their pages: .work/growth3/map-fmt/tools/overlap.py), and every fact is one the
// site already states (FACTS, PACKAGE_INCLUDES, NOT_INCLUDED, the video library, the case studies). No result, number or promise of theirs.
//
// (gate) The pages' lead, why and cards now live in lib/content.ts FORMATS, their six questions in FAQS (FORMAT_FAQ_SLUGS names them), and the ideas
// caption is content's IDEAS_CAPTION. This file keeps only the blocks one format page uses alone.

/** A step in "how it works". */
export interface FormatStep {
  name: string;
  body: string;
}

/** The four-step block (FormatSteps). */
export interface FormatStepsCopy {
  title: string;
  lead: string;
  items: FormatStep[];
}

/** How to judge the videos (FormatMeasure): three questions, each with what to look at, and the honest caveat. */
export interface FormatMeasureCopy {
  title: string;
  lead: string;
  rows: { q: string; body: string; look: string }[];
  caveat: string;
}

/** A case card (FormatCases): what we filmed and why the format suits it. `match` finds its video in the live library; `to` links a case study. */
export interface FormatCase {
  brand: string;
  /** A small line under the brand (the case study's category). */
  meta?: string;
  filmed: string;
  why: string;
  match?: VideoMatch;
  to?: string;
}

/** "a, b and c", first letters lowered after the first item's: NOT_INCLUDED is written as list items ("Travel", "Permits"). */
const listOf = (items: readonly string[]) => {
  const low = items.map((s) => s.charAt(0).toLowerCase() + s.slice(1));
  return low.length > 1 ? `${low.slice(0, -1).join(', ')} and ${low[low.length - 1]}` : (low[0] ?? '');
};

/** PACKAGE_INCLUDES by position, never retyped. */
const includes = (...at: number[]) => at.flatMap((i) => PACKAGE_INCLUDES[i] ?? []);

/** The one line built from NOT_INCLUDED: "Not included: travel, thank-you gifts …, permits, props and raw footage." */
export const NOT_INCLUDED_LINE = `Not included: ${listOf(NOT_INCLUDED)}.`;

// ---------- /founders ----------

/**
 * FMT-F1: the founder story frame, PUT BACK on the founder's 2026-12-01 instruction (wave 2's rv-claims M1 had swapped it for format beats). The
 * three parts (why you built it, what you do differently, why it matters) are their frame; the words, and how the street delivers each part, are
 * ours. Facts: FORMATS.founders.introLine (we agree the introduction), the "Product in hand" card, FAQ are-the-answers-scripted.
 */
export const FOUNDER_STORY = {
  eyebrow: 'What a founder video answers',
  items: [
    { title: 'Why you built it', body: 'Your founder says it in a line or two as they introduce themselves to each stranger.' },
    { title: 'What you do differently', body: 'People hold the product and spot the difference for themselves, in front of the person who made it.' },
    { title: 'Why it matters to them', body: 'Strangers talk about the problem they live with, in their own words. That lands harder than any claim on a pack.' },
  ],
  note: 'We plan it with you before the shoot. The answers on the street stay real.',
};

/** FMT-F3: how a founder shoot works. LOCK_LIST, PACKAGE_INCLUDES ("Planning together before each shoot"), FAQ does-our-founder-need-to-be-good-on-camera.
 *  (Founder answers 2026-12-01) The last step says who runs the ads (FACTS.whoRunsAds). Your founder is on camera at the shoot: that is the format,
 *  and FACTS.shoots says so right after "clients don't come along" to street shoots ("A founder video is different"). */
export const FOUNDER_STEPS: FormatStepsCopy = {
  title: 'How a founder shoot works',
  lead: 'We do the prep: the questions, the crew and the edit. Your founder just talks to people.',
  items: [
    { name: 'Talk it through', body: 'We talk through your business, your customers and what makes you different.' },
    { name: 'Lock the brief', body: 'The questions, how your founder introduces themselves, the must-haves and the things to avoid.' },
    { name: 'Take the mic', body: 'Your founder asks strangers on the street, with our anchor and crew beside them. We follow the answers worth following.' },
    { name: 'Get the batch', body: `Short vertical videos, edited for Reels and Shorts and ready to post on your own channels. ${FACTS.whoRunsAds}` },
  ],
};

/** FMT-F4: what every package includes, by position in PACKAGE_INCLUDES (variety, the interviewer, the edit, the rights), and what none includes.
 *  (Founder answers 2026-12-01, "primary is vertical") Plus the format line (index 8, vertical 9:16), which waited on the sizes question. */
export const FOUNDER_INCLUDES = {
  title: 'What every package includes',
  lines: includes(1, 2, 4, 8, 9),
  notIncluded: NOT_INCLUDED_LINE,
};

// ---------- /events ----------

/** FMT-E1: who does what. (Founder answers 2026-12-01, "only videos") Both sides now say who runs the ads: you or your agency; we deliver the videos
 *  and don't buy media. We film at your event, which your team runs. */
export const EVENT_SPLIT = [
  { who: 'Your team', does: 'Runs the event, gets our crew in and tells us who is coming. Afterwards, you or your agency run any ads.' },
  { who: 'Our team', does: "Plans the questions, finds people worth hearing, then films, edits and delivers the videos. We don't buy media." },
];

/** FMT-E2: the three angles, PUT BACK (wave 2's N2 dropped them). Facts: the launches and meetups cards, the Ansh Mehra design question. */
export const EVENT_ANGLES = {
  title: 'Three angles we plan for',
  items: [
    { name: 'First reactions', body: 'People meet what you launched, try it in their hands and ask the honest questions.' },
    { name: 'Experts and regulars', body: 'Speakers, makers and regulars say what they think of your category, in a room where their view carries weight.' },
    { name: 'The community', body: 'Who turned up, and why they came. Put enough of them together and the crowd becomes the story.' },
  ],
};

/** The brands on the events logo row (FMT-E5): in BRANDS (the Trusted-by list) and with event videos in the library. */
export const EVENT_BRANDS = ['Rode', 'Ansh Mehra', '8Club'];

/**
 * FMT-E6: events we've filmed. Each line is read from the library (titles "Rode Launch", "Ansh Design", "8Club Event"; the Rode poster shows people
 * interviewed on the floor) and from lines the site already states (the Ansh Mehra meetup and its AI and design question). No views, no results.
 * Founder to confirm each line.
 */
export const EVENT_CASES: { title: string; lead: string; items: FormatCase[] } = {
  title: "Events we've filmed",
  lead: 'What we filmed, and why the format suits that kind of event.',
  items: [
    {
      brand: 'Rode',
      meta: 'Launch event',
      filmed: 'People on the floor at a Rode launch, in one short video.',
      why: 'A launch puts the product and curious people in the same room.',
      match: { brand: 'Rode', titles: ['rode launch', 'launch'] },
    },
    {
      brand: 'Ansh Mehra',
      meta: 'Design meetup',
      filmed: 'People at a design meetup, asked what AI changes about design.',
      why: 'Everyone there already cares about the topic, so the answers come quickly and with opinions.',
      match: { brand: 'Ansh Mehra', titles: ['ansh design', 'design'] },
    },
    {
      brand: '8Club',
      meta: 'Community event',
      filmed: 'People at an 8Club community event.',
      why: 'A community event is full of people who share an interest, so one answer sparks the next.',
      match: { brand: '8Club', titles: ['8club event', 'event'] },
    },
  ],
};

/** FMT-E7: how to judge an event video. General measurement sense (watch time, completion, clicks over weeks), never a promise. */
export const EVENT_MEASURE: FormatMeasureCopy = {
  title: 'How to tell if an event video worked',
  lead: "Agree what you'll look at before the day. Then judge the videos on attention first.",
  rows: [
    { q: 'Did people stop?', body: 'Open on a real answer, not on a logo card.', look: 'Views past the first few seconds, and average watch time.' },
    { q: 'Did they get it?', body: 'What you made, who was there and why it matters, in one short video.', look: 'How many watched to the end, plus saves, shares and comments.' },
    { q: 'Did they take a next step?', body: 'End on one next step: the product, a sign-up or your next event.', look: 'Link clicks and sign-ups over a few weeks, next to your other content.' },
  ],
  caveat: "These numbers show attention and interest. On their own they can't show that an event paid for itself, and we never promise views or sales.",
};

// ---------- /retail ----------

/** FMT-R7: how a retail video opens, and the line for brands that sell in several places. (gate) The 1.7-second figure stays on /why-voxpop, Home and
 *  How we work; here the opening is said as a general claim about the format, with no figure. */
export const RETAIL_LINES = {
  opening: 'Each video opens on the first try, not on a logo card: a real reaction is what makes people stop.',
  places: "Sell in more than one place? Tell us in the brief, and we'll plan which video ends where.",
};

/** FMT-R3: from brief to shelf. Step 2 is the old "Category questions" card's line, moved here unchanged. No campaign guidance per shop: (founder answers
 *  2026-12-01, "only videos") we make and deliver the videos, and your team or agency runs any ads, which step 4 now says. */
export const RETAIL_STEPS: FormatStepsCopy = {
  title: 'From brief to shelf',
  lead: 'We plan every video around where people can buy what you make.',
  items: [
    { name: 'Your products and shops', body: "What you sell, where it's sold and who buys it. It all goes in the brief." },
    { name: 'Plan the questions', body: 'Questions about the category come first, so the product arrives as the answer.' },
    { name: 'Film the first try', body: 'On the street, where people first meet the product.' },
    { name: 'End on where to buy', body: `Vertical videos for Reels and Shorts, each closing on the place you name in the brief. ${FACTS.whoRunsAds}` },
  ],
};

/** FMT-R6: why each product brand suits the format, by case-study slug. "What we filmed" is the case study's own summary (lib/caseStudies.ts). */
export const RETAIL_CASES = {
  title: "Product brands we've filmed",
  lead: 'Three case studies, with what we filmed and why it suits the format. No sales figures: those belong to the brand.',
  slugs: ['waxys', 'breadberry', 'clotrio'],
  why: {
    waxys: "A scent is hard to show on a screen, so a stranger's guess does the showing.",
    breadberry: 'Taste is personal, and a blindfold keeps the first reaction honest.',
    clotrio: 'Everyone has a small clothing annoyance, so people answer fast and others nod along.',
  } as Record<string, string>,
};

/** FMT-R4: how to judge a retail video. Their own multiples are never used; a click is interest, and only a fair comparison can show sales. */
export const RETAIL_MEASURE: FormatMeasureCopy = {
  title: "How to tell if it's working",
  lead: 'Judge the videos on attention first. Sales take longer, and only a fair test can show them.',
  rows: [
    { q: 'Did they stop and watch?', body: 'The first try has to land in the opening seconds.', look: 'Views past the opening, and average watch time.' },
    { q: 'Did they go looking?', body: 'A clear ending gives people somewhere to go.', look: 'Clicks to your product page, marketplace listing or store finder, and searches for your brand name.' },
    { q: 'Did sales move?', body: 'Only a fair comparison can tell.', look: "Sales where the videos ran against similar places where they didn't. It needs enough stores and enough time." },
  ],
  caveat: 'A click shows interest, not a visit to a shop. Only a fair comparison can show a lift in sales, and we never promise one.',
};
