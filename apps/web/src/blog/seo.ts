// What search engines and answer engines read without running JavaScript: each page's <head> (title, description, canonical, Open Graph, Twitter,
// article dates), its JSON-LD data blocks (on every page: Organization, WebSite, the page and its BreadcrumbList; BlogPosting, FAQPage, HowTo and
// DefinedTermSet on posts; Blog on the index; Service with the packages' Offers on / and /pricing; FAQPage on /faq; a Question on each /faq/<slug>),
// and the site-wide sitemap.xml, /blog/rss.xml and /llms.txt. Pure functions: the build's prerenders (./prerender.tsx, ../site/prerender.tsx) call
// them in Node.
//
// JSON-LD goes in <script type="application/ld+json"> data blocks, which the CSP does not treat as script. Every tag the prerender adds to <head>
// carries data-pre="<path>", so the live app's Seo (components/ui.tsx) can tell them apart and drop them when the visitor moves to another page.
//
// Never in this markup (growth backlog KA-05): AggregateRating, Review, JobPosting, a VideoObject carrying a MEGA address, or an Offer for the trial
// (a price of 0 would read as "free"). The metric testimonials stay out of llms.txt too (KA-10); the old star rating and creators count are gone
// from the site (the founder, 2026-11-30: not true).
//
// (growth round 2, founder answers 8, 14, 15, 17 and 20) /about is an AboutPage with the Organization and the founder's Person; the Organization
// names its former name (Kreators.Agency), the city it serves and its languages. /case-studies is a CollectionPage, each /case-studies/<slug> an
// Article about the brand. A VideoObject is written only for a video with a public YouTube link (lib/caseStudies.ts `youtube`), never a MEGA one.

import { ADD_ON, BATCH_DAYS, FACTS, FAQS, FORMATS, FOUNDER_PROFILES, NOT_INCLUDED, PACKAGE_INCLUDES, PACKAGES, PRIMARY_ACTION, RESULTS_NOTE, SITE, SOCIALS, TRIAL_DAYS, TRIAL_FROM, callPhone, whatsappPhone } from '../lib/content';
import { SITE_ORIGIN, type OgImage } from '../lib/prerenderPage';
import { plainInline } from './inline';
import { postWords } from './measure';
import { CASE_STUDIES, CASE_STUDIES_PAGE, caseStudyBySlug, caseStudyPath, isoDuration, type CaseStudy, type CaseStudyVideo } from '../lib/caseStudies';
import { ENTRIES } from './registry';
import { STATIC_ROUTES } from './routes';
import type { Post, PostMeta, StepsBlock } from './types';
import { BLOG_DESCRIPTION } from './render/IndexView';
import { ENTITY_LINE, minutesOf } from './render/PostView';

export { SITE_ORIGIN };
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const FOUNDER_ID = `${SITE_ORIGIN}/#founder`;
const SERVICE_ID = `${SITE_ORIGIN}/#service`;
const BLOG_ID = `${SITE_ORIGIN}/blog#blog`;
export const BLOG_NAME = 'Kreators.Army blog';

export const postUrl = (slug: string) => `${SITE_ORIGIN}/blog/${slug}`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** JSON for a <script> data block: "<" escaped, so no string can close the element. */
const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');

/** '+91 90191 71505' → '+91-90191-71505'. */
const schemaPhone = (display: string) => display.trim().replace(/\s+/g, '-');

/** The founder as the published posts credit him (a person author whose role names him founder), or null while no post does. */
export function founder(): { name: string; role: string } | null {
  for (const e of ENTRIES) {
    const a = e.meta.author;
    if (a.kind === 'person' && /^founder\b/i.test(a.role)) return { name: a.name, role: a.role };
  }
  return null;
}

/** The publisher, as every page names it: the same node (by @id) on every page, so the graphs join. sameAs is Kreators.Army's own channel, the
 *  Instagram (KA-25; follow-up 2, 2026-11-30: @kreators.army). The LinkedIn company page and the YouTube channel are BrandingBum's ("linkedin page is
 *  brandingbum and youtube is same"), so they go on the parent Organization; the founder's own LinkedIn and X stay on their Person (founderPerson). */
