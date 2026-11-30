// The site's prerender, as a step of every web build (`pnpm --filter @kreators/web build`, and so `pnpm deploy`; any `vite build --outDir` too).
// After the client bundle is written, it loads src/blog/prerender.tsx and src/site/prerender.tsx through Vite's SSR loader (no port, no watcher),
// renders every public page to static HTML from the built index.html, and writes them with sitemap.xml, /blog/rss.xml and /llms.txt into the same
// dist. Most AI crawlers and every link preview do not run JavaScript; these files are what they read. A page that would ship broken fails the build
// (src/blog/check.ts, and the page checks in src/site/prerender.tsx).
//
// Order matters: every page is made from the untouched index.html, then the home page is written over index.html last. admin.html is the untouched
// template with noindex (the Worker serves it for /admin and /admin/*: apps/api/src/index.ts), so the admin never shows the home page's markup.
//
// The service worker precaches index.html alone among these pages (vite.config.ts globPatterns): the rest are fetched like any page, network first.

import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ResolvedConfig, Rollup } from 'vite';
import { blogSummary } from './blogSummary';

const PAGES = { post: /\/src\/site\/pages\/BlogPost\.tsx$/, index: /\/src\/site\/pages\/Blog\.tsx$/ };
const BODY = /\/src\/blog\/posts\/([a-z0-9]+(?:-[a-z0-9]+)*)\.ts$/;
/** Every lazy page chunk (App.tsx ROUTE_LOADERS), keyed by its module's name: 'Pricing', 'VideoLibrary', … */
const PAGE_CHUNK = /\/src\/site\/(?:pages\/)?([A-Z][A-Za-z]+)\.tsx$/;

interface Graph {
  css: { index: string[]; post: string[] };
  preload: { index: string[]; post: string[]; bodies: Record<string, string[]> };
  /** Each page chunk's scripts and stylesheets beyond the first download. */
  pages: Record<string, { css: string[]; js: string[] }>;
}

type OutFile = { path: string; content: string };

interface BlogModule {
  prerenderBlog(input: { template: string } & Omit<Graph, 'pages'>): Promise<{ files: OutFile[]; posts: number; warnings: string[] }>;
}

interface SiteModule {
  prerenderSite(input: { template: string; chunks: Graph['pages'] }): Promise<{ files: OutFile[]; pages: number }>;
}

interface PageModule {
  noindexShell(template: string): string;
}

/**
 * Which scripts and stylesheets each page needs beyond the first download, read from the bundle as written (writeBundle's, not generateBundle's:
 * until then the bundle still holds the CSS-only chunks Vite drops, and a page would preload a file that does not exist). index.html gets none of
 * these: its modulepreloads are what scripts/perf-budget.mjs counts as the first download, and the home page is in the entry chunk.
 */
