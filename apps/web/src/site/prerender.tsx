// Every public page but the blog as static HTML (growth backlog KA-01). The web build's prerender plugin (apps/web/scripts/blogPrerender.ts) loads this
// module in Node through Vite's SSR loader after the client build and writes what it returns into dist:
//
//   index.html (home: written last, after the blog has used the untouched template), pricing.html, trial.html, … , contact-us.html (canonical
//   /contact), faq.html, faq/<slug>.html for every answer, about.html, case-studies.html, case-studies/<slug>.html for every case study
//   (lib/caseStudies.ts), legal/privacy.html, legal/terms.html, and 404.html (noindex; still boots the app)
//
// Each page is the real Layout (backdrop, nav, page, footer) rendered by React Router's static router, so a crawler that runs no JavaScript (most AI
// and answer engines, every link preview) reads the same words, links, title, description, canonical, Open Graph tags and JSON-LD as a visitor.
// Cloudflare's static assets serve /pricing from pricing.html with a 200, and /pricing/ redirects to /pricing.
//
// How it stays safe:
//  - renderToStaticMarkup only (the stream API writes inline scripts) and hydrate={false} (else React Router writes its hydration data inline): the
//    CSP allows no inline script, and the build fails on any <script in a page's body.
//  - Data queries are off, so video sections render their loading state and nothing is fetched at build: no API, no MEGA address in the HTML.
//  - Each page's Seo is its one source of title, description and canonical (components/ui.tsx records them as SSR_HEAD in Node).
//  - The client does not hydrate: main.tsx still uses createRoot, which replaces this markup with the same components (after the first paint).
//  - renderToStaticMarkup quietly renders a Suspense fallback when a page throws, so the checks below fail the build on the skeleton, on no or two
//    H1s, on a missing Seo, on a page with almost no words, on a MEGA address and on JSON-LD that does not parse.

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LazyMotion, MotionConfig } from 'motion/react';
import type { ComponentType, ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouterProvider, createStaticHandler, createStaticRouter, type RouteObject } from 'react-router';
import { STATIC_ROUTES } from '../blog/routes';
import { headTags, siteJsonLd, type SitePageKind } from '../blog/seo';
import { Backdrop } from '../components/backdrop/Backdrop';
import { SSR_HEAD } from '../components/ui';
import { CASE_STUDIES, caseStudyBySlug, caseStudyPath } from '../lib/caseStudies';
import { FAQS, NAV_GROUPS } from '../lib/content';
import features from '../lib/motionFeatures';
import { SITE_ORIGIN, page, socialImage, titleOf, type SeoHead } from '../lib/prerenderPage';
import { NotFound } from '../screens/NotFound';
import { Home } from './Home';
import { Layout } from './Layout';
import { VideoLibrary } from './VideoLibrary';
import About from './pages/About';
import Careers from './pages/Careers';
import CaseStudies from './pages/CaseStudies';
import CaseStudy from './pages/CaseStudy';
import Contact from './pages/Contact';
import Events from './pages/Events';
import FaqAnswer from './pages/FaqAnswer';
import FaqPage from './pages/FaqPage';
import Founders from './pages/Founders';
import HowWeWork from './pages/HowWeWork';
import Numbers from './pages/Numbers';
import Pricing from './pages/Pricing';
import Privacy from './pages/Privacy';
import Retail from './pages/Retail';
import Terms from './pages/Terms';
import Testimonials from './pages/Testimonials';
import Trial from './pages/Trial';
import WhyKreators from './pages/WhyKreators';
import WhyVoxpop from './pages/WhyVoxpop';