export function organization() {
  const instagram = SOCIALS.find((s) => s.label === 'Instagram')?.url;
  const parentSameAs = SOCIALS.filter((s) => s.label === 'LinkedIn' || s.label === 'YouTube').map((s) => s.url);
  const phone = callPhone();
  const lead = founder();
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    // (founder answer 15) The studio ran in public as Kreators.Agency before it was Kreators.Army (research r2, 2026-11-30).
    alternateName: ['Kreators Army', 'Kreators.Agency'],
    url: `${SITE_ORIGIN}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/icon-512.png`, width: 512, height: 512 },
    description: ENTITY_LINE,
    email: SITE.email,
    ...(phone ? { telephone: schemaPhone(phone.display) } : {}),
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, ...(phone ? { telephone: schemaPhone(phone.display) } : {}) },
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
    // (founder answer 8) Bengaluru now; other major Indian cities later, at an additional cost, so only the city is named. English, Hindi or Hinglish.
    areaServed: { '@type': 'City', name: 'Bengaluru' },
    knowsLanguage: ['en', 'hi'],
    ...(lead ? { founder: { '@type': 'Person', '@id': FOUNDER_ID, name: lead.name, jobTitle: lead.role } } : {}),
    parentOrganization: {
      '@type': 'Organization',
      name: SITE.owner.name,
      url: SITE.owner.url,
      ...(lead ? { founder: { '@id': FOUNDER_ID } } : {}),
      ...(parentSameAs.length ? { sameAs: parentSameAs } : {}),
    },
    ...(instagram ? { sameAs: [instagram] } : {}),
  };
}

/** The site itself. */
export function website() {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: `${SITE_ORIGIN}/`, name: SITE.name, inLanguage: 'en-IN', publisher: { '@id': ORG_ID } };
}

/**
 * The founder in full (the About page): the same @id the posts' author and the Organization's founder use. sameAs is their own LinkedIn and X, the
 * two profiles brandingbum.com links and About shows (lib/content FOUNDER_PROFILES); null while no post names a founder.
 */
