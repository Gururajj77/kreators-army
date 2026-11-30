// The blog's build-time render (FORMAT.md section 9, "static first"). The web build's blogPrerender plugin (apps/web/scripts/blogPrerender.ts) loads
// this module in Node through Vite's SSR loader after the client build, and writes what it returns into dist:
//
//   blog/<slug>.html   every post (drafts too, served noindex), the full article inside #root
//   blog.html          the index
//   blog/rss.xml, sitemap.xml, llms.txt
//
// The Worker's static assets serve /blog/<slug> from blog/<slug>.html and /blog from blog.html with a 200 (html_handling "auto-trailing-slash"),
// and /blog/ redirects to /blog. Each page is the article inside the real Layout (backdrop, nav, footer: ../site/prerender.tsx renderInLayout), as the
// other pages are. When the app's script runs, createRoot replaces #root; until the page's own chunk arrives the layout shows this same markup
// (site/Layout.tsx), so the words never blink out.
//
// A post that would make a broken page fails the build here, with every problem listed (./check.ts, and the site's page checks).

import type { ReactElement } from 'react';
import { BLOG_PAGE_TITLE, page, socialImage, titleOf } from '../lib/prerenderPage';
import { checkPage, layoutRoutes, renderInLayout } from '../site/prerender';
import { checkPost } from './check';
import { ALL_ENTRIES, ENTRIES, LIVE_SLUGS, REGISTRY_ERRORS, REGISTRY_WARNINGS, nextEntry, relatedEntries } from './registry';
import { BLOG_DESCRIPTION, IndexView, StaticTools } from './render/IndexView';
import { PostView } from './render/PostView';
import { blogJsonLd, headTags, llmsTxt, postJsonLd, rssXml, sitemapXml } from './seo';
import type { Post } from './types';

export interface PrerenderInput {
  /** The built dist/index.html. */
  template: string;
  /** Stylesheets the blog's page chunks load (their CSS is not in the first download), linked so the static page is styled at once. */
  css: { index: string[]; post: string[] };
  /** Scripts worth fetching early: the page chunk and its imports, and each post's own chunk by slug. */
  preload: {
    index: string[];
    post: string[];
    bodies: Record<string, string[]>;
  };
}

export interface PrerenderOutput {
  /** Paths relative to dist. */
  files: { path: string; content: string }[];
  posts: number;
  /** Posts left out because they are still being written. */
  warnings: string[];
}

const uniq = (list: string[]) => [...new Set(list)];

/** The page's article inside the Layout, as #root's markup. */
async function inLayout(path: string, element: ReactElement): Promise<string> {
  return (await renderInLayout(path, layoutRoutes(path, element))).root;
}

export async function prerenderBlog(input: PrerenderInput): Promise<PrerenderOutput> {
  const image = socialImage(input.template);

  // Every post loads and passes the build's check, or nothing is written.
  const errors = [...REGISTRY_ERRORS];
  const posts = new Map<string, Post>();
  for (const e of ALL_ENTRIES) {
    try {
      const post = await e.load();
      if (!e.legacy) errors.push(...checkPost(post, e.slug));
      posts.set(e.slug, post);
    } catch (err) {
      errors.push(`${e.slug}: could not load (${(err as Error).message})`);
    }
  }
  if (errors.length) throw new Error(`blog prerender: ${errors.length} problem(s) would ship a broken page:\n  - ${errors.join('\n  - ')}`);

  const files: PrerenderOutput['files'] = [];
  const metas = ENTRIES.map((e) => e.meta);
  const summaries = new Map(ALL_ENTRIES.map((e) => [e.slug, e.summary]));

  for (const e of ALL_ENTRIES) {
    const post = posts.get(e.slug) as Post;
    const { meta } = post;
    const path = `/blog/${e.slug}`;
    const next = nextEntry(e.slug);
    const root = await inLayout(
      path,
      <PostView
        post={post}
        mode="static"
        liveSlugs={LIVE_SLUGS}
        related={relatedEntries(meta, post.related).map((r) => r.meta)}
        summaries={summaries}
        next={next?.meta}
      />,
    );
    const head = headTags({
      path,
      title: meta.title,
      description: meta.description,
      type: 'article',
      image,
      jsonLd: postJsonLd(post, image.url),
      noindex: Boolean(meta.draft),
      article: {
        published: meta.datePublished || undefined,
        modified: meta.dateModified || undefined,
        section: meta.category,
        tags: meta.tags,
      },
    });
    const html = page(input.template, {
      path,
      title: meta.metaTitle,
      description: meta.description,
      head,
      css: input.css.post,
      preload: uniq([...input.preload.post, ...(input.preload.bodies[e.slug] ?? [])]),
      root,
      htmlAttrs: { 'data-field': '' },
    });
    errors.push(...checkPage(path, html, { minWords: 40 }));
    files.push({ path: `blog/${e.slug}.html`, content: html });
  }

  const indexTitle = titleOf({ title: BLOG_PAGE_TITLE });
  const indexHtml = page(input.template, {
    path: '/blog',
    title: indexTitle,
    description: BLOG_DESCRIPTION,
    head: headTags({
      path: '/blog',
      title: indexTitle,
      description: BLOG_DESCRIPTION,
      type: 'website',
      image,
      jsonLd: blogJsonLd(metas),
    }),
    css: input.css.index,
    preload: input.preload.index,
    root: await inLayout('/blog', <IndexView metas={metas} summaries={summaries} tools={<StaticTools metas={metas} />} results={null} />),
    htmlAttrs: { 'data-field': '' },
  });
  errors.push(...checkPage('/blog', indexHtml, { minWords: 40 }));
  files.push({ path: 'blog.html', content: indexHtml });
  if (errors.length) throw new Error(`blog prerender: ${errors.length} problem(s) would ship a broken page:\n  - ${errors.join('\n  - ')}`);

  files.push({ path: 'blog/rss.xml', content: rssXml(metas) });
  files.push({ path: 'sitemap.xml', content: sitemapXml(metas) });
  files.push({ path: 'llms.txt', content: llmsTxt(metas) });
  return { files, posts: ALL_ENTRIES.length, warnings: [...REGISTRY_WARNINGS] };
}
