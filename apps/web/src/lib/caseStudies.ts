// The case studies (founder answer 17, 2026-11-30): /case-studies and /case-studies/<slug>. Pure data, so the build's prerender, the sitemap,
// llms.txt and the JSON-LD (src/blog/seo.ts) read the same words as the pages.
//
// Every fact here comes from the video library (https://kreators.army/api/videos on 2026-11-30: brand, titles, counts, lengths, dates) or from
// the brand's own website, checked the same day (.work/growth2/research/case-studies.json). Nothing else:
//  - no results, views, reach, sales, quotes or metrics (the library records none, and none were given);
//  - no brief we were not shown: "What the videos talk about" is read from the videos' own titles, never presented as the brand's brief;
//  - none of the brands' own product or health claims.
// Delete an entry and its page, its sitemap line, its llms.txt line and its card go with it.
//
// Videos are found in the live library by brand and title phrase (lib/videoFind matchVideos), never by id: ids change when the library is
// re-imported, and the library-tidy migration (apps/api/migrations/0011_library_tidy.sql) renames some titles ("Guess the Price V01" becomes
// "Guess the Price, Part 1"), so every phrase below matches both spellings.

import type { Mechanism } from './content';
import type { VideoMatch } from './videoFind';

export interface CaseStudyVideo {
  /** A phrase of the video's title, matched loosely (case and punctuation folded). */
  phrase: string;
  /** For the JSON-LD only, from the library on 2026-11-30: the title as listed, its length in seconds and its upload date. */
  name: string;
  durationS: number;
  uploadDate: string;
  /**
   * The video's public YouTube link (https://www.youtube.com/watch?v=… or /shorts/…), once it is posted there. Only a video with one gets
   * VideoObject markup (founder answer 20); never a MEGA link. None of the library's videos has one yet (2026-11-30).
   */
  youtube?: string;
}