export function founderPerson() {
  const lead = founder();
  if (!lead) return null;
  const sameAs = FOUNDER_PROFILES.map((s) => s.url);
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: lead.name,
    jobTitle: lead.role,
    url: SITE.owner.url,
    worksFor: { '@id': ORG_ID },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function author(meta: PostMeta) {
  if (meta.author.kind === 'person')
    return {
      '@type': 'Person',
      ...(meta.author.name === founder()?.name ? { '@id': FOUNDER_ID } : {}),
      name: meta.author.name,
      jobTitle: meta.author.role,
      description: meta.author.bio,
      ...(meta.author.url ? { url: meta.author.url } : {}),
      worksFor: { '@id': ORG_ID },
    };
  return { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: `${SITE_ORIGIN}/` };
}

const absolute = (url: string) => (/^https?:\/\//.test(url) ? url : `${SITE_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`);

function breadcrumbs(items: { name: string; url: string }[], id?: string) {
  return {
    '@type': 'BreadcrumbList',
    ...(id ? { '@id': id } : {}),
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

/** The JSON-LD graph for one post. `image` is the absolute social image. */
export function postJsonLd(post: Post, image: string): object {
  const { meta } = post;
  const url = postUrl(meta.slug);
  const words = postWords(post).total;
  const keywords = [...new Set([meta.primaryQuery, ...meta.secondaryQueries, ...meta.tags].filter(Boolean))];
  const graph: object[] = [
    organization(),
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: meta.title,
      description: meta.description,
      ...(post.answer ? { abstract: plainInline(post.answer) } : {}),
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      ...(meta.datePublished ? { datePublished: meta.datePublished } : {}),
      ...(meta.dateModified ? { dateModified: meta.dateModified } : {}),
      author: author(meta),
      publisher: { '@id': ORG_ID },
      image: { '@type': 'ImageObject', url: image },
      inLanguage: 'en-IN',
      articleSection: meta.category,
      ...(keywords.length ? { keywords: keywords.join(', ') } : {}),
      wordCount: words,
      timeRequired: `PT${minutesOf(post)}M`,
      isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: BLOG_NAME },
      ...(post.sources.length
        ? {
            citation: post.sources.map((s) => ({
              '@type': 'CreativeWork',
              name: s.title,
              url: absolute(s.url),
              publisher: { '@type': 'Organization', name: s.publisher },
              ...(s.date ? { datePublished: s.date } : {}),
            })),
          }
        : {}),
    },
    breadcrumbs([
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'Blog', url: `${SITE_ORIGIN}/blog` },
      { name: meta.title, url },
    ]),
  ];

  if (post.faqs.length)
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plainInline(f.a) } })),
    });

  const howTo = post.body.find((b): b is StepsBlock => typeof b !== 'string' && b.type === 'steps' && Boolean(b.howTo));
  if (howTo)
    graph.push({
      '@type': 'HowTo',
      '@id': `${url}#${howTo.id}`,
      name: howTo.title,
      ...(howTo.intro ? { description: plainInline(howTo.intro) } : {}),
      ...(howTo.totalTime ? { totalTime: howTo.totalTime } : {}),
      ...(howTo.supplies?.length ? { supply: howTo.supplies.map((s) => ({ '@type': 'HowToSupply', name: s })) } : {}),
      step: howTo.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: plainInline(s.text), url: `${url}#${howTo.id}` })),
    });

  const terms = post.body.flatMap((b) => (typeof b !== 'string' && b.type === 'definition' ? [b] : []));
  if (terms.length)
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': `${url}#terms`,
      name: `Terms in "${meta.title}"`,
      hasDefinedTerm: terms.map((t) => ({
        '@type': 'DefinedTerm',
        name: t.term,
        description: plainInline(t.text),
        ...(t.id ? { url: `${url}#${t.id}` } : {}),
        inDefinedTermSet: `${url}#terms`,
      })),
    });

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** The index's graph: the Blog with its posts, and the breadcrumb. */
export function blogJsonLd(metas: readonly PostMeta[]): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        name: BLOG_NAME,
        description: BLOG_DESCRIPTION,
        url: `${SITE_ORIGIN}/blog`,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
        blogPost: metas.map((m) => ({
          '@type': 'BlogPosting',
          headline: m.title,
          description: m.description,
          url: postUrl(m.slug),
          ...(m.datePublished ? { datePublished: m.datePublished } : {}),
          ...(m.dateModified ? { dateModified: m.dateModified } : {}),
          articleSection: m.category,
        })),
      },
      breadcrumbs([
        { name: 'Home', url: `${SITE_ORIGIN}/` },
        { name: 'Blog', url: `${SITE_ORIGIN}/blog` },
      ]),
    ],
  };
}

// ---------- The other pages' graph ----------

/** What a page is, for its JSON-LD: the schema.org page type and anything extra it carries. */
export type SitePageKind =
  | { type: 'home' }
  | { type: 'pricing' }
  | { type: 'faq' }
  | { type: 'faq-answer'; slug: string }
  | { type: 'contact' }
  | { type: 'collection' }
  | { type: 'about' }
  | { type: 'case-studies' }
  | { type: 'case-study'; slug: string }
  | { type: 'page' };

export interface SitePageInput {
  /** The canonical URL (absolute). */
  url: string;
  /** The whole <title>. */
  title: string;
  description: string;
  kind: SitePageKind;
  /** The trail after Home, each with its absolute URL. Empty for the home page. */
  crumbs: { name: string; url: string }[];
}