function chunkGraph(bundle: Rollup.OutputBundle, base: string, fail: (msg: string) => never): Graph {
  const chunks = Object.values(bundle).filter((c): c is Rollup.OutputChunk => c.type === 'chunk');
  const byFile = new Map(chunks.map((c) => [c.fileName, c]));
  const closure = (start: Rollup.OutputChunk | undefined) => {
    const seen = new Set<string>();
    const visit = (file: string) => {
      if (seen.has(file)) return;
      seen.add(file);
      for (const dep of byFile.get(file)?.imports ?? []) visit(dep);
    };
    if (start) visit(start.fileName);
    return seen;
  };
  const entry = chunks.find((c) => c.isEntry);
  const first = closure(entry);
  const firstCss = new Set([...first].flatMap((f) => [...(byFile.get(f)?.viteMetadata?.importedCss ?? [])]));
  const url = (file: string) => `${base}${file}`;
  const need = (start: Rollup.OutputChunk | undefined, skip: Set<string>) => {
    const files = [...closure(start)].filter((f) => !skip.has(f));
    const css = [...new Set(files.flatMap((f) => [...(byFile.get(f)?.viteMetadata?.importedCss ?? [])]))].filter((c) => !firstCss.has(c));
    return { js: files.map(url), css: css.map(url), files };
  };
  const find = (re: RegExp) => chunks.find((c) => c.facadeModuleId && re.test(c.facadeModuleId));
  const postPage = need(find(PAGES.post), first);
  const indexPage = need(find(PAGES.index), first);
  if (!postPage.files.length || !indexPage.files.length) fail('blog prerender: could not find the Blog and BlogPost page chunks in the bundle');
  const shared = new Set([...first, ...postPage.files]);
  const bodies: Record<string, string[]> = {};
  const pages: Graph['pages'] = {};
  for (const c of chunks) {
    const slug = c.facadeModuleId ? BODY.exec(c.facadeModuleId)?.[1] : undefined;
    if (slug && !slug.startsWith('_')) bodies[slug] = need(c, shared).js;
    const name = c.facadeModuleId && !c.isEntry ? PAGE_CHUNK.exec(c.facadeModuleId)?.[1] : undefined;
    if (name) {
      const p = need(c, first);
      pages[name] = { css: p.css, js: p.js };
    }
  }
  return { css: { index: indexPage.css, post: postPage.css }, preload: { index: indexPage.js, post: postPage.js, bodies }, pages };
}

export function blogPrerender(): Plugin {
  let config: ResolvedConfig;

  return {
    name: 'kreators:blog-prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },

    writeBundle: {
      sequential: true,
      async handler(options, bundle) {
        if (config.build.ssr) return;
        const graph = chunkGraph(bundle, config.base, (msg) => this.error(msg));
        // Every file a page links must be in the bundle as written.
        for (const list of [...Object.values(graph.pages).flatMap((p) => [p.js, p.css]), graph.css.index, graph.css.post, graph.preload.index, graph.preload.post]) {
          for (const href of list) if (!bundle[href.slice(config.base.length)]) this.error(`prerender: a page links ${href}, which is not in the bundle`);
        }
        const outDir = options.dir ?? path.resolve(config.root, config.build.outDir);
        // The untouched template, read once: the home page is written over it last, so nothing is ever made from the home page.
        const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
        const { createServer } = await import('vite');
        const server = await createServer({
          configFile: false,
          root: config.root,
          logLevel: 'error',
          appType: 'custom',
          server: { middlewareMode: true, hmr: false, ws: false, watch: null },
          optimizeDeps: { noDiscovery: true, include: [] },
          esbuild: { jsx: 'automatic' },
          plugins: [blogSummary()],
        });
        try {
          const blog = (await server.ssrLoadModule('/src/blog/prerender.tsx')) as BlogModule;
          const site = (await server.ssrLoadModule('/src/site/prerender.tsx')) as SiteModule;
          const { noindexShell } = (await server.ssrLoadModule('/src/lib/prerenderPage.ts')) as PageModule;
          const blogOut = await blog.prerenderBlog({ template, css: graph.css, preload: graph.preload });
          for (const w of blogOut.warnings) config.logger.warn(`blog prerender: ${w}`);
          const siteOut = await site.prerenderSite({ template, chunks: graph.pages });
          const files: OutFile[] = [...blogOut.files, ...siteOut.files, { path: 'admin.html', content: noindexShell(template) }];
          const seen = new Set<string>();
          for (const f of files) {
            if (seen.has(f.path)) throw new Error(`prerender: two pages want ${f.path}`);
            seen.add(f.path);
          }
          // index.html (the home page) last.
          files.sort((a, b) => Number(a.path === 'index.html') - Number(b.path === 'index.html'));
          for (const f of files) {
            const dest = path.join(outDir, f.path);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, f.content);
          }
          config.logger.info(
            `prerender: ${blogOut.posts} posts and ${siteOut.pages} other pages, ${files.length} files (index.html last; admin.html, 404.html, blog/rss.xml, sitemap.xml, llms.txt)`,
          );
        } finally {
          await server.close();
        }
      },
    },
  };
}