/** Each public route's page and the module that starts its chunk (App.tsx ROUTE_LOADERS), whose scripts and stylesheets the static page links. */
const PAGES: Record<string, { Page: ComponentType; chunk: string | null; kind: SitePageKind; minWords?: number }> = {
  '/': { Page: Home, chunk: null, kind: { type: 'home' } },
  // The library's words are its videos, which load at run time: statically it is the heading, the lead and the filters.
  '/video-library': { Page: VideoLibrary, chunk: 'VideoLibrary', kind: { type: 'collection' }, minWords: 15 },
  '/how-we-work': { Page: HowWeWork, chunk: 'HowWeWork', kind: { type: 'page' } },
  '/trial': { Page: Trial, chunk: 'Trial', kind: { type: 'page' } },
  '/pricing': { Page: Pricing, chunk: 'Pricing', kind: { type: 'pricing' } },
  '/why-kreators': { Page: WhyKreators, chunk: 'WhyKreators', kind: { type: 'page' } },
  '/why-voxpop': { Page: WhyVoxpop, chunk: 'WhyVoxpop', kind: { type: 'page' } },
  '/testimonials': { Page: Testimonials, chunk: 'Testimonials', kind: { type: 'page' } },
  '/founders': { Page: Founders, chunk: 'Founders', kind: { type: 'page' } },
  '/events': { Page: Events, chunk: 'Events', kind: { type: 'page' } },
  '/retail': { Page: Retail, chunk: 'Retail', kind: { type: 'page' } },
  '/numbers': { Page: Numbers, chunk: 'Numbers', kind: { type: 'page' } },
  '/careers': { Page: Careers, chunk: 'Careers', kind: { type: 'page' } },
  '/about': { Page: About, chunk: 'About', kind: { type: 'about' } },
  // The cards' posters load at run time: statically each card is its brand, its line and its link.
  '/case-studies': { Page: CaseStudies, chunk: 'CaseStudies', kind: { type: 'case-studies' } },
  '/contact': { Page: Contact, chunk: 'Contact', kind: { type: 'contact' } },
  '/contact-us': { Page: Contact, chunk: 'Contact', kind: { type: 'contact' } },
  '/faq': { Page: FaqPage, chunk: 'FaqPage', kind: { type: 'faq' } },
  '/legal/privacy': { Page: Privacy, chunk: 'Privacy', kind: { type: 'page' } },
  '/legal/terms': { Page: Terms, chunk: 'Terms', kind: { type: 'page' } },
};
/** The prerendered 404's own address: never a real page, so the layout never mistakes its markup for one. */
export const NOT_FOUND_PATH = '/404';

/** Scripts and stylesheets a page chunk needs beyond the first download, by the chunk's module name (scripts/blogPrerender.ts). */
export type ChunkGraph = Record<string, { css: string[]; js: string[] }>;

export interface SitePrerenderInput {
  /** The built dist/index.html, untouched. */
  template: string;
  chunks: ChunkGraph;
}

export interface SitePrerenderOutput {
  /** Paths relative to dist; index.html among them (the caller writes it last). */
  files: { path: string; content: string }[];
  pages: number;
}

/** The Seo-free pieces every page shares: the backdrop under everything and the layout, as App.tsx mounts them. */
function Shell() {
  return (
    <>
      <Backdrop />
      <Layout />
    </>
  );
}