/** The packages as a Service with one Offer each, from lib/content.ts. Prices exclude GST; no Offer for the trial (its fee is confirmed in writing). */
export function service() {
  const pricing = `${SITE_ORIGIN}/pricing`;
  const tax = { valueAddedTaxIncluded: false };
  const offer = (name: string, description: string, fee: number, videos: number) => ({
    '@type': 'Offer',
    name,
    description,
    price: fee,
    priceCurrency: 'INR',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: fee, priceCurrency: 'INR', ...tax },
    eligibleQuantity: { '@type': 'QuantitativeValue', value: videos, unitText: 'videos' },
    url: pricing,
  });
  return {
    '@type': 'Service',
    '@id': SERVICE_ID,
    name: 'Vox pop street interview videos',
    serviceType: 'Vox pop street interview videos',
    description: ENTITY_LINE,
    provider: { '@id': ORG_ID },
    audience: { '@type': 'BusinessAudience', name: 'D2C brands' },
    url: pricing,
    offers: [
      ...PACKAGES.map((p) => offer(p.name, `${p.line} ${inr(p.perVideo)} a video, for one brand.`, p.fee, p.videos)),
      offer(
        `Add-on block of ${ADD_ON.blockOf} videos`,
        `Beyond ${ADD_ON.after} videos: blocks of ${ADD_ON.blockOf} at ${inr(ADD_ON.fee)} a block (${inr(ADD_ON.perVideo)} a video).`,
        ADD_ON.fee,
        ADD_ON.blockOf,
      ),
    ],
  };
}

const question = (f: (typeof FAQS)[number]) => ({
  '@type': 'Question',
  name: f.q,
  url: `${SITE_ORIGIN}/faq/${f.slug}`,
  acceptedAnswer: { '@type': 'Answer', text: f.a },
});

