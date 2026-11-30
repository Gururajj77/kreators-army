// What the live Seo (components/ui.tsx) and the build's prerender (src/blog/prerender.tsx, src/site/prerender.tsx) must agree on: the origin, the
// title formula and the canonical rule. Plus page(), which fills the built index.html with one page for the prerender. Pure: no browser globals, no
// app imports, so the live entry can import the constants without pulling anything else in.

export const SITE_ORIGIN = 'https://kreators.army';
export const SITE_TITLE = 'Kreators.Army';
export const DEFAULT_TITLE = 'Vox Pop Street Interviews for D2C Brands | Kreators.Army';
/** The blog index's <title> (before the " | Kreators.Army" the formula adds). The page's own heading stays "Blog". */
export const BLOG_PAGE_TITLE = 'Vox pop and street interview guides';

/** What a page's Seo says about it. */
export interface SeoHead {
  title?: string;
  fullTitle?: string;
  description: string;
  noindex?: boolean;
  canonical?: string;
}

/** The whole <title>, as Seo writes it. */
export const titleOf = (h: Pick<SeoHead, 'title' | 'fullTitle'>): string => h.fullTitle ?? (h.title ? `${h.title} | ${SITE_TITLE}` : DEFAULT_TITLE);

/** An address as the one URL it is indexed under: lower case, no query or hash, no trailing slash (but '/'). */
export function canonicalPath(pathname: string): string {
  const path = pathname.split(/[?#]/)[0]!.toLowerCase().replace(/\/+$/, '');
  return path === '' ? '/' : path;
}

/** The absolute canonical URL: the page's own `canonical` (an alias names its main address) or the address it is shown at. */
export const canonicalUrl = (canonical: string | undefined, pathname: string): string =>
  canonical && /^https?:\/\//.test(canonical) ? canonical : `${SITE_ORIGIN}${canonicalPath(canonical ?? pathname)}`;

// ---------- The built index.html: its social image, and page() ----------

/** The social image, from the built index.html's og:image tags. */
export interface OgImage {
  url: string;
  width?: string;
  height?: string;
  alt?: string;
}

/** The social image as the built index.html names it (og:image, its size and alt), made absolute. */
export function socialImage(template: string): OgImage {
  const meta = (prop: string) => new RegExp(`<meta property="${prop}" content="([^"]*)"`).exec(template)?.[1];
  const url = meta('og:image');
  if (!url) throw new Error('prerender: the built index.html has no og:image to use as the social image');
  return {
    url: /^https?:/.test(url) ? url : `${SITE_ORIGIN}${url}`,
    width: meta('og:image:width'),
    height: meta('og:image:height'),
    alt: meta('og:image:alt')?.replace(/&quot;/g, '"').replace(/&amp;/g, '&'),
  };
}

export const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A function replacer throughout: page text may hold "$&" or "$1", which a string replacement would expand. */
function replaceOnce(html: string, re: RegExp, by: (...m: string[]) => string, what: string): string {
  if (!re.test(html)) throw new Error(`prerender: the built index.html has no ${what}; the template changed, so update src/lib/prerenderPage.ts`);
  return html.replace(re, by);
}

export interface PageInput {
  /** The page's path, for data-prerendered. */
  path: string;
  title: string;
  description: string;
  /** Tags for <head> (blog/seo.ts headTags), each marked data-pre. */
  head: string;
  /** Stylesheets the page's chunks load beyond the first download. */
  css: string[];
  /** Scripts worth fetching early: the page chunk and its imports. */
  preload: string[];
  /** The page's content alone, wrapped here in `<main id="main" data-prerendered><div>…` (the blog). */
  body?: string;
  /** Or the whole of #root (the backdrop, nav, main and footer), whose `<main id="main"` gets data-prerendered here (every other page). */
  root?: string;
  /** Attributes added to <html> (data-field: the backdrop is in the markup, so the body gives up its own colour as it does live). */
  htmlAttrs?: Record<string, string>;
}

/** The built index.html with this page's title, description, head tags, early fetches and markup. */
export function page(template: string, p: PageInput): string {
  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, () => `<title>${escAttr(p.title)}</title>`, '<title>');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, (_, a = '', b = '') => `${a}${escAttr(p.description)}${b}`, 'meta description');
  // The site-wide Open Graph and Twitter tags give way to the page's own (marked data-pre, in p.head).
  html = html.replace(/\s*<meta (?:property="og:[^"]+"|name="twitter:[^"]+") content="[^"]*"\s*\/?>/g, '');
  if (p.htmlAttrs) {
    const attrs = Object.entries(p.htmlAttrs)
      .map(([k, v]) => (v === '' ? ` ${k}` : ` ${k}="${escAttr(v)}"`))
      .join('');
    html = replaceOnce(html, /<html\b([^>]*)>/, (_, a = '') => `<html${a}${attrs}>`, '<html>');
  }
  const links = [
    ...p.css.map((href) => `<link rel="stylesheet" crossorigin href="${escAttr(href)}">`),
    ...p.preload.map((href) => `<link rel="modulepreload" crossorigin href="${escAttr(href)}">`),
  ];
  html = replaceOnce(html, /<\/head>/, () => `  ${[p.head, ...links].filter(Boolean).join('\n    ')}\n  </head>`, '</head>');
  let root: string;
  if (p.root !== undefined) {
    if ((p.root.match(/<main id="main"/g) ?? []).length !== 1) throw new Error(`prerender: ${p.path} must have exactly one <main id="main">`);
    root = p.root.replace(/<main id="main"/, () => `<main id="main" data-prerendered="${escAttr(p.path)}"`);
  } else {
    root = `<main id="main" tabindex="-1" data-prerendered="${escAttr(p.path)}"><div>${p.body ?? ''}</div></main>`;
  }
  html = replaceOnce(html, /<div id="root"><\/div>/, () => `<div id="root">${root}</div>`, '<div id="root"></div>');
  return html;
}

/** The untouched template for a page that must never be indexed and has no static markup of its own (the admin). */
export function noindexShell(template: string): string {
  return replaceOnce(template, /<\/head>/, () => `  <meta name="robots" content="noindex,nofollow" />\n  </head>`, '</head>');
}