const SITE_ROUTES: RouteObject[] = [
  {
    element: <Shell />,
    children: [
      ...Object.entries(PAGES).map(([path, p]) => ({ path, element: <p.Page /> })),
      { path: '/faq/:slug', element: <FaqAnswer /> },
      { path: '/case-studies/:slug', element: <CaseStudy /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

/** One fixed element at one address inside the Layout (the blog's static article and index, src/blog/prerender.tsx). */
export const layoutRoutes = (path: string, element: ReactElement): RouteObject[] => [
  {
    element: <Shell />,
    children: [
      { path, element },
      { path: '*', element: <NotFound /> },
    ],
  },
];

/** One page rendered inside the Layout, as the static HTML of #root, with what its Seo said. */
export async function renderInLayout(path: string, routes: RouteObject[] = SITE_ROUTES): Promise<{ root: string; seo: SeoHead[] }> {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`${SITE_ORIGIN}${path}`));
  if (context instanceof Response) throw new Error(`prerender: ${path} answered ${context.status} instead of a page`);
  const router = createStaticRouter(handler.dataRoutes, context);
  // Queries never run: the video sections stay in their loading state, as they look before /api/videos answers.
  const client = new QueryClient({ defaultOptions: { queries: { enabled: false, retry: false } } });
  SSR_HEAD.length = 0;
  const tree: ReactElement = (
    <LazyMotion strict features={features}>
      <MotionConfig reducedMotion="always">
        <QueryClientProvider client={client}>
          <StaticRouterProvider router={router} context={context} hydrate={false} />
        </QueryClientProvider>
      </MotionConfig>
    </LazyMotion>
  );
  let root = renderToStaticMarkup(tree);
  // React hoists a preload for each eager image to the front of the markup. The live page fetches its own images (theme.js preloads the hero
  // poster), and a list of them in <body> would only compete with it, so they go.
  root = root.replace(/^(?:<link rel="preload" as="image"[^>]*\/?>)+/, '');
  return { root, seo: SSR_HEAD.splice(0) };
}

/** Visible words in a piece of markup (no tags, no inline SVG). */
export function wordsOf(html: string): number {
  const text = html
    .replace(/<svg\b[\s\S]*?<\/svg>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text ? text.split(' ').filter((w) => /[\p{L}\p{N}]/u.test(w)).length : 0;
}

/** Every VideoObject node in a parsed JSON-LD block, however deep. */
function videoObjects(data: unknown, out: Record<string, unknown>[] = []): Record<string, unknown>[] {
  if (Array.isArray(data)) for (const d of data) videoObjects(d, out);
  else if (data && typeof data === 'object') {
    const o = data as Record<string, unknown>;
    if (o['@type'] === 'VideoObject') out.push(o);
    for (const v of Object.values(o)) videoObjects(v, out);
  }
  return out;
}

/** The build's checks on one finished page (the whole HTML file). Returns the problems; none means it ships. */
export function checkPage(path: string, html: string, opts: { minWords?: number } = {}): string[] {
  const problems: string[] = [];
  const body = /<body\b[^>]*>([\s\S]*)<\/body>/.exec(html)?.[1] ?? '';
  const main = /<main id="main"[^>]*>([\s\S]*?)<\/main>/.exec(body)?.[1] ?? '';
  if ((html.match(/<h1\b/g) ?? []).length !== 1) problems.push(`${(html.match(/<h1\b/g) ?? []).length} <h1> (exactly one)`);
  if (/page-skeleton/.test(html)) problems.push('rendered the loading skeleton (the page threw while rendering)');
  if (/<script\b/i.test(body)) problems.push('a <script> in the body (the CSP blocks inline scripts)');
  if (/mega\.(?:nz|co\.nz)/i.test(html)) problems.push('a MEGA address');
  const min = opts.minWords ?? 40;
  if (wordsOf(main) < min) problems.push(`only ${wordsOf(main)} words in <main> (at least ${min})`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push('no <title>');
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1] ?? '');
    } catch (e) {
      problems.push(`JSON-LD does not parse (${(e as Error).message})`);
    }
  }
  if (!/application\/ld\+json/.test(html) && !/name="robots" content="noindex/.test(html)) problems.push('no JSON-LD');
  if (/"@type":"(?:AggregateRating|Review|JobPosting)"/.test(html)) problems.push('AggregateRating, Review or JobPosting markup');
  // (founder answer 20) A VideoObject only for a video posted on YouTube: its player and thumbnail are YouTube's, never a MEGA or library file.
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let data: unknown;
    try {
      data = JSON.parse(m[1] ?? '');
    } catch {
      continue;
    }
    for (const v of videoObjects(data)) {
      const embed = typeof v.embedUrl === 'string' ? v.embedUrl : '';
      const thumbs = ([] as unknown[]).concat(v.thumbnailUrl ?? []);
      if (!/^https:\/\/www\.youtube\.com\/embed\/[A-Za-z0-9_-]{11}$/.test(embed)) problems.push(`a VideoObject without a YouTube embedUrl (${embed || 'none'})`);
      if ('contentUrl' in v) problems.push('a VideoObject with a contentUrl (only YouTube embeds are allowed)');
      if (!thumbs.length || thumbs.some((t) => typeof t !== 'string' || !/^https:\/\//.test(t))) problems.push('a VideoObject without an absolute thumbnailUrl');
      if (typeof v.uploadDate !== 'string' || typeof v.name !== 'string' || typeof v.description !== 'string') problems.push('a VideoObject without name, description or uploadDate');
    }
  }
  if (/"@type":"Offer"[^}]*"price":0[,}]/.test(html)) problems.push('an Offer with a price of 0 (reads as "free")');
  return problems.map((p) => `${path}: ${p}`);
}

/** Short names for the breadcrumb trail: the nav's own labels, else the page's title. */
const NAV_LABELS: Record<string, string> = Object.fromEntries(NAV_GROUPS.flatMap((g) => g.links.map(([label, to]) => [to, label])));

const fileOf = (path: string) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