/** YouTube's video id from a watch or Shorts link, or null for anything else (never a MEGA address). */
export function youtubeId(url: string | undefined): string | null {
  if (!url) return null;
  const m = /^https:\/\/(?:www\.)?youtube\.com\/(?:watch\?v=|shorts\/)([A-Za-z0-9_-]{11})(?:[?&#].*)?$/.exec(url);
  return m ? (m[1] as string) : null;
}

/**
 * A VideoObject for a case-study video with a public YouTube link (founder answer 20), or null when it has none. The player is YouTube's
 * (embedUrl) and so is the thumbnail: the library's own posters live under ids that change on a re-import, and its files are MEGA's.
 */
export function videoObject(c: Pick<CaseStudy, 'brand'>, v: CaseStudyVideo, pageUrl: string): object | null {
  const id = youtubeId(v.youtube);
  if (!id) return null;
  return {
    '@type': 'VideoObject',
    '@id': `${pageUrl}#video-${id}`,
    name: `${v.name} (${c.brand})`,
    description: `A vox pop street-interview video Kreators.Army made for ${c.brand}.`,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: v.uploadDate,
    duration: isoDuration(v.durationS),
    embedUrl: `https://www.youtube.com/embed/${id}`,
    url: v.youtube,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

/** The pieces a case study adds to its page's graph: the Article about the brand, and a VideoObject for each video posted on YouTube. */
function caseStudyNodes(c: CaseStudy, p: SitePageInput, image?: string): object[] {
  const article = {
    '@type': 'Article',
    '@id': `${p.url}#article`,
    headline: `${c.brand}: ${c.headline.join('')}`,
    description: p.description,
    url: p.url,
    mainEntityOfPage: { '@id': `${p.url}#webpage` },
    about: { '@type': 'Organization', name: c.brand, url: new URL(c.site.url).origin + '/' },
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    articleSection: 'Case studies',
    ...(CASE_STUDY_DATE ? { datePublished: CASE_STUDY_DATE, dateModified: CASE_STUDY_DATE } : {}),
    ...(image ? { image: { '@type': 'ImageObject', url: image } } : {}),
  };
  const videos = c.examples.map((v) => videoObject(c, v, p.url)).filter((v): v is object => v !== null);
  return [article, ...videos];
}

/** When the case studies were written from the library (lib/caseStudies.ts). */
const CASE_STUDY_DATE = '2026-11-30';

/** The JSON-LD graph for one non-blog page: the Organization and WebSite (as on every page), the page itself and its trail. */
export function siteJsonLd(p: SitePageInput & { image?: string }): object {
  const k = p.kind;
  const type =
    k.type === 'faq'
      ? 'FAQPage'
      : k.type === 'contact'
        ? 'ContactPage'
        : k.type === 'collection' || k.type === 'case-studies'
          ? 'CollectionPage'
          : k.type === 'about'
            ? 'AboutPage'
            : 'WebPage';
  const crumbId = `${p.url}#breadcrumb`;
  const faq = k.type === 'faq-answer' ? FAQS.find((f) => f.slug === k.slug) : undefined;
  if (k.type === 'faq-answer' && !faq) throw new Error(`siteJsonLd: no FAQ with slug ${k.slug}`);
  const study = k.type === 'case-study' ? caseStudyBySlug(k.slug) : undefined;
  if (k.type === 'case-study' && !study) throw new Error(`siteJsonLd: no case study with slug ${k.slug}`);
  const webPage = {
    '@type': type,
    '@id': `${p.url}#webpage`,
    url: p.url,
    name: p.title,
    description: p.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    ...(k.type === 'home' ? { about: { '@id': ORG_ID } } : {}),
    ...(k.type === 'about' ? { about: { '@id': ORG_ID }, mainEntity: { '@id': ORG_ID } } : {}),
    ...(k.type === 'pricing' ? { mainEntity: { '@id': SERVICE_ID } } : {}),
    ...(k.type === 'case-studies'
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: CASE_STUDIES.length,
            itemListElement: CASE_STUDIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: `${c.brand} case study`, url: `${SITE_ORIGIN}${caseStudyPath(c)}` })),
          },
        }
      : {}),
    ...(study ? { mainEntity: { '@id': `${p.url}#article` } } : {}),
    ...(k.type === 'faq' ? { mainEntity: FAQS.map(question) } : {}),
    ...(faq ? { mainEntity: question(faq) } : {}),
    ...(p.crumbs.length ? { breadcrumb: { '@id': crumbId } } : {}),
  };
  const graph: object[] = [organization(), website(), webPage];
  if (k.type === 'home' || k.type === 'pricing') graph.push(service());
  if (k.type === 'about') {
    const person = founderPerson();
    if (person) graph.push(person);
  }
  if (study) graph.push(...caseStudyNodes(study, p, p.image));
  if (p.crumbs.length) graph.push(breadcrumbs([{ name: 'Home', url: `${SITE_ORIGIN}/` }, ...p.crumbs], crumbId));
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------- <head> ----------

export interface HeadInput {
  /** The page's path, '/blog' or '/blog/<slug>' (or any prerendered page's). */
  path: string;
  /** The absolute canonical URL, when it is not the path's own (/contact-us names /contact). */
  canonical?: string;
  title: string;
  description: string;
  type: 'website' | 'article';
  image: OgImage;
  /** The page's graph; none for a page that is not indexed (the 404). */
  jsonLd?: object;
  noindex?: boolean;
  article?: { published?: string; modified?: string; section: string; tags: string[] };
}

/** A landscape social image (the 1200x630 share card, founder answer 16) gets the large card; anything else (a portrait poster) the small one. */
export function twitterCard(image: OgImage): 'summary' | 'summary_large_image' {
  const w = Number(image.width);
  const h = Number(image.height);
  return w >= 600 && h > 0 && w / h >= 1.5 ? 'summary_large_image' : 'summary';
}

/**
 * The tags the prerender puts in <head>, each marked data-pre="<path>". twitter:card follows the image (twitterCard): summary_large_image for the
 * 1200x630 share card (KA-56), summary for a portrait poster that a large card would crop.
 */