export interface CaseStudy {
  slug: string;
  /** The brand as the library names it (the logo map, BRAND_LOGOS, is keyed by this name). */
  brand: string;
  /** The brand's own website, where "what they sell" was read. */
  site: { url: string; label: string };
  /** What kind of business it is, in two or three words (the library category). */
  category: string;
  /** How many of the brand's videos the library holds (2026-11-30). */
  videos: number;
  /** When, from the library's upload dates. */
  dates: string;
  /** How long the videos run, from the library. */
  lengths: string;
  /** The H1: the plain part, then the gradient word(s). */
  headline: [string, string];
  /** One line for the index card and the meta description's lead. */
  summary: string;
  /**
   * (growth3 CORE-29) Why the format suits this brand: a general reason about the format and the product, in our words. Never a result, a metric
   * or a claim about how the videos did.
   */
  why: string;
  /** The page's meta description (under 160 characters). */
  description: string;
  /** What the brand sells, from its own site. */
  brandLine: string;
  /** What the videos talk about, read from their titles. */
  topics: string[];
  /** The mechanisms the titles show (the same eleven as How we work). */
  mechanisms: Mechanism[];
  /** The formats, in plain words. */
  formats: { name: string; body: string }[];
  /** What we made: a sentence for the "What we made" block. */
  made: string;
  /** Three or four videos to watch on the page, in order. */
  examples: CaseStudyVideo[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'circlestore',
    brand: 'CircleStore',
    site: { url: 'https://www.circlestore.in/about', label: 'circlestore.in' },
    category: 'Pre-owned marketplace',
    videos: 66,
    dates: 'March to November 2026',
    lengths: '36 to 84 seconds, most about a minute',
    headline: ['66 street videos about ', 'what things are worth'],
    summary: 'Guess the price, sell it to win, money talk and hot takes, for a marketplace of pre-owned things.',
    why: 'A price guess turns every viewer into a player: you guess along, then stay for the reveal.',
    description: 'CircleStore case study: 66 vox pop street videos for a pre-owned marketplace. Guess the price, sell it to win, money talk and hot takes.',
    brandLine:
      'CircleStore is a Bengaluru marketplace for pre-owned goods. You list things you no longer use, buyers make offers, and Circle picks up, checks and delivers each item.',
    topics: [
      'Buying and selling used things',
      'What a listed item sells for: phones, laptops, watches, bags, furniture and appliances',
      'Money habits, being broke and what it costs to live',
      'Home and belonging',
      'Buying and selling at Diwali',
      'Hot takes on phones and relationships',
    ],
    mechanisms: ['Guessing and reveals', 'A/B comparisons', 'Challenges', 'Personal experiences', 'Debates and opposing opinions', 'Different follow-up structures'],
    formats: [
      { name: 'Guess the price', body: 'People see an item listed on the marketplace and guess what it sells for. Then the price shows up.' },
      { name: 'Sell it to win', body: 'People pitch something they own, on the spot.' },
      { name: 'This or that', body: 'People answer "A Goa trip or a new phone?" and "Branded or unbranded?"' },
      { name: 'Money talk', body: 'People talk about money habits, being broke and what it takes to live.' },
      { name: 'Hot takes', body: 'Quick opinions on questions like "Is the iPhone overhyped?" and "What counts as a red flag?"' },
      { name: 'A home series', body: 'Videos on feeling at home, the things we carry and the third place.' },
      { name: 'Rapid fire', body: 'We ask lots of short questions in one video.' },
    ],
    made: '66 vertical videos for Instagram, in batches from March to November 2026. Most run about a minute.',
    examples: [
      { phrase: 'guess the price', name: 'Guess the Price', durationS: 57, uploadDate: '2026-04-25' },
      { phrase: 'goa vs mobile', name: 'Goa vs Mobile', durationS: 47, uploadDate: '2026-03-15' },
      { phrase: 'sell to win', name: 'Sell to Win', durationS: 74, uploadDate: '2026-04-25' },
      { phrase: 'seiko watch', name: 'Seiko Watch', durationS: 57, uploadDate: '2026-11-15' },
    ],
  },
  {
    slug: 'hackdaily',
    brand: 'Hackdaily',
    site: { url: 'https://hackdailylife.com/', label: 'hackdailylife.com' },
    category: 'Health and wellness',
    videos: 12,
    dates: '25 August 2026, one batch',
    lengths: '49 seconds to about two and a half minutes',
    headline: ['12 street videos about energy, focus and ', 'the crash'],
    summary: 'Highs and crashes, tongue twisters in Hindi and English, and bets people win or lose, all from one batch.',
    why: 'A tongue twister or a bet is a tiny contest, and you watch to see who wins.',
    description: 'Hackdaily case study: 12 vox pop street videos about energy, focus and the crash, with tongue twisters, guesses and bets. Watch them here.',
    brandLine: 'Hackdaily sells single-serve wellness sachets. One of them is a powder that melts on your tongue.',
    topics: ['Energy, focus and the crash after a high', 'Tongue twisters in Hindi and English', 'Guesses and bets'],
    mechanisms: ['Challenges', 'Guessing and reveals', 'A/B comparisons', 'Personal experiences', 'Humour and playful interactions'],
    formats: [
      { name: 'High vs crash', body: 'People talk about their energy highs and the crash that comes after.' },
      { name: 'Tongue twisters', body: 'People try them fast on the street, in Hindi and in English.' },
      { name: 'Guesses and bets', body: 'One person guesses it exactly, and another loses the bet.' },
      { name: 'Playful questions', body: 'A video made only of questions, and "Do I look like I know?"' },
    ],
    made: '12 vertical videos for Instagram, all from one batch. They run from under a minute to about two and a half minutes.',
    examples: [
      { phrase: 'high vs crash', name: 'High vs Crash', durationS: 49, uploadDate: '2026-08-25' },
      { phrase: 'hindi tongue twister', name: 'Hindi Tongue Twister', durationS: 133, uploadDate: '2026-08-25' },
      { phrase: 'guessed it exactly', name: 'Guessed It Exactly', durationS: 101, uploadDate: '2026-08-25' },
      { phrase: 'do i look like i know', name: 'Do I Look Like I Know', durationS: 68, uploadDate: '2026-08-25' },
    ],
  },
  {
    slug: 'waxys',
    brand: 'Waxys',
    site: { url: 'https://waxys.in/', label: 'waxys.in' },
    category: 'Home fragrance',
    videos: 6,
    dates: '20 April 2026, one batch',
    lengths: '33 to 75 seconds',
    headline: ['6 street videos about smell, memory and ', 'home'],
    summary: 'Smell it and guess, what a scent reminds you of, and how a home should smell.',
    why: "You can't smell a video, so a stranger's face does the smelling for you.",
    description: 'Waxys case study: 6 vox pop street videos about smell, memory and home. People smell, guess and remember, on camera. Watch them here.',
    brandLine: 'Waxys makes wax melts for Indian homes. There is no flame: you plug in a warmer, drop in the melts and the room fills with scent.',
    topics: ['Scent and memory', 'Scent and dating', 'How a home should smell', 'Winding down'],
    mechanisms: ['Guessing and reveals', 'Personal experiences', 'Product reactions'],
    formats: [
      { name: 'Smell it and guess', body: 'People smell a scent and guess what it is.' },
      { name: 'Memory questions', body: 'We ask people "What does this smell remind you of?"' },
      { name: 'Scent and dating', body: 'People talk about smells on a date, and the turn-offs.' },
      { name: 'Home and routine', body: 'How a home should smell, and how people unwind.' },
    ],
    made: '6 vertical videos for Instagram, all from one batch. They run from about half a minute to a minute and a quarter.',
    examples: [
      { phrase: 'smell it and guess', name: 'Smell It and Guess', durationS: 56, uploadDate: '2026-04-20' },
      { phrase: 'what does this remind', name: 'What Does This Remind', durationS: 61, uploadDate: '2026-04-20' },
      { phrase: 'smell on a date', name: 'Smell on a Date', durationS: 52, uploadDate: '2026-04-20' },
      { phrase: 'fragrance of a house', name: 'Fragrance of a House', durationS: 52, uploadDate: '2026-04-20' },
    ],
  },
  {
    slug: 'breadberry',
    brand: 'BreadBerry',
    site: { url: 'https://breadberry.in/', label: 'breadberry.in' },
    category: 'Food and drink',
    videos: 6,
    dates: '10 August 2026, one batch',
    lengths: '48 to 85 seconds',
    headline: ['6 street videos built around a blindfold and ', 'a square slice'],
    summary: 'Blindfold tastings, salt or sweet, and a loaf that comes out square.',
    why: "A blindfold takes the label away, so all that's left is the taste.",
    description: 'BreadBerry case study: 6 vox pop street videos with blindfold tastings, salt or sweet, and a square slice of bread. Watch them here.',
    brandLine: 'BreadBerry is a Bengaluru bakery. It makes sandwich bread, milk bread, wheat bread and buns. Its loaves bake in closed moulds, so every slice comes out square.',
    topics: ['Tasting bread blind: a bun, milk bread and wheat bread', 'Salt or sweet', 'The square slice', 'What goes into bread'],
    mechanisms: ['Product reactions', 'Guessing and reveals', 'A/B comparisons'],
    formats: [
      { name: 'Blindfold tasting', body: 'A bun, milk bread and wheat bread, tasted blind.' },
      { name: 'This or that', body: 'People choose between salt and sweet.' },
      { name: 'Product questions', body: 'The square slice, and what goes into bread.' },
    ],
    made: '6 vertical videos for Instagram, all from one batch. They run from under a minute to about a minute and a half.',
    examples: [
      { phrase: 'blindfold bun', name: 'Blindfold Bun', durationS: 51, uploadDate: '2026-08-10' },
      { phrase: 'salt vs sweet', name: 'Salt vs Sweet', durationS: 75, uploadDate: '2026-08-10' },
      { phrase: 'square size', name: 'Square Size', durationS: 48, uploadDate: '2026-08-10' },
    ],
  },
  {
    slug: 'clotrio',
    brand: 'Clotrio',
    site: { url: 'https://clotrio.com/', label: 'clotrio.com' },
    category: 'Apparel',
    videos: 7,
    dates: '20 July 2026, one batch',
    lengths: 'About a minute each',
    headline: ['7 street videos about what makes clothes ', 'comfortable'],
    summary: 'The waistband, the tag you cut off, and a blind pick: small annoyances, asked out loud.',
    why: 'Everyone has cut off an itchy tag. A shared annoyance gets people nodding before the product shows up.',
    description: 'Clotrio case study: 7 vox pop street videos about the small things that make clothes comfortable, and a blind pick. Watch them here.',
    brandLine: "Clotrio is a casual-wear label. Its own shop sells men's trunks in multipacks.",
    topics: ['The small annoyances of everyday innerwear: waistbands, tags and washes', 'Comfort over a long day', 'A blind pick'],
    mechanisms: ['Personal experiences', 'Product reactions'],
    formats: [
      { name: 'Small annoyances', body: 'The waistband, the tag you cut off, the thing that pokes.' },
      { name: 'Comfort over time', body: 'Twelve hours in, and two washes later.' },
      { name: 'A blind pick', body: 'People choose without knowing which is which.' },
    ],
    made: '7 vertical videos for Instagram, all from one batch. Each runs about a minute.',
    examples: [
      { phrase: 'tag cutting', name: 'Tag Cutting', durationS: 52, uploadDate: '2026-07-20' },
      { phrase: 'the waistband', name: 'The Waistband', durationS: 51, uploadDate: '2026-07-20' },
      { phrase: 'blind pick', name: 'Blind Pick', durationS: 52, uploadDate: '2026-07-20' },
    ],
  },
];

export const caseStudyBySlug = (slug: string | undefined): CaseStudy | undefined => CASE_STUDIES.find((c) => c.slug === slug);

export const caseStudyPath = (c: Pick<CaseStudy, 'slug'>) => `/case-studies/${c.slug}`;

/** The case study's videos to look for in the live library, in order. */
export const caseStudyMatch = (c: CaseStudy): VideoMatch[] => c.examples.map((e) => ({ brand: c.brand, titles: [e.phrase] }));

/** Every video across the case studies. */
export const CASE_STUDY_VIDEOS = CASE_STUDIES.reduce((n, c) => n + c.videos, 0);

/** The index page's words, shared with llms.txt and the JSON-LD. */
export const CASE_STUDIES_PAGE = {
  title: 'Vox pop case studies',
  description: `Vox pop case studies from ${CASE_STUDIES.length} brands and ${CASE_STUDY_VIDEOS} street-interview videos. Each shows who the brand is, what we made and the formats we used.`,
};

/** A length in seconds as an ISO 8601 duration, for the JSON-LD: 84 → PT1M24S. */
export const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60 ? `${s % 60}S` : ''}` || 'PT0S';