export async function prerenderSite(input: SitePrerenderInput): Promise<SitePrerenderOutput> {
  const { template } = input;
  const image = socialImage(template);

  // Every public route in App.tsx (blog/routes.ts keeps the list) has a page here, or the build stops: a new route must not ship as the bare shell.
  const missing = STATIC_ROUTES.filter((r) => r !== '/blog' && !PAGES[r]);
  if (missing.length) throw new Error(`site prerender: no page for ${missing.join(', ')}; add it to PAGES in src/site/prerender.tsx`);

  const jobs: { path: string; kind: SitePageKind; chunk: string | null; noindex?: boolean; minWords?: number }[] = [
    ...Object.entries(PAGES).map(([path, p]) => ({ path, kind: p.kind, chunk: p.chunk, minWords: p.minWords })),
    ...FAQS.map((f) => ({ path: `/faq/${f.slug}`, kind: { type: 'faq-answer', slug: f.slug } as SitePageKind, chunk: 'FaqAnswer' })),
    ...CASE_STUDIES.map((c) => ({ path: caseStudyPath(c), kind: { type: 'case-study', slug: c.slug } as SitePageKind, chunk: 'CaseStudy' })),
    { path: NOT_FOUND_PATH, kind: { type: 'page' } as SitePageKind, chunk: null, noindex: true },
  ];

  const files: SitePrerenderOutput['files'] = [];
  const problems: string[] = [];
  for (const job of jobs) {
    let rendered: Awaited<ReturnType<typeof renderInLayout>>;
    try {
      rendered = await renderInLayout(job.path);
    } catch (e) {
      problems.push(`${job.path}: could not render (${(e as Error).message})`);
      continue;
    }
    const seo = rendered.seo;
    if (seo.length !== 1) {
      problems.push(`${job.path}: ${seo.length} Seo components rendered (exactly one: it gives the page its title and description)`);
      continue;
    }
    const head = seo[0] as SeoHead;
    if (Boolean(head.noindex) !== Boolean(job.noindex)) problems.push(`${job.path}: noindex is ${Boolean(head.noindex)}, expected ${Boolean(job.noindex)}`);
    const title = titleOf(head);
    const canonical = head.canonical ?? `${SITE_ORIGIN}${job.path}`;
    const faq = job.kind.type === 'faq-answer' ? FAQS.find((f) => f.slug === (job.kind as { slug: string }).slug) : undefined;
    const study = job.kind.type === 'case-study' ? caseStudyBySlug(job.kind.slug) : undefined;
    const crumbs =
      job.path === '/'
        ? []
        : faq
          ? [
              { name: NAV_LABELS['/faq'] ?? 'FAQ', url: `${SITE_ORIGIN}/faq` },
              { name: faq.q, url: canonical },
            ]
          : study
            ? [
                { name: NAV_LABELS['/case-studies'] ?? 'Case studies', url: `${SITE_ORIGIN}/case-studies` },
                { name: study.brand, url: canonical },
              ]
            : [{ name: NAV_LABELS[new URL(canonical).pathname] ?? head.title ?? title, url: canonical }];
    const chunk = job.chunk ? input.chunks[job.chunk] : undefined;
    if (job.chunk && !chunk) problems.push(`${job.path}: no chunk named ${job.chunk} in the bundle`);
    const html = page(template, {
      path: job.path,
      title,
      description: head.description,
      head: headTags({
        path: job.path,
        canonical: job.noindex ? undefined : canonical,
        title,
        description: head.description,
        type: 'website',
        image,
        // The 404 is no page to describe: no canonical, no graph.
        jsonLd: job.noindex ? undefined : siteJsonLd({ url: canonical, title, description: head.description, kind: job.kind, crumbs, image: image.url }),
        noindex: job.noindex,
      }),
      css: chunk?.css ?? [],
      preload: chunk?.js ?? [],
      root: rendered.root,
      htmlAttrs: { 'data-field': '' },
    });
    problems.push(...checkPage(job.path, html, { minWords: job.minWords ?? (job.noindex ? 5 : 40) }));
    files.push({ path: job.path === NOT_FOUND_PATH ? '404.html' : fileOf(job.path), content: html });
  }
  if (problems.length) throw new Error(`site prerender: ${problems.length} problem(s) would ship a broken page:\n  - ${problems.join('\n  - ')}`);
  return { files, pages: files.length };
}