export function headTags(h: HeadInput): string {
  const pre = `data-pre="${esc(h.path)}"`;
  const url = h.canonical ?? `${SITE_ORIGIN}${h.path}`;
  const meta = (attr: 'name' | 'property', key: string, content: string) => `<meta ${attr}="${key}" content="${esc(content)}" ${pre} />`;
  const tags = [
    h.noindex ? '' : `<link rel="canonical" href="${esc(url)}" ${pre} />`,
    h.noindex ? `<meta name="robots" content="noindex,nofollow" ${pre} />` : '',
    meta('property', 'og:type', h.type),
    meta('property', 'og:site_name', SITE.name),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', h.title),
    meta('property', 'og:description', h.description),
    h.noindex ? '' : meta('property', 'og:url', url),
    meta('property', 'og:image', h.image.url),
    h.image.width ? meta('property', 'og:image:width', h.image.width) : '',
    h.image.height ? meta('property', 'og:image:height', h.image.height) : '',
    h.image.alt ? meta('property', 'og:image:alt', h.image.alt) : '',
    meta('name', 'twitter:card', twitterCard(h.image)),
    meta('name', 'twitter:title', h.title),
    meta('name', 'twitter:description', h.description),
    meta('name', 'twitter:image', h.image.url),
    h.image.alt ? meta('name', 'twitter:image:alt', h.image.alt) : '',
    h.article?.published ? meta('property', 'article:published_time', h.article.published) : '',
    h.article?.modified ? meta('property', 'article:modified_time', h.article.modified) : '',
    h.article ? meta('property', 'article:section', h.article.section) : '',
    ...(h.article?.tags ?? []).map((t) => meta('property', 'article:tag', t)),
    h.jsonLd ? `<script type="application/ld+json" ${pre}>${json(h.jsonLd)}</script>` : '',
  ];
  return tags.filter(Boolean).join('\n    ');
}

// ---------- sitemap.xml ----------

/** Pages added in growth round 2 (App.tsx), listed here until blog/routes.ts STATIC_ROUTES carries them; the sitemap takes each address once. */
export const EXTRA_ROUTES = ['/about', '/case-studies'] as const;

