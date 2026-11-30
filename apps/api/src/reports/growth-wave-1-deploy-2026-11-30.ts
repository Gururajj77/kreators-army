// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from growth-wave-1-deploy.txt.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: 'growth-wave-1-deploy-2026-11-30',
  title: 'Growth wave 1 deploy notes',
  date: '2026-11-30',
  summary: 'What wave 1 (WP1 to WP5) changed, the checks to run before and after deploying it, and the known risks.',
  markdown: `# Kreators.Army growth wave 1 (WP1-WP5): deploy checklist

Written by the integration gate, 2026-11-30. Nothing has been deployed and no git command has been run. The working tree is still uncommitted on main (last commit 6387439 "beta V1.5").

## 0. Gate result

Ready to deploy once the founder approves. Every gate check passes. The one exception is the harness ring flow, which has 15 known failures from stale expectations; live code fails the same checks (section 6). Full gate report: .work/growth/build/gate/HANDOFF.txt

## 1. Before you deploy (founder)

- [ ] Approve the visible changes listed in section 2. Side-by-side screenshots of live and new versions: .work/v2-shots/growth/compare/ (/, /pricing, /contact, /faq and /why-kreators, at 390 and 1440 px)
- [ ] DECIDE F5 / KA-10 FIRST. This is the most important item.
  - Every page is now delivered as real HTML. Search engines and AI crawlers now read the home page's proof row as plain text: "100M+ Views", "5/5 (440)", "500+ Creators", the testimonial metric headlines and the team stats ("10+", "100+", "99%").
  - None of this is in the JSON-LD or llms.txt, but it is in the page HTML.
  - The backlog says to make the F5 decision before this deploy, because these figures become crawlable on deploy.
  - Option A: approve F5 (remove or relabel), then deploy.
  - Option B: accept the figures being crawlable as they are.
- [ ] Founder name: "Shubham Aggarwal" now appears in the Organization JSON-LD (founder) and in llms.txt ("Founder:").
  - It was already public on the blog and in the Terms.
  - F15 may change this later.
- [ ] Deploy the usual way:
  - \`pnpm deploy\` from the repo root builds apps/web/dist, then runs wrangler deploy for apps/api.
  - Run it from a clean build, so the prerendered pages, sitemap and llms.txt match this tree.

## 2. What changed

### WP1 - crawlable pages

- Every route is prerendered to HTML at build time: home, 17 pages, /contact-us, 25 FAQ answers, legal pages, 22 blog posts plus the blog index, and a noindex 404.html. React still renders the page in the browser and replaces the static markup.
- Each page has its own title, description, canonical, og/twitter tags and JSON-LD: Organization, WebSite and BreadcrumbList; a Service with four Offers (50000 / 85000 / 150000 / 35000 INR, GST extra) on / and /pricing; FAQPage on /faq; ContactPage; CollectionPage.
- llms.txt is expanded: package contents, phone, a "Founder:" line, more pages, and all 25 FAQ answers.
- New favicon.ico. html lang is now en-IN. A site-wide RSS link. The main stylesheet is renamed app-*.css.
- The service worker precaches only index.html as its offline fallback; pages are fetched network-first.
- Blog title: "Vox pop and street interview guides".

### WP2 - lead path

- /contact on phones: the form now starts in the first screen; the email and phone list moves under the form.
- Phones: on contact steps 2-5 the Next button is full width.
- The honeypot field is renamed (the API field is unchanged).
- Thank-you screen: a WhatsApp link.
- /faq: new title; "Link to this answer" on each answer; one link per group. Each /faq/<slug> page links to its money page and a guide.
- 7 blog posts get a CTA block. Every post's closing block adds "Packages start at ₹50,000 for 5 videos, GST extra." plus links to /pricing and /trial.
- 44 px tap targets for the mode switch and the back-to-top button.

### WP3 - proof and copy

- Home hero: a "Past results, not a promise." note under the proof row, and the new eyebrow "Vox pop street interviews for D2C brands".
- Home #about: H2 "Why vox pop with Kreators.Army".
- Home: Interaction H2 "Every video starts with a question"; the copy tile links to the library.
- Footer ask: "Start with a trial on your own brand". It wraps to 2 lines on desktop.
- /why-kreators: a new "Why brands pick Kreators.Army" section with six plates.
- /why-voxpop: the six-label strip becomes three reasons with guide links.
- /trial wording: "package" replaces "paid pilot".
- /testimonials: H1 "What clients told us". Metrics and quotes are untouched (KA-10 is still open).
- /numbers hides the ranking section while no video has views.
- Format pages (/events, /retail) show videos matched by brand and title.
- The hero video is chosen by brand (FyndFlow).
- The phone sticky bar is opaque.

### WP4 - pricing, process, formats, library

- /pricing: packages come first, then "Need a different number? Work out a batch".
- "Your first package starts with a trial on your own brand." plus a link to /trial under the package cards (on Home, /pricing and the Kit).
- Library: a trial card sits in the last cell of the first two rows, and the lead and meta text change.
- New titles for /pricing, /how-we-work and /video-library.
- Guide and next-step links on /pricing, /how-we-work, /events, /founders and /retail.
- New wording for the How we work loop caption and the Events lead.

### WP5 - speed and caching

- Home LCP: the first-paint cover no longer runs the intro animation (lab mobile LCP 1.4 s; live was 2.9 s).
- _headers: per-path Cache-Control (/assets 1 year immutable, /fonts 30 days, logos/cast/icons 7 days) and the llms.txt charset.
- theme.js preloads /api/videos on /, /video-library and /blog*.
- /api/videos keeps a 60-second copy per Cloudflare location (admin cookie or Authorization skips it).
- Logos re-encoded (92.6 KB down to 51.6 KB).
- Stored posters answer 304 to If-None-Match.
- /media ranges are streamed (FixedLengthStream) instead of reading the whole file.

### Gate fixes (2 source edits)

- apps/web/src/blog/posts/vox-pop-video-cost-india.ts:587: "...commits either of us to a paid pilot." becomes "...to a package." (KA-35 naming; WP3 flagged it but the file was WP2's)
- apps/web/src/styles/home.css: the phone Home brand pills go from 11 px to 12 px (KA-65 A11Y-02; WP5 flagged it but the file was WP3's). Every pill still fits its tile at 360 and 390 px.

## 3. Database: no migration needed

- No file changed in apps/api/migrations (the last one is still 0009_lead_drafts.sql) or packages/shared.
- No new D1 table or column, no new binding, secret or var.
- Do NOT run db:migrate for this deploy. (Migration 0010 belongs to KA-20 / F11 in a later wave and does not exist yet.)

## 4. Worker config and Worker code changes

\`apps/api/wrangler.jsonc\`: assets.not_found_handling "single-page-application" -> "404-page"

- Before: any unknown address answered 200 with the app shell.
- Now: an address with no file answers 404 with 404.html, a noindex "Page not found" page that still loads the app.
- Known pages are served from their prerendered file (/pricing -> pricing.html). /pricing/ answers 307 to /pricing.
- The build fails if a route in App.tsx has no prerendered page, so a real page cannot silently become a 404.
- Addresses are case-sensitive: /Pricing now answers 404 (it used to show the app shell).
- Nothing else in wrangler.jsonc changed: routes, D1 binding and run_worker_first are the same.

\`apps/api/src/index.ts\`

- /admin and /admin/* now fetch /admin from the assets, which is admin.html (the plain app shell plus noindex).
- They keep X-Robots-Tag noindex and Cache-Control no-store.
- Reason: the SPA fallback index.html is now the home page's markup.

\`apps/api/src/routes/videos.ts\`: /api/videos is cached at the edge for 60 s (caches.default, no binding needed). Errors are never stored.

- Visitors may see an admin edit up to about 60 s late per location, on top of the browser's existing 60 s.

\`apps/api/src/posters.ts\`: 304 Not Modified on a matching If-None-Match.

\`apps/api/src/media.ts\`

- A Range request is cut from the asset as it streams (FixedLengthStream).
- A ranged HEAD now asks the assets with GET (it used to answer 416).
- This has only been tested under local wrangler.

\`apps/web/public/_redirects\` (new): /rss.xml -> /blog/rss.xml 301.

\`apps/web/public/_headers\`: the /* block (CSP etc.) is unchanged and still identical to apps/api/src/headers.ts (headers.test.ts passes). Only path blocks were added.

## 5. After deploy: checks (copy and paste)

\`\`\`sh
S=https://kreators.army
\`\`\`

### Pages, canonical, 404

\`\`\`sh
curl -s -o /dev/null -w "%{http_code}\\n" $S/                                  # 200
curl -s $S/pricing | grep -o '<link rel="canonical"[^>]*>'                    # href="https://kreators.army/pricing" (exactly one)
curl -s $S/contact-us | grep -o '<link rel="canonical"[^>]*>'                 # href="https://kreators.army/contact"
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\\n" $S/pricing/          # 307 .../pricing
curl -s -o /dev/null -w "%{http_code}\\n" $S/does-not-exist                    # 404
curl -s $S/does-not-exist | grep -o '<meta name="robots"[^>]*>'               # noindex
curl -s -o /dev/null -w "%{http_code}\\n" $S/faq/nope                          # 404
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\\n" $S/rss.xml           # 301 .../blog/rss.xml
curl -s $S/sitemap.xml | grep -o '<loc>' | wc -l                              # 65
curl -s -o /dev/null -w "%{http_code} %{content_type}\\n" $S/favicon.ico       # 200 image/...
\`\`\`

### JSON-LD and social tags

\`\`\`sh
curl -s $S/pricing | grep -o '"@type":"Offer"' | wc -l                        # 4
curl -s $S/ | grep -o '"@type":"Offer"' | wc -l                               # 4
curl -s $S/faq | grep -o '"@type":"Question"' | wc -l                         # 25
curl -s $S/faq/how-much-does-it-cost | grep -o '"@type":"Question"' | wc -l   # 1
curl -s $S/ | grep -o 'application/ld+json' | wc -l                           # 1 or more
curl -s $S/ | grep -oE '"@type":"(AggregateRating|Review|JobPosting|VideoObject)"' | wc -l   # 0
curl -s $S/ | grep -o '<meta property="og:image"[^>]*>'                       # https://kreators.army/media/fyndflow.jpg
curl -s $S/pricing | grep -o '<title>[^<]*</title>'                           # Vox pop video pricing: packages from ₹50,000 | Kreators.Army
\`\`\`

### Admin stays hidden

\`\`\`sh
curl -sI $S/admin | grep -iE '^(HTTP|x-robots-tag|cache-control)'             # 200, noindex, no-store
curl -s $S/admin | grep -c 'data-prerendered'                                 # 0
\`\`\`

### Headers and caching

\`\`\`sh
curl -sI $S/ | grep -iE '^(content-security-policy|x-content-type-options|cache-control)'   # CSP present, as before
A=$(curl -s $S/ | grep -oE '/assets/index-[A-Za-z0-9_-]+\\.js' | head -1); curl -sI $S$A | grep -i '^cache-control'   # public, max-age=31536000, immutable
curl -sI $S/fonts/google-sans-flex-latin.woff2 | grep -i '^cache-control'     # public, max-age=2592000
curl -sI $S/logos/8club.jpg | grep -iE '^(cache-control|content-length)'      # max-age=604800, about 5133 bytes
curl -sI $S/llms.txt | grep -i '^content-type'                                # text/plain; charset=utf-8
curl -s $S/llms.txt | grep -c '^## FAQ'                                       # 1
curl -s -o /dev/null -D - -H 'Range: bytes=0-1023' $S/media/8club.mp4 | grep -iE '^(HTTP|content-range|content-length)'   # 206, bytes 0-1023/..., 1024
for i in 1 2; do curl -s -o /dev/null -w "%{http_code} %{time_total}s\\n" $S/api/videos; done   # 200 both; the second is usually faster
curl -sI $S/api/videos | grep -i '^cache-control'                             # public, max-age=60
\`\`\`

### In a browser (phone and desktop, once)

- [ ] Open /, /pricing, /contact, /faq and /why-kreators. They look like the gate screenshots. A returning visitor gets the new version (the service worker uses skipWaiting).
- [ ] /contact: fill step 1 only and check the form behaves. Do not send a fake brief to the live API unless you mean to.
- [ ] /admin: the lock screen shows (not the home page). After you sign in, an edit shows in /admin at once. The public list may take up to about 2 minutes (edge copy plus browser cache).

### Search and AI

- [ ] Search Console (KA-03; needs F2 DNS verification first):
  - submit https://kreators.army/sitemap.xml;
  - URL Inspection -> Request indexing for /, /pricing, /faq, /why-kreators, /video-library and /blog/vox-pop-video-cost-india.
- [ ] Bing Webmaster Tools: import from Search Console and submit the same sitemap.
- [ ] Rich Results Test (search.google.com/test/rich-results) on /, /pricing, /faq, one /faq/<slug> and one blog post: no errors.
  - Expect Organization, Breadcrumbs, and FAQ on /faq.
  - Google shows FAQ rich results mostly for government and health sites, so a valid but unshown FAQ is normal.
- [ ] validator.schema.org on / and /pricing: Service, Offer x4, no warnings about price.
- [ ] Social previews:
  - LinkedIn Post Inspector (linkedin.com/post-inspector) on /, /pricing and /faq;
  - paste the links in WhatsApp and X: each shows its own title, description and the FyndFlow street image.
- [ ] Re-run the audit scripts against live and compare with the pre-deploy numbers:
  - \`node .work/growth/tech-seo/rawcrawl.cjs\`. Expect: unique titles 24 -> 65, canonicals 23 -> 65, JSON-LD 23 -> 65, median raw words 13 -> about 434.
  - \`node .work/growth/perf/measure.cjs\`. Lab, before -> after:
    - mobile / LCP: 2.9 s -> about 1.4-1.5 s;
    - CLS: 0;
    - TBT on /: about 110 ms -> about 400-470 ms (see section 7).
- [ ] PageSpeed Insights (mobile) for / and /pricing a day after deploy. Field data (CrUX) needs about 28 days.

### If something is wrong

- \`pnpm --filter @kreators/api exec wrangler rollback\` returns to the previous Worker version.
- Or redeploy from the last commit (6387439).
- No database change needs undoing.

## 6. Gate checks run (on .work/growth/build/gate/dist)

- Typecheck: web, api and shared all pass.
- pnpm -r test: shared 212/212 and api 172/172 (including headers.test.ts, admin-shell, videos, media and posters). Web has no test script.
- Build:
  - prerender: 22 posts + 44 other pages, 71 files;
  - copy-lint clean;
  - perf-budget within budget (entry 340.8 kB, first load 711.1 kB in 5 files);
  - blog validator 22/22 PASS.
- WP1 static-check on all 65 sitemap URLs plus /contact-us: PASS.
  - 65 unique titles and descriptions, self canonicals, JSON-LD parses, one H1 each.
  - /faq has 25 Questions; / and /pricing have 4 Offers.
- Local wrangler (worker.cjs, port 21662), 25 of 25 pass:
  - /pricing 200; /pricing/ 307; unknown pages 404 (noindex 404 page); /admin noindex + no-store; /rss.xml 301;
  - /assets immutable; /fonts 30 d; /logos 7 d; llms.txt charset;
  - ranged /media 206 with Content-Length.
- smoke.cjs (41 routes x 1440/390 x light/dark): 164/164 pass. After the gate fixes, home, the cost post and the library were re-run: 12/12.
- Flows:
  - contact 93/93 (static and worker);
  - library 248/248;
  - player 33/33;
  - theme 32/32;
  - street-sizes 8/8;
  - hover 18/18;
  - pause 51 pass, 28 skip (subject not on that page);
  - scene 15/15 (kit build);
  - previews 34/34 (worker + MEGA mock, bench and timing skipped);
  - ring 195 pass, 15 fail. The failures are the library ring's dealing order and keyboard steps. The ring now deals cards at random, and live code fails the same 13 checks. The other 2 vary from run to run.

## 7. Known risks (none blocks the deploy)

- KA-10 / F5: unverified figures are crawlable (section 1).
- Lab TBT on mobile / rose from about 110 ms to 400-470 ms. Total long-task time is unchanged (about 760-890 ms, against 790-830 ms before).
  - The longest single task fell from about 330 ms to about 190 ms.
  - TBT went up because the prerendered page paints about 0.4 s earlier, so the same React work now counts after first paint.
  - In practice, a tap in the first second or so after the page appears may wait up to about 0.2 s.
- The prerendered home markup is replaced when React renders (65-455 ms after first paint), so the hero H1 rise animation restarts.
  - /why-kreators on phones briefly shows the desktop segment ("Scripted | Both | Vox pop").
  - In dark theme, the static paint shows the light face of the theme toggle.
  - Owners: W2 / WP3 follow-ups.
- /blog has a small CLS (about 0.03) from the bento mark (blog.css / bento.tsx; W2).
- Hero speech bubble on /contact step 2 at 1440 covers Bolu and Tiko (cast/hover.ts placeBubble; KA-66 deferred).
- Format pages and the hero video depend on live brand names and title phrases. Renaming a video in /admin can drop it from /events or /retail (the page then falls back to a random draw).
- "Every package starts with a trial on your own brand." may not hold for returning clients. A one-line alternative is in WP4's hand-off.
- Assets 404s inherit the /assets immutable header (normal for hashed names).

## Lead's follow-up fixes (after the gate, 2026-11-30)

### From the copy review (.work/growth/build/review/HANDOFF.txt):

- M2: the new arrow links on /why-kreators and /why-voxpop now use the site's orange text-action style (pages-a.css), not black.
- M3: "Every package starts with a trial" -> "Your first package starts with a trial on your own brand." (Packages.tsx).
- N1: /trial lead no longer repeats "7 to 14 days" (it stays in the first plate).
- N2: the Home library-count line is orange, so it reads as a link on touch screens.
- N3: /why-voxpop reasons: no repeated "not scripted"; reason 2 title "Made for the feed".
- N4: /testimonials lead and meta reworded (no repeat of the H1; meta Flesch up).
- N7: llms.txt no longer repeats the BrandingBum line; it says "Founder: Shubham Aggarwal."

Re-checked on .work/growth/build/final/dist: web typecheck, build, copy-lint clean, static check PASS (66 pages, 65 unique titles and descriptions, sw precaches only index.html, 25 FAQ lines in llms.txt), perf budget within budget.
`,
};

export default report;