/** The public pages (App.tsx), without /contact-us (an alias of /contact), plus every FAQ answer, every case study and every published post. */
export function sitemapXml(metas: readonly PostMeta[]): string {
  const latest = metas.map((m) => m.dateModified).filter(Boolean).sort().pop();
  const routes = [...new Set<string>([...STATIC_ROUTES, ...EXTRA_ROUTES])].filter((r) => r !== '/contact-us');
  const urls: { loc: string; lastmod?: string }[] = [
    ...routes.map((r) => ({ loc: `${SITE_ORIGIN}${r === '/' ? '/' : r}`, lastmod: r === '/blog' ? latest : undefined })),
    ...FAQS.map((f) => ({ loc: `${SITE_ORIGIN}/faq/${f.slug}` })),
    ...CASE_STUDIES.map((c) => ({ loc: `${SITE_ORIGIN}${caseStudyPath(c)}`, lastmod: CASE_STUDY_DATE })),
    ...metas.map((m) => ({ loc: postUrl(m.slug), lastmod: m.dateModified || undefined })),
  ];
  const body = urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

// ---------- RSS ----------

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-11-11' as an RFC 822 date at midnight in Bengaluru. */
function rfc822(iso: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const day = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
  return `${DAYS[day]}, ${String(d).padStart(2, '0')} ${MON[mo - 1]} ${y} 00:00:00 +0530`;
}

/** The feed, newest first. Dates come from the posts, so the same posts always give the same file. */
export function rssXml(metas: readonly PostMeta[]): string {
  const sorted = [...metas].sort((a, b) => (b.datePublished || '0').localeCompare(a.datePublished || '0'));
  const latest = metas.map((m) => m.dateModified || m.datePublished).filter(Boolean).sort().pop();
  const items = sorted
    .map((m) => {
      const date = m.datePublished ? rfc822(m.datePublished) : null;
      return [
        '    <item>',
        `      <title>${esc(m.title)}</title>`,
        `      <link>${postUrl(m.slug)}</link>`,
        `      <guid isPermaLink="true">${postUrl(m.slug)}</guid>`,
        date ? `      <pubDate>${date}</pubDate>` : '',
        `      <description>${esc(m.description)}</description>`,
        `      <category>${esc(m.category)}</category>`,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');
  const built = latest ? rfc822(latest) : null;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${esc(BLOG_NAME)}</title>`,
    `    <link>${SITE_ORIGIN}/blog</link>`,
    `    <description>${esc(BLOG_DESCRIPTION)}</description>`,
    '    <language>en-in</language>',
    built ? `    <lastBuildDate>${built}</lastBuildDate>` : '',
    `    <atom:link href="${SITE_ORIGIN}/blog/rss.xml" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter((l) => l !== '')
    .join('\n')
    .concat('\n');
}

// ---------- llms.txt ----------

/** Indian digit grouping: 150000 → '1,50,000'. */
function inr(n: number): string {
  const s = String(Math.round(n));
  if (s.length <= 3) return `₹${s}`;
  const last = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `₹${rest},${last}`;
}

/**
 * /llms.txt (llmstxt.org): who Kreators.Army is, the facts the site states, the main pages, every FAQ answer and every published post with its one-line
 * summary. Every line comes from lib/content.ts or the posts' metas. Not listed until the founder settles the unverified proof (KA-10): /testimonials,
 * /numbers and the metric testimonials.
 */
export function llmsTxt(metas: readonly PostMeta[]): string {
  const page = (path: string, name: string, line: string) => `- [${name}](${SITE_ORIGIN}${path}): ${line}`;
  const phone = callPhone();
  const whatsapp = whatsappPhone();
  const lead = founder();
  const formatLine = (slug: keyof typeof FORMATS) => {
    const d = FORMATS[slug].metaDescription;
    return d.charAt(0).toLowerCase() + d.slice(1);
  };
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${ENTITY_LINE} ${SITE.operatorLine}`,
    '',
    'Kreators.Army makes street interview (vox pop) videos for D2C brands, cut for Instagram Reels, YouTube Shorts and other short-form feeds. A host takes one question to the street, strangers answer it on camera, and the best answers are edited into short videos.',
    '',
    '## Facts',
    '',
    ...PACKAGES.map((p) => `- ${p.name}: ${inr(p.fee)} (${inr(p.perVideo)} a video), for one brand.`),
    `- Beyond ${ADD_ON.after} videos: blocks of ${ADD_ON.blockOf} at ${inr(ADD_ON.fee)} a block (${inr(ADD_ON.perVideo)} a video).`,
    '- Taxes are extra, including GST where it applies. Packages are fully prepaid, and usage rights for the final videos pass to the brand on full payment.',
    // (post-gate N6) The trial line now says "free", and the founder's facts on refunds, the pilot, exclusions and reply time are listed too.
    `- The trial: ${FACTS.trial} ${FACTS.trialScope} ${FACTS.trialUse}`,
    // (growth3 CORE-26) Who is on camera, and that they agreed. (Founder answers 2026-12-01) FACTS.consent now says the consent covers use in ads.
    `- Real people: ${FACTS.realPeople} ${FACTS.consent}`,
    // (founder answers 2026-12-01) What we deliver and who runs the ads, the main video size, and who comes to a street shoot.
    `- What we deliver: ${FACTS.media}`,
    `- Video sizes: ${FACTS.sizes}`,
    // (v-site) FACTS.shoots now carries the event line too, so this matches the FAQ answer word for word.
    `- Who comes to the shoot: ${FACTS.shoots}`,
    `- Refunds and the pilot: ${FACTS.refunds} ${FACTS.pilot}`,
    // (founder follow-ups 1 and 2, 2026-11-30) After the pilot, work is always on a retainer: 3 months minimum, paid monthly at the pricing page's
    // prices, taxes extra.
    `- The retainer: ${FACTS.retainer}`,
    `- Not included in any package: ${NOT_INCLUDED.map((s) => s.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
    `- Reply time: ${FACTS.reply} ${FACTS.faster}`,
    // (founder answers 2026-12-01) The trial's days count from the scope confirmation; every paid batch is BATCH_DAYS (no start point stated).
    `- Turnaround: a trial is usually ready ${TRIAL_DAYS} ${TRIAL_FROM}, and a paid batch usually takes ${BATCH_DAYS}. Exact delivery dates are confirmed in the pilot agreement.`,
    `- Every package includes: ${PACKAGE_INCLUDES.map((s) => s.charAt(0).toLowerCase() + s.slice(1)).join('; ')}.`,
    `- Results: ${RESULTS_NOTE.long}`,
    `- Contact: ${SITE.email}, or "${PRIMARY_ACTION.label}" at ${SITE_ORIGIN}${PRIMARY_ACTION.to}.`,
    ...(phone ? [`- Phone${whatsapp && whatsapp.display === phone.display ? ' and WhatsApp' : ''}: ${phone.display}.`] : []),
    ...(whatsapp && whatsapp.display !== phone?.display ? [`- WhatsApp: ${whatsapp.display}.`] : []),
    // (founder answer 8) Where and in which languages.
    '- Where we shoot: Bengaluru. Soon also in other major Indian cities, at an additional cost.',
    '- Languages: English, Hindi (optional) or Hinglish.',
    // (founder answer 15) One parent line; the former name once.
    `- Who runs it: ${SITE.name} (formerly Kreators.Agency) is owned and run by ${SITE.owner.name}, a Bengaluru studio${lead ? ` led by its founder, ${lead.name}` : ''}.`,
    '',
    '## Pages',
    '',
    page('/about', 'About us', 'who we are, who owns us, the founder, where we shoot and in which languages.'),
    page('/case-studies', 'Case studies', `${CASE_STUDIES_PAGE.description.charAt(0).toLowerCase()}${CASE_STUDIES_PAGE.description.slice(1)}`),
    page('/how-we-work', 'How we work', 'how a vox pop is planned, shot and edited.'),
    page('/pricing', 'Pricing', 'the packages and what every package includes.'),
    page('/trial', 'The trial', 'how the trial works and what happens after it.'),
    page('/video-library', 'Video library', 'the videos made so far.'),
    page('/why-voxpop', 'Why vox pop', 'why unscripted answers from strangers hold attention, and what research says about trust.'),
    page('/why-kreators', 'Why Kreators', 'why brands choose unscripted street interviews with strangers over scripted creator content.'),
    page('/founders', 'Vox pop for founders', formatLine('founders')),
    page('/events', 'Vox pop at events', formatLine('events')),
    page('/retail', 'Vox pop for retail', formatLine('retail')),
    page('/faq', 'FAQ', 'answers about the format, the trial, pricing, production, working together, rights and results.'),
    page('/contact', 'Contact', 'request a trial video.'),
    page('/careers', 'Careers', 'roles on the team and how to send us your work.'),
    page('/legal/terms', 'Terms of Service', 'the terms for trials and packages.'),
    page('/legal/privacy', 'Privacy Policy', 'what the site collects and why.'),
    '',
    '## Case studies',
    '',
    ...CASE_STUDIES.map((c) => `- [${c.brand} case study](${SITE_ORIGIN}${caseStudyPath(c)}): ${c.videos} videos for ${c.brand} (${c.category.toLowerCase()}). ${c.summary}`),
    '',
    '## FAQ',
    '',
    ...FAQS.map((f) => `- [${f.q}](${SITE_ORIGIN}/faq/${f.slug}): ${f.a}`),
    '',
    '## Blog',
    '',
    ...metas.map((m) => `- [${m.title}](${postUrl(m.slug)}): ${m.description}`),
    '',
    '## Optional',
    '',
    `- [Blog feed](${SITE_ORIGIN}/blog/rss.xml): every post, newest first.`,
    `- [Sitemap](${SITE_ORIGIN}/sitemap.xml): every public page.`,
    '',
  ];
  return lines.join('\n');
}
