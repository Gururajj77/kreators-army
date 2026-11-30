// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from growth-audit.txt.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: 'growth-audit-2026-11-30',
  title: 'Growth audit and backlog (2026-11-30)',
  date: '2026-11-30',
  summary: 'The growth audit: business summary, scorecard, competitor notes, the 73-item backlog with work packages, and the questions the founder answered.',
  markdown: `# Kreators.Army growth backlog, 2026-11-30

_The growth audit of 2026-11-30 (synthesis of six research lanes) and the backlog the founder answered. Kept here as it was written; the founder's answers to section 11 came after it._

**Labels:** VERIFIED means I measured or read it myself, or a lane did and I re-checked it. INFERRED means it is a judgement.

## 1. The business in one page (VERIFIED unless marked)

- **What:** Kreators.Army is a Bengaluru studio, managed and owned by BrandingBum (a proprietorship of Shubham Aggarwal). It makes vox pop / street-interview short videos for D2C and consumer brands, for Reels and Shorts.
- **Done for you:** questions, interviewer, choosing participants, framing and sound, edit with captions, vertical delivery, and usage rights on full payment (\`apps/web/src/lib/content.ts:208-219\`).
- **Packages, one brand each, GST extra, 100% prepaid:**

  | Videos | Price | Per video |
  |---|---|---|
  | 5 | ₹50,000 | ₹10,000 |
  | 10 | ₹85,000 | ₹8,500 |
  | 20 | ₹1,50,000 | ₹7,500 |
  | Add-on block of 5 | ₹35,000 | ₹7,000 |

  It is not a retainer.
- **Funnel:** trial (scope, number of videos and any fee confirmed in writing; usually 7-14 days) → a 7-step paid batch (14-21 days) → repeat batches. INFERRED: lifetime value depends on repeat batches, and the site has no re-order motion.
- **Main conversion:** a brief sent through "Request a trial video" (/contact, a 5-step guided brief that saves drafts). Secondary: WhatsApp, phone and email, none of which are counted.
- **ICP (INFERRED from portfolio and copy):**
  - funded Bengaluru consumer startups (apps and marketplaces such as CircleStore with 66 of 107 videos, 8Club, FyndFlow);
  - D2C physical-product brands (Waxys, BreadBerry, Orgaheal, Clotrio);
  - brands running events and launches (Rode, Ansh Mehra);
  - agencies, at one package per brand.
- **Tension (INFERRED):** the copy says "D2C products", but the best-known proof is apps and events.
- **Voice:** playful, plain and honest by design. Four mascots, no hype, never "free", never promises views. This is a real differentiator against hype-led rivals. It needs verifiable proof beside it.
- **Market position (vendor-published prices, ex-GST, business lane):**
  - Kreators.Army is the lowest-priced vox pop specialist that publishes its terms: ₹10,000 down to ₹7,000 a video, rights included, trial first.
  - DigiStreet works out at about ₹10,600 a video. Thumbstoppers charges ₹13,000-18,000 a video.
  - Price is not the bottleneck. Discoverability and proof are.

## 2. Scorecard (1-10)

| Area | Score | Basis | Why |
|---|---|---|---|
| Positioning | 6 | partial | Clear category and audience in the hero and eyebrow, with public prices. But the brand runs under six names and three "parents"; the H1 is abstract; Why Kreators repeats 56% of its sentences from other pages and only contrasts with "scripted content" |
| UX/UI | 7 | verified | 1 H1 per page, 0 console errors on 65 pages, visible focus, reduced motion, dark mode, no horizontal scroll. Weak spots: on phones /contact shows no form field in the first screen; Home is 16.3 screens long on mobile |
| Visual | 8 | partial | I viewed 2 screenshots (home desktop and contact mobile first screens); the lanes took 198 more. Distinctive cast, a polished hero, a consistent button system. No dedicated visual lane |
| Content | 6 | verified | 22 prerendered posts of 5.5k-7.3k words each are a moat. Core pages are thin (Why vox pop 185 words; format pages 177-275). Proof is anonymous or unsourced |
| SEO | 3 | verified | 42 of 65 sitemap URLs are one identical 2,164 B shell. Only 3 page files ever set a canonical. Soft 404s, a www duplicate, no index presence. The blog setup itself is correct |
| AEO | 3 | verified | Blog: FAQPage, HowTo and llms.txt. The 25 FAQ answers, pricing and trial terms are invisible without JS. llms.txt lists 7 pages and no phone number |
| GEO | 2 | partial | One engine's AI answer names the old site as "Kreators.Agency" (business lane; I did not re-run it). No directory profiles. The entity is split |
| CRO | 6 | verified (lab) | One consistent CTA; calculator intent carries into the form; good form craft. The trial is never explained, proof is weak, the player takes about 7 s, and there is no funnel data |
| Tech performance | 6 | verified (lab, no field data) | Desktop LCP 0.29-0.96 s. Mobile Home LCP 2.93 s on Fast 4G and 11.6 s on Slow 4G. TBT up to 511 ms. Hashed assets are not cached |
| Analytics | 1 | verified | No measurement at all. Leads carry no source and nobody is told when one arrives. The only funnel data is the draft's \`step_reached\` |

## 3. What works: preserve these

1. **One primary action,** "Request a trial video": same words and colour everywhere, never "free". The phone sticky bar logic (\`components/Nav.tsx:613-638\`) and the player's CTA, which stays visible while a video loads.
2. **Public prices plus the calculator,** which carries intent into the form (\`/contact?videos=25&brands=1\` pre-selects "25 videos").
3. **The guided brief:**
   - 16 px inputs and correct keyboards;
   - specific error messages, with focus moved to the first one;
   - draft autosave once there is an email or phone;
   - a mailto fallback that carries the brief;
   - 429 handling, the honeypot and the rate limit (rename and tune them; do not remove them).
4. **The honest no-guarantee stance** (FAQ do-you-guarantee-views, \`RESULTS_NOTE\`). A UK competitor uses the same honesty as a trust signal.
5. **The blog prerender pipeline** (\`apps/web/scripts/blogPrerender.ts\`, \`apps/web/src/blog/prerender.tsx\`, \`blog/seo.ts\`) with BlogPosting, FAQPage, HowTo, sitemap, RSS and llms.txt. It is the template for KA-01.
6. **A clean runtime:** 0 third-party requests and a strict CSP (\`script-src 'self'\`, \`apps/web/public/_headers:3\`, pinned by \`apps/api/test/headers.test.ts\`). Any measurement must stay first-party.
7. **Accessibility foundations:** landmarks, skip link, no unnamed controls, a 2 px focus ring, reduced-motion support, and the CTA contrast note already in \`styles/tokens.css:163\`.
8. **Fact consistency:** prices, turnaround, phone and email match on every page, in llms.txt and in the blog.
9. **Copy-lint guardrails** (\`.work/tools/harness/copy-lint.cjs\`): banned "viral", "free trial", "/month", "unlimited revisions" and the competitor names.
10. **The cast, the street scene and the footer composition.** The founder has said they like the footer; treat footer layout changes as founder decisions.

## 4. Competitor insights (business lane; vendor claims)

- **India specialists:**
  - DigiStreet (NCR): ₹85k + GST per shoot day for 8 videos, "4.8 from 250+ reviews", named clients, a free audit.
  - Thumbstoppers (Mumbai and Bangalore): ₹13-18k a video, 20 days, on Clutch, Sortlist and Manifest, and named first in AI answers.
  - LISN (Bangalore and Kochi): an SEO build-out with about 25 industry playbooks, city pages and a UGC pricing guide.
  - None of them pairs a trial-first offer with published package prices and a one-brand rule.
- **The closest US competitor (never name it on the site):**
  - Its sub-formats mirror Founders / Events / Retail.
  - It wins with numeric named case studies, a "wall of love", a benchmark-report lead magnet, a single "Book your call" CTA and "15 days away" speed framing.
- **Substitutes:**
  - AI street-interview tools (Krust: $19-99 a month, about 6 minutes) argue for a "real strangers, never AI or paid actors" line.
  - Platform UGC at ₹1,500-9,000 a video argues for "usage rights included, no paid-usage surcharge". Indian UGC sellers charge 30-150% extra for paid usage.
- **Search gaps Kreators.Army can own:**
  - No Indian page answers "vox pop video cost India".
  - No Indian authority answers street-interview consent.
  - No vox pop specialist appears in "top UGC agencies India" lists.
  - The posts already answer all three. They need indexing (KA-01, KA-03) and the entity work (KA-25).
- **The winners in AI answers all have** directory profiles, named clients and reviews. Kreators.Army has none (KA-26, KA-48).

## 5. Re-verification log (synthesis lane)

**Re-checked live on 2026-11-30.** Output is in \`.work/growth/synthesis/raw/\`.

- **The shell:**
  - These 10 paths return the same 2,164 B HTML (md5 \`217d7a9f…\`), title "Vox Pop Street Interviews for D2C Brands | Kreators.Army", 0 canonical, 0 JSON-LD:
    - \`/\`, \`/pricing\`, \`/trial\`, \`/faq\`, \`/faq/how-much-does-it-cost\`, \`/how-we-work\`
    - \`/does-not-exist\`, \`/pricing/\`, \`/rss.xml\`, \`/favicon.ico\`
  - \`/blog\` (46.6 KB) and \`/blog/vox-pop-video-cost-india\` (94 KB) are unique, with a canonical and JSON-LD.
- **www:** \`https://www.kreators.army/pricing\` returns 200 with no redirect.
- **Static files:**
  - \`/assets/index-DzS2gQr8.js\` is served with \`cache-control: public, max-age=0, must-revalidate\`.
  - A missing \`/assets/nope-123.js\` returns **200 text/html**.
- **llms.txt and sitemap:**
  - \`/llms.txt\` is \`text/plain\` with no charset, 1,093 words.
  - It lists 7 pages (lines 21-27) and contains 0 copies of the phone number.
  - The sitemap has 65 \`<loc>\` entries.
- **The old Framer site (kreators.framer.media), 200:**
  - Title "Street Interview Video Agency for D2C Brands | Voxpop Content"; self-canonical; robots \`Allow: /\`.
  - "Free Trial Video" ×2, "/month" ×2, "unlimited revisions" ×1.
  - **0 links to kreators.army.**
  - 3 \`mailto:\` links to a gmail address that is not Kreators'. I withheld the address.

**Code confirmed:**

| Area | File:line |
|---|---|
| Hero proof with no results note | \`apps/web/src/site/home/Hero.tsx:31-63\`, rendered at \`:176\` |
| Rating | \`content.ts:34\` |
| BrandingBum in "Trusted by" | \`content.ts:120\` |
| IMPACT and TEAM stats | \`content.ts:135-145\` |
| Testimonials | \`content.ts:330-339\` |
| Trial FAQ | \`content.ts:391-396\` |
| Stale seed ids | \`content.ts:560,578,595,837\` |
| Nav | \`content.ts:864-878\` |
| Format page random fallback | \`apps/web/src/site/pages/FormatPage.tsx:28-35\`, \`content.ts:600-604\` |
| Library end card only when \`left === 0\` | \`apps/web/src/site/VideoLibrary.tsx:1058\` |
| \`<Reach/>\` sits before the form | \`apps/web/src/site/pages/Contact.tsx:128-143\` |
| Honeypot named and labelled "company", sent as JSON key \`company\` | \`apps/web/src/components/ContactForm.tsx:1014-1019\`, \`:595\`; checked at \`apps/api/src/routes/contact.ts:129,178\` |
| Form nav | \`ContactForm.tsx:1054-1070\` |
| Seo strips canonicals; only 3 pages pass one | \`apps/web/src/components/ui.tsx:32-36,49\`; canonicals in \`Contact.tsx:124\`, \`Blog.tsx:126\`, \`BlogPost.tsx:110\` |
| SPA fallback; Worker runs only for listed paths | \`apps/api/wrangler.jsonc:20-34\` |
| /admin is served with \`env.ASSETS.fetch(req)\` | \`apps/api/src/index.ts\` \`handle()\` |
| Service worker precaches all HTML | \`apps/web/vite.config.ts:89\` (\`globPatterns\` includes \`html\`) |
| \`og:image\` relative, \`lang="en"\` | \`apps/web/index.html:11\`, \`:2\` |
| Privacy says "streamed from our own server" | \`apps/web/src/site/pages/Privacy.tsx\` |
| 7 posts with 0 \`type: 'cta'\` blocks | psychology-of-vox-pop, street-interview-consent-india, street-interview-techniques, vox-pop-glossary, vox-pop-questions, vox-pop-video-cost-india, where-to-post-vox-pop-videos |
| The agreement's own trial and guarantee wording | \`.work/v2/source-doc.md:29,152\` |

**Corrected or refuted:**
1. **AN-11 ("301 www in the Worker's handle") is refuted as written.** The Worker only runs for \`run_worker_first\` paths (\`wrangler.jsonc:21-34\`). Pages and assets are served without it. Use a Cloudflare Redirect Rule (KA-22). Setting \`run_worker_first: true\` would bill one Worker call per request on the free plan.
2. **BM-04 "(a) safe: add LinkedIn and X to sameAs" is reclassified APPROVAL.** \`in/brandingbum\` is a person's profile and \`@brandingbum\` belongs to the parent, so neither is the same entity (tech-seo T4/T5 agree).
3. **A11Y-05 (contrast guard comment) already exists** at \`styles/tokens.css:163\`. Dropped.
4. **INV "mobile nav has no trial button" is dropped.** The phone sticky \`.mobile-cta\` bar covers it (CRO journey a).
5. **INV-25 "delivery guarantee terms" is downgraded.** The trial agreement itself says "Refund and delivery guarantee terms are set out in the pilot engagement agreement" (\`source-doc.md:152\`). It only needs founder confirmation that the pilot agreement contains them (P3).
6. **Inventory C17 (measured 25 s-2½ min length) and C3 (price in hero) are reclassified APPROVAL.** They set deliverable and price expectations.
7. **T13 (width and height on 116 images) is deferred to P3 / wave 2.** Measured CLS is 0 on Home and at most 0.034 elsewhere.
8. **P-11 (hero WebP) is deferred to wave 2.** \`HERO.poster\` and \`theme.js\` are pinned equal by copy-lint, and the change spans two packages' files.

## 6. Backlog index (73 items, de-duplicated)

Classes: **AUTO** = safe, reversible, no new claims. **CARE** = implement carefully and validate. **APPROVAL** = the founder must decide. Packages are WP1-WP5 (section 9). W2 = wave 2, after the packages land.

| ID | Title | P | Area | Class | Effort | Pkg | Lane sources |
|---|---|---|---|---|---|---|---|
| KA-01 | Prerender every non-blog route and FAQ answer to static HTML | P0 | SEO, AEO, GEO, social | CARE | L | WP1 | lead obs, BM-02, INV-01, T1, CRO-21 |
| KA-02 | Retire the old Framer site and kreators.xyz | P0 | Entity, compliance, GEO | APPROVAL | S | founder | BM-01 |
| KA-03 | Verify Google Search Console and Bing Webmaster Tools; submit sitemap | P0 | SEO, measurement | APPROVAL | S | founder | BM-03, AN-09 |
| KA-04 | Canonical on every page; make Seo safe to run in the prerender | P1 | SEO | CARE | S | WP1 | T2, AN-12, INV-02 |
| KA-05 | JSON-LD on non-blog pages | P1 | AEO, GEO | CARE | M | WP1 | T4, BM-07(b), INV-01, INV-28 |
| KA-06 | llms.txt completeness and UTF-8 charset | P1 | AEO, GEO | AUTO | S | WP1 (+WP5 header line) | BM-11, T6, INV-28 |
| KA-07 | Social cards: absolute og:image, og:url, twitter:card, per-route OG | P1 | Social, SEO | AUTO | S | WP1 | T5, CRO-21 |
| KA-08 | Search-intent page titles | P1 | SEO | CARE | S | WP1-WP4 by file | T12 |
| KA-09 | Hero results shown without "Past results, not a promise." | P1 | Claims rule | CARE | S | WP3 | CRO-07, INV-07 C5 |
| KA-10 | Unverified proof: rating, metric testimonials, 500K+ vs 250K+, owner in "Trusted by", unsourced stats | P1 | Claims, trust | APPROVAL | S | founder → WP3/W2 | BM-06, INV-06/07/08/14, CRO-08, T14, AN-17 |
| KA-11 | /numbers shows "No videos in the ranking yet" under a 100M+ claim | P1 | Proof, CRO | AUTO | S | WP3 | INV-03, INV-24 |
| KA-12 | Format pages show unrelated videos (stale seed ids) | P1 | Proof | CARE | S-M | WP3 | INV-05 |
| KA-13 | Stale \`HERO.firstId\` breaks the Trial and Why Kreators previews | P1 | Reliability | CARE | S | WP3 | P-13 |
| KA-14 | /contact on phones: first field at y=911 in an 844 px screen | P1 | CRO | CARE | S | WP2 | CRO-01 |
| KA-15 | Blog: 7 posts with no CTA block; weak links to money pages | P1 | CRO, SEO | AUTO | S | WP2 | CRO-05, T8 |
| KA-16 | Home mobile LCP 2.93 s (11.6 s on Slow 4G) | P1 | Performance | CARE | S | WP5 | P-01(1), P-02 |
| KA-17 | Honeypot named "company" can swallow autofilled real leads | P1 | Lead capture | CARE | S | WP2 | AN-06 |
| KA-18 | Trial size and fee never stated publicly | P1 | CRO, objection | APPROVAL | S | founder → W2 | INV-09, CRO-16, C12, C14, BM-09 |
| KA-19 | Nobody is told when a lead arrives | P1 | Lead pipeline | APPROVAL | S-M | founder → W2 | AN-01 |
| KA-20 | No measurement or lead attribution | P1 | Analytics | APPROVAL (code CARE) | M-L | founder → W2 | AN-02/03/04/10/16, CRO-15, P-20 |
| KA-21 | Privacy page inaccurate (MEGA, "link or file") | P1 | Legal accuracy | APPROVAL | S | founder → W2 | AN-08 |
| KA-22 | www.kreators.army duplicates the whole site | P1 | SEO | APPROVAL | S | founder | T2, P-16, AN-11 |
| KA-23 | Player takes ~7 s to first frame (MEGA) | P1 | CRO, performance | APPROVAL | L | founder → W2 | CRO-03 |
| KA-24 | Confirm Cloudflare does not block AI and answer bots | P1 | GEO | APPROVAL | S | founder | T16 |
| KA-25 | Entity split (names, parent, socials, sameAs, founder) | P1 | GEO, entity | APPROVAL | M | founder → W2 | BM-04, BM-14, CRO-17 |
| KA-26 | Named, permissioned case studies and Google reviews | P1 | Proof, GEO | APPROVAL | M | founder | BM-06, G1, CRO-08 |
| KA-27 | Soft 404s; missing static files return 200 HTML | P2 | SEO, reliability | CARE | M | WP1 (phase 2) | T3, P-15, INV-02 |
| KA-28 | Long-lived cache for hashed /assets and stable files | P2 | Performance | AUTO | S | WP5 | P-04, T10 |
| KA-29 | Form: Next wraps under Back/Skip on phones | P2 | CRO | AUTO | S | WP2 | CRO-02 |
| KA-30 | FAQ: permalinks, group links, links to money pages and guides | P2 | AEO, CRO | CARE | S | WP2 | T7, INV-10 |
| KA-31 | Core pages → guides, plus contextual /pricing and /trial links | P2 | SEO, CRO | CARE | S | WP3, WP4 | INV-10, T8, G12 |
| KA-32 | /pricing: packages before the calculator; trial line under the cards | P2 | CRO | CARE | S | WP4 | CRO-12, C10 |
| KA-33 | Library CTA card only appears after all 107 videos are shown | P2 | CRO | CARE | M | WP4 | CRO-06 |
| KA-34 | Overclaiming copy (library "posted"/"reach", testimonials meta) and no CTA on proof pages | P2 | Claims, CRO | AUTO | S | WP3 (proof), WP4 (library) | C20, C21, C25, C26, INV-24 |
| KA-35 | Six names for the paid engagement → "package" / "batch" | P2 | Messaging | CARE | S | WP3 | INV-16, C13, C15 |
| KA-36 | Why Kreators: add six verified reasons | P2 | Positioning | CARE | M | WP3 | INV-11, C18 body |
| KA-37 | Why vox pop: three explained reasons plus guide links | P2 | Content | CARE | S-M | WP3 | INV-12, C19 |
| KA-38 | Home heading and copy fixes | P2 | Messaging, structure | CARE | S | WP3 | C1 (keyword), C6-C9, INV-19 |
| KA-39 | Soften "so the next one is stronger" | P2 | Claims tone | AUTO | S | WP4 | INV-26, C28 |
| KA-40 | Thank-you screen: add a WhatsApp link | P2 | CRO | AUTO | S | WP2 | CRO-10(a) |
| KA-41 | /api/videos: preload on video pages; 60 s edge cache | P2 | Performance | CARE | S | WP5 | P-09 |
| KA-42 | Prerendered pages are replaced before first paint | P2 | Performance | CARE | S-M | WP1 | P-05, P-19 |
| KA-43 | Filming consent and release statement plus FAQ | P2 | Objection, legal | APPROVAL | S | founder → W2 | CRO-14, BM-09 |
| KA-44 | Pricing in the desktop top nav | P2 | CRO | APPROVAL | S | founder → W2 | CRO-04 |
| KA-45 | Reply-time commitment | P2 | CRO | APPROVAL | S | founder → W2 | CRO-10(c), INV-22, C29 |
| KA-46 | Pricing facts: exclusions, deliverable spec, usage rights, video length | P2 | Content | APPROVAL | S-M | founder → W2 | G4, G5, G6, C17, INV-23 |
| KA-47 | Where you shoot, cities, languages; schema areaServed | P2 | Content, local SEO | APPROVAL | S | founder → W2 | G3, BM-09 |
| KA-48 | Directories and Google Business Profile | P2 | GEO | APPROVAL | M | founder | BM-05 |
| KA-49 | Video SEO: YouTube Shorts channel plus VideoObject | P2 | SEO, GEO | APPROVAL | M | founder → W2 | BM-08, T15 |
| KA-50 | Library data hygiene in /admin (views, posted links, names, titles, categories) | P2 | Proof | APPROVAL | S | founder | INV-15, CRO-20, G2, G11 |
| KA-51 | Dead or blocked external sources in posts | P2 | Trust | APPROVAL | S | founder → W2 | P-14 |
| KA-52 | Pipeline stages, contacted_at, won_inr, test flag | P2 | Analytics | APPROVAL | S-M | founder → W2 | AN-05, AN-14 |
| KA-53 | Rate limit counts drafts, so real sends can hit 429 | P2 | Lead capture | APPROVAL | S | founder → W2 | AN-07 |
| KA-54 | Home H1, price anchor in hero lead, city in eyebrow | P2 | Positioning | APPROVAL | S | founder → W2 | C2, C3, C1 (city), T11 |
| KA-55 | About / founder section plus Person schema | P2 | Trust, GEO | APPROVAL | S-M | founder → W2 | BM-12, G7 |
| KA-56 | Branded 1200×630 OG image instead of a client's poster | P2 | Social | APPROVAL | S | founder → W2 | T5 |
| KA-57 | Footer ask: heading and buttons 692 px apart on desktop | P2 | CRO | APPROVAL | S | founder → W2 | CRO-09 |
| KA-58 | Positioning lines and secondary paths (never AI, rights included, WhatsApp-first, agencies) | P2 | Positioning, CRO | APPROVAL | S-M | founder → W2 | BM-10, G9 |
| KA-59 | Poster 640-edge variants plus srcset | P2 | Performance | CARE | M | W2 | P-03 |
| KA-60 | Service worker re-downloads 330 KB on first visit | P2 | Performance | CARE | S-M | W2 | P-06 |
| KA-61 | /rss.xml returns the HTML shell → 301 to /blog/rss.xml | P3 | SEO | CARE | S | WP1 | BM-13 |
| KA-62 | favicon.ico, \`lang="en-IN"\`, site-wide RSS link, stylesheet naming | P3 | Tech SEO | AUTO | S | WP1 | T10 nit, T11, T17 |
| KA-63 | Logo re-encode, poster 304, media Range streaming | P3 | Performance | AUTO/CARE | S | WP5 | P-10, P-17, P-18 |
| KA-64 | Small copy fixes (error line, footer ask, Events repeat) | P3 | Messaging | CARE | S | WP3, WP4 | CRO-13, C11, C27, INV-20, INV-21 |
| KA-65 | Accessibility polish | P3 | A11y | AUTO | S | WP2, WP3, WP5 | A11Y-01..04 |
| KA-66 | Sticky bar translucency; speech bubble over a face | P3 | Visual | CARE | S | WP3, WP2 | CRO-18, CRO-19 |
| KA-67 | "Skip the rest and review" on form step 1 | P3 | CRO | CARE (optional) | S | WP2 | CRO-11 |
| KA-68 | DOM text noise (odometer digits, repeated CTA labels) | P3 | AEO | CARE | M | W2 | T9 |
| KA-69 | Main-thread and byte trims | P3 | Performance | CARE | M-L | W2 | P-01(2), P-07, P-08, P-11, P-12, T13 |
| KA-70 | Lead hygiene: retention, duplicate drafts, admin "Add enquiry" | P3 | Analytics | APPROVAL/CARE | S-M | W2 | AN-04, AN-13, AN-15 |
| KA-71 | "Delivery guarantee" wording; shorter trial restrictions | P3 | Legal copy | APPROVAL | S | founder | INV-25, INV-17, C16 |
| KA-72 | Market price-context block (no firms named) | P3 | AEO, CRO | APPROVAL | S | founder | BM-07(c) |
| KA-73 | Very long mobile pages | P3 | UX | APPROVAL | M | founder | INV-27 |

## 7. P0 and P1 items in detail

### KA-01: Prerender every non-blog route and FAQ answer (P0, CARE, WP1)

**Evidence:**
- My curl shows identical md5 \`217d7a9f\` and 2,164 B for /, /pricing, /trial, /faq, /faq/how-much-does-it-cost, /how-we-work and unknown paths.
- 42 of 65 sitemap URLs: 17 static routes plus 25 FAQ answers.
- 13 body words (22 counting the title), no canonical, no H1, no JSON-LD.
- Rendered in Chrome the pages have 108-1,369 words (tech-seo \`rendered/render.json\`).

**Impact:**
- AI and answer crawlers that don't run JS (GPTBot, ClaudeBot, PerplexityBot, CCBot) and every WhatsApp or LinkedIn preview see one generic page.
- So prices, trial terms, turnaround and the 25 FAQ answers can't be quoted from the site.
- This is the single largest discoverability blocker.

**Change** (design proven in memory by tech-seo \`ssr-guarded.mjs\`: 19/19 routes rendered fully in Node with only the guards below):
1. **New \`apps/web/src/site/prerender.tsx\`, loaded by the existing Vite plugin.**
   - Render each route inside the real \`Layout\`, so Nav and Footer are included, using:
     - \`createStaticHandler(routes)\`, then \`handler.query(new Request(origin + path))\`;
     - \`createStaticRouter\`;
     - \`<StaticRouterProvider … hydrate={false}/>\`. \`hydrate={false}\` is required, or React Router emits an inline script the CSP blocks.
   - Import pages directly. Never import \`App.tsx\`: it calls \`createBrowserRouter\` at module scope.
   - Providers as in \`main.tsx\`:
     - \`LazyMotion strict\` with domMax;
     - \`MotionConfig reducedMotion="always"\`;
     - \`QueryClientProvider\` with queries \`{enabled:false, retry:false}\`, so video sections stay in their loading state and no MEGA URL is ever fetched.
   - Render with \`renderToStaticMarkup\`. Do not use the stream API: it emits inline scripts.
   - Set \`data-prerendered="<path>"\` on \`<main id="main">\`.
2. **Routes:**
   - /, /video-library, /how-we-work, /trial, /pricing, /why-kreators, /why-voxpop, /testimonials, /founders, /events, /retail, /numbers, /careers, /contact, /faq, /legal/privacy, /legal/terms
   - /contact-us, with canonical → /contact
   - /faq/<slug> ×25
   - plus \`admin.html\` (the pristine template plus noindex)
3. **Head:**
   - Move \`page()\` out of \`blog/prerender.tsx\` into a shared module.
   - \`Seo\` records its props into an exported \`SSR_HEAD\` holder when there is no \`window\`. Each page stays the single source of its title and description.
   - \`headTags()\` (\`blog/seo.ts\`) writes canonical, og, twitter and JSON-LD with \`data-pre\`.
4. **Chunk graph:**
   - Extend \`generateBundle\` in \`scripts/blogPrerender.ts\` to every \`site/pages/*\` chunk, so each page gets its CSS links and modulepreloads.
   - Add **no** preloads to \`index.html\`: \`scripts/perf-budget.mjs:44-46\` reads them as the first download.
   - Write \`index.html\` **last**, so the blog keeps the pristine template.
5. **SSR guards:**
   - \`lib/store.ts:9-13,60\` (module-scope \`document\` and \`matchMedia\`)
   - \`site/Layout.tsx:49\` (no document → null)
   - \`components/ui.tsx:49\` (\`new URL(canonical, window.location.origin)\` during render: use \`SITE_ORIGIN\`)
   - \`site/pages/WhyKreators.tsx:54\` (\`getServerSnapshot: () => false\`) and \`:92\` (\`typeof matchMedia === 'function' &&\`): **WP3 makes these two edits**, because WP3 owns that file.
6. **Build checks that fail the build:**
   - exactly one \`<h1>\`;
   - no \`page-skeleton\` (\`renderToStaticMarkup\` silently renders the Suspense fallback when a page throws);
   - no \`<script\` in the body;
   - Seo was captured;
   - at least 40 words of main text;
   - no \`mega.nz\`;
   - every JSON-LD block parses.
7. **Service worker:** in \`vite.config.ts\`, set \`globPatterns: ['**/*.{js,css,woff2,svg}', 'index.html']\` so about 45 new HTML files are not precached.
8. **Admin:** in \`apps/api/src/index.ts\` \`handle()\`, serve \`/admin\` and \`/admin/*\` with \`env.ASSETS.fetch(new Request(new URL('/admin', req.url), req))\`. That serves \`admin.html\`, not the prerendered home.
9. **Keep \`createRoot\`;** do not hydrate. Test the phone-markup flash at 390 px.

**Effort / risk:** L (1-2 days). Risk medium: a silent skeleton, an admin flash, CSP, a template overwrite. Every one has a build check or mitigation above.

**Reversible:** yes. Drop the plugin step and the site serves the shell again. No URL changes.

**Depends:**
- the WP3 WhyKreators guards;
- KA-10 should be answered before deploy. Otherwise "5/5 (440)" and the metric testimonials become raw HTML that AI engines quote. Google already renders them, so this does not block the build.

### KA-02: Retire kreators.framer.media and kreators.xyz (P0, APPROVAL, founder)

**Evidence (my curl):**
- Indexable and self-canonical, robots \`Allow: /\`.
- "Free Trial Video" ×2, "/month" ×2, "unlimited revisions".
- 0 links to kreators.army.
- 3 mailto links to a third party's gmail.
- Business lane: "viral" ×3, TikTok ×8, "Since 2014"; the kreators.xyz CTAs time out; one engine's AI answer names "Kreators.Agency (kreators.framer.media)", and another quotes a stale "₹35,000 for 5" price.

**Impact:** forbidden "free" and monthly claims under the brand, leads going to a third party or a dead domain, the wrong entity name in AI answers, and three prices in circulation.

**Change (founder, in Framer):**
1. Today: remove the third-party mailto links and the free / monthly / unlimited / viral wording.
2. Then either:
   - 301 the whole site to https://kreators.army (needs a paid Framer plan), or
   - replace it with a one-screen "We are now Kreators.Army" page with \`noindex\` and a link to kreators.army.
3. Retire or recover kreators.xyz.
4. After KA-03, request removal of the old URLs in Search Console.

**Effort / risk:** S, low. **Reversible:** yes.

### KA-03: Search Console and Bing Webmaster (P0, APPROVAL, founder)

**Evidence:**
- No verification file or meta (\`apps/web/public\`, \`index.html\`), and an empty TXT record (analytics lane \`dig\`).
- \`site:kreators.army\` returns 0 (business lane).
- The site has been live since 2026-11-10.

**Change:**
- A GSC Domain property verified by DNS TXT in Cloudflare; import it into Bing.
- Submit \`/sitemap.xml\`; enable Cloudflare Crawler Hints (IndexNow, free).
- After the KA-01 deploy, request indexing for /, /pricing, /trial, /faq, /blog/vox-pop-video-cost-india, /blog/street-interview-consent-india and /blog/vox-pop-vs-ugc.

**Also gives:** query, impression and indexing data, which no lane could get.

**Effort:** S. **Depends:** none (best before KA-02's removals).

### KA-04: Canonical on every page (P1, CARE, WP1)

**Evidence:**
- \`dropPrerenderedHead()\` always removes the canonical (\`ui.tsx:32-36\`).
- \`Seo\` writes one only when a \`canonical\` prop is passed (\`ui.tsx:49\`), which only Contact, Blog and BlogPost do.
- After rendering, 41 non-blog URLs have no canonical (perf crawl).
- www and parameter variants (?package=, ?videos=, future utm_*) are unconsolidated.

**Change:**
- \`Seo\` always emits \`SITE_ORIGIN + (canonical ?? lower-cased pathname without a trailing slash, no query)\`.
- Keep the noindex path for NotFound.
- The prerender writes the same canonical.

**Effort:** S. **Risk:** low. **Reversible:** yes.

### KA-05: JSON-LD for non-blog pages (P1, CARE, WP1)

**Evidence:**
- 0 JSON-LD blocks on all 43 non-blog URLs.
- The only Organization node is in \`blog/seo.ts:28-42\`: sameAs Instagram only, no telephone, no Service, Offer or FAQPage.

**Change:** reuse the blog's \`@id\`s so the graphs join.
- **Every page:**
  - Organization, plus \`telephone: +91-90191-71505\` and a sales ContactPoint (email and phone). Both are already public.
  - \`founder\` Person "Shubham Aggarwal". Already public and founder-approved as blog author, "Founder, Kreators.Army".
  - parentOrganization BrandingBum; WebSite with \`inLanguage: en-IN\`.
  - BreadcrumbList on every page except Home.
- **/ and /pricing:** Service "Vox pop street interview videos" with Offers generated from \`PACKAGES\` and \`ADD_ON\`:
  - 50000, 85000 and 150000 INR, and 35000 for the add-on block;
  - \`valueAddedTaxIncluded:false\`, with eligibleQuantity.
  - **No Offer for the trial** (\`price:0\` would read as "free").
- **/faq:** FAQPage with all 25 Q&As, from \`FAQS\`. This is the only FAQPage outside the blog.
- **/faq/:slug:** WebPage with \`mainEntity\` Question and acceptedAnswer.
- **Other types:** /contact ContactPage, /video-library CollectionPage, everything else WebPage.
- **Never:** AggregateRating, Review, JobPosting, or VideoObject carrying MEGA URLs.
- **Leave out for now:** sameAs beyond Instagram, and areaServed (both KA-25 / KA-47).

**Effort:** M. **Risk:** low. **Depends:** KA-01.

### KA-06: llms.txt completeness (P1, AUTO, WP1; header line in WP5)

**Evidence:**
- \`/llms.txt\` lists 7 pages (lines 21-27) and has 0 copies of the phone number.
- It has no FAQ, no format pages, no operator or founder line.
- It is served as \`text/plain\` with no charset (my curl -I). The builder is in \`apps/web/src/blog/seo.ts:296-339\`.

**Change:**
- Add:
  - the phone and WhatsApp line (\`SITE.phones\`);
  - /founders, /events, /retail, /why-kreators, /careers and the legal pages;
  - \`PACKAGE_INCLUDES\`;
  - turnaround;
  - \`SITE.operatorLine\`;
  - a "Who runs it" line (founder name as in Terms and the blog byline);
  - a \`## FAQ\` section generated from \`FAQS\` as \`- [q](https://kreators.army/faq/<slug>): a\`.
- Do **not** list /testimonials or /numbers, and do not restate "5/5 (440)", "500+ Creators" or the metric testimonials until KA-10 is settled.
- WP5 adds to \`public/_headers\`: \`/llms.txt\` → \`Content-Type: text/plain; charset=utf-8\`. Confirm with \`curl -I\` after deploy. If the header is not honoured, WP1 follows up in the Worker.

**Effort:** S. **Risk:** low.

### KA-07: Social cards (P1, AUTO, WP1)

**Evidence:**
- \`index.html:11\` \`og:image="/media/fyndflow.jpg"\` is relative.
- No og:url and no twitter:card. Every non-blog share previews as Home.
- The image is a 506×900 portrait of a client's poster.

**Change:**
- Make og:image absolute (\`https://kreators.army/media/fyndflow.jpg\`). The blog prerender regex already accepts absolute URLs (\`blog/prerender.tsx\` \`ogImage\`).
- Add og:image:width, og:image:height and og:image:alt, plus \`twitter:card\` \`summary\`. Use \`summary\` while the image is portrait; switch to \`summary_large_image\` with KA-56.
- Per-route og:title, og:description and og:url from the prerender.

**Effort:** S.

### KA-08: Search-intent titles (P1, CARE, split by file)

**Evidence:** titles are bare words: "Pricing", "The trial", "How we work", "Video library", "FAQ", "Blog".

**Change (\`Seo title=\`, no new claims; the formula appends " | Kreators.Army"):**

| Page | New title | Package |
|---|---|---|
| /pricing | "Vox pop video pricing: packages from ₹50,000" | WP4 |
| /how-we-work | "How we plan, shoot and edit vox pop videos" | WP4 |
| /video-library | "Vox pop video examples for D2C brands" | WP4 |
| /trial | "Vox pop trial video for your brand" | WP3 |
| /faq | "Vox pop FAQ: trial, pricing, rights" | WP2 |
| /blog | "Vox pop and street interview guides" | WP1 |

**Effort:** S. **Reversible:** yes.

### KA-09: Hero shows results without the results note (P1, CARE, WP3)

**Evidence:**
- \`Hero.tsx:31-63\`: "100M+ Views", "5/5 (440)" and "500+ Creators", with no \`RESULTS_NOTE\`.
- CLAIMS.md rule 2 and V2-SPEC D6 both require the note. Every other placement carries it.

**Change:**
- In \`Hero.tsx\`, after \`<Proof/>\` inside \`.hero-proof\`, add a small caption \`{RESULTS_NOTE.short}\` and style it in \`home.css\`.
- Check the hero copy-to-street clearance with \`flows/street-sizes.cjs\`.

**Effort:** S. **Risk:** low (layout).

### KA-10: Unverified proof (P1, APPROVAL; see F5)

**Evidence:**
- \`content.ts:34\` "5/5 (440)" and "500+ Creators" have no source and read against "10+ creative professionals".
- \`content.ts:330-339\`: six job-title-only quotes with metric headlines (100x, 500K+, 150%, 200K+, 80x, 1M+). "500K+ Followers" is above the site's own 250K+ total.
- \`content.ts:120\` lists BrandingBum, the owner with 0 library videos, under "Trusted by".
- \`content.ts:135-145\`: "99% client satisfaction" and "280% engagement" have no base or period.
- None of these are in CLAIMS.md's allowed list except the six numbers, and those only with \`RESULTS_NOTE\`.

**Impact:** credibility, ASCI substantiation risk (CLAIMS.md §5.8), and these become crawlable as fact once KA-01 ships.

**Change:** see F5 for the recommended answer. Implement in W2 in \`content.ts\`, \`Hero.tsx\`, \`Testimonials.tsx\` and \`home/Testimonials.tsx\`.

### KA-11: Empty ranking on /numbers (P1, AUTO, WP3)

**Evidence:**
- 0 of 107 live videos have views (inventory and analytics lanes).
- \`Numbers.tsx:118-125\` renders "No videos in the ranking yet" under "ranked by the views each one earned" (\`:199\`, Seo \`:185\`).
- The founder's own rule is to hide missing fields.

**Change:**
- When \`ranked.length === 0\`, render no "Video by video" section.
- Make the lead and the Seo description say "The reach behind our past work." Add "…and our top videos, ranked by views" only when 3 or more videos have views.
- Add a \`PrimaryCta\` after the tiles (INV-24). Use Tailwind utilities for spacing: WP3 must not need new CSS.

**Effort:** S.

### KA-12: Format pages show unrelated videos (P1, CARE, WP3)

**Evidence:**
- \`content.ts:560,578,595\` list \`seed-*\` ids that are not live.
- So \`FormatPage.tsx:28-35\` falls back to a random pool: /events shows CircleStore furniture clips next to "like our work with Rode" (\`.work/growth/inventory/shots/events.desktop.png\`).

**Change:**
- In \`FormatPageContent\`, replace \`videoIds\` with \`videoMatch: {brand: string; titles?: string[]}[]\`. Match with \`fold()\` from \`lib/videoFind.ts\`, as \`resolveThread\` does in \`lib/thread.ts:56\`, and update \`formatVideos\` (\`content.ts:600-604\`).
- **Events:** Rode / "Rode Mic" "rode launch"; Ansh Mehra "ansh design"; 8Club "8club event"; Offlyn "kreator events".
- **Retail:** Waxys "smell it"; BreadBerry "blindfold bun"; Orgaheal "plant vs whey"; Clotrio.
- **Founders:** keep the random draw until the founder names the videos (F24).
- Keep the random fallback when nothing matches.
- This follows the house rule: never hard-wire content to video ids.

**Effort:** S-M. **Risk:** low.

### KA-13: Stale \`HERO.firstId\` (P1, CARE, WP3)

**Evidence:**
- \`content.ts:837\` \`firstId:'seed-fyndflow'\` is not among the 107 UUIDs.
- So \`Trial.tsx:257\` and \`WhyKreators.tsx:89\` never find their preview.
- \`Kit.tsx:524\` passes it to \`deckOrder\`.

**Change:**
- Add \`heroVideo(videos)\` to \`lib/videoFind.ts\`: brand FyndFlow, preferring a row with a preview.
- Use it at \`Trial.tsx:257\`, \`WhyKreators.tsx:89\` and \`Kit.tsx:524\`.
- Keep \`HERO.poster\`.

**Effort:** S. **Unblocks:** P-01 option 2 (W2).

### KA-14: /contact first screen on phones (P1, CARE, WP2)

**Evidence:**
- At 390×844, \`#c-name\` top is at 911 px; "Next" is at 1,694 px.
- \`Contact.tsx:139\` puts \`<Reach/>\` (173 px) inside \`.contact-head\` before the form.
- My view of \`inventory/shots/contact.mobile.fold.png\` shows no input in the first screen.

**Impact:** every CTA on the site lands here.

**Change:**
- Move \`<Reach/>\` into its own \`.contact-reach\` block after \`.contact-form\`.
- In \`styles/pages-c.css\`:
  - one column: \`grid-template-areas: 'head' 'form' 'reach' 'next'\`;
  - from 1069 px: \`'head form' 'reach form' 'next form'\`, with \`grid-template-rows: auto auto 1fr\`.
- Keep the 88 px gap.
- Target: first field at about y=710 (INFERRED).

**Effort:** S. **Risk:** low.

### KA-15: Blog → money-page paths (P1, AUTO, WP2)

**Evidence:**
- 7 of 22 posts have no \`type:'cta'\` block (my grep).
- The cost post's first contact link is at 85% depth and its short answer lists prices without a link (CRO journey d).
- Prerendered posts link to /pricing from only 7 of 22 posts.

**Change:**
- Insert the approved line already used at \`what-is-vox-pop-content.ts:708\` at about 60-70% depth in each of the 7 posts. For the cost post, put it before the H2 that follows the packages section (about line 182):
  \`{ type: 'cta', text: 'See the format on your own brand first. Scope, the number of trial videos and any fee are confirmed in writing.' }\`
- Link "Kreators.Army packages" in the cost post's short answer to /pricing.
- In \`blog/render/PostView.tsx\`, near the closing \`PrimaryAction\` (about line 270), add one line: "Packages start at ₹50,000 for 5 videos, GST extra.", followed by the links "See pricing" (/pricing) and "How the trial works" (/trial).
- Link /pricing and /why-voxpop from \`vox-pop-vs-ugc\`.

**Effort:** S. No new claims.

### KA-16: Home mobile LCP (P1, CARE, WP5)

**Evidence:**
- Mobile LCP is 2.93 s (Fast 4G, 4x CPU) and 11.6 s median on Slow 4G.
- The preloaded cover (34,226 px²) is replaced by a random, slightly larger front card at 2.7-3.1 s.
- About 10 posters (about 1 MB) start at once at Low priority (\`frames.tsx:524,1076,1103-1124,1164\`; \`Work.tsx:26\` eager below the fold; \`Footer.tsx:137\` eager).

**Change:**
1. Give the cover exactly the front card's box (\`data-pos=0\` in the phone wall, \`SLOTS[0]\` in the desktop fan).
2. \`fetchPriority="high"\` on the front card's image only, \`"low"\` on the rest.
3. In \`Work.tsx\`, \`eager\` only at wide widths.
4. Footer posters \`loading="lazy"\`.

**Expected (perf lane):** mobile LCP about 1.45 s; Slow 4G about 4.5 s.

**Effort:** S. **Risk:** low (2-5% card size change; screenshot the hero).

### KA-17: Honeypot can swallow real leads (P1, CARE, WP2)

**Evidence:**
- The off-screen trap is \`name="company"\` with label "Company" (\`ContactForm.tsx:1016-1018\`). The visible brand field is \`autoComplete="organization"\`.
- A filled trap returns 201 and stores nothing (\`contact.ts:129,178\`).
- INFERRED: Chrome address autofill ignores \`autocomplete="off"\` and can fill off-screen fields. The rate is unmeasured, and a lost lead looks like a success to the visitor.

**Change:**
- Rename the input's \`name\` to \`kx_hp\` and the label to "Leave this empty"; keep \`autoComplete="off"\`.
- **Keep the JSON key \`company\`** (\`ContactForm.tsx:595\` and the draft body), so the API and \`contact.test.ts\` are unchanged.
- Optionally, with KA-20, count trap hits server-side.

**Effort:** S. **Risk:** low.

### KA-18: Trial terms never stated (P1, APPROVAL; F6)

**Evidence:**
- The FAQ "Is the trial free?" (\`content.ts:392-396\`), \`Trial.tsx:76\` and the agreement (\`source-doc.md:29\`) all say only "confirmed in writing".
- This is the first objection to the only CTA, and it is the first FAQ on Home.

**Change:** see F6.

### KA-19: No lead notification (P1, APPROVAL; F10)

**Evidence:**
- No email, webhook or push code in \`apps/api/src\`; \`Env\` has no binding (\`env.ts:1-20\`). Deferred by design (V2-SPEC.md:112).
- The founder sees leads only in /admin.

**Change:**
- New \`apps/api/src/notify.ts\` using the Cloudflare Email Routing \`send_email\` binding, sent to the verified kreatorsarmy@gmail.com.
- Call it with \`waitUntil\` after the D1 write, catching errors.
- A 09:00 IST cron digest of partial leads that left a phone or email.

**Effort:** S-M.

### KA-20: No measurement or attribution (P1, APPROVAL; F11-F12; code W2)

**Evidence:**
- 0 scripts, 0 event tables, and no source column on \`leads\` (21 columns).
- The CSP is \`'self'\`.
- content.md:770 forbade analytics in v2.

**Change:** the analytics lane plan, which is first-party only:
- \`packages/shared/src/measure.ts\`, \`apps/web/src/lib/measure.ts\`, \`apps/api/src/routes/events.ts\` (MEASURE flag off by default), and an attribution UPDATE in try/catch.
- Migration \`.work/growth/analytics/proposed/0010_measurement.sql\`. The founder runs \`pnpm db:migrate\` **before** deploying the admin read code.
- \`data-cta\` ids on \`PrimaryCta\` (\`ui.tsx:338-361\`) at its 15 call sites.
- An admin Insights screen.

**Why W2:** it touches files owned by WP1 (\`ui.tsx\`), WP2 (\`ContactForm.tsx\`) and WP3, so it runs after the packages.

**Effort:** M-L. **Depends:** KA-21 (privacy text).

### KA-21: Privacy page inaccurate (P1, APPROVAL; F13)

**Evidence:**
- \`Privacy.tsx\` says "Videos on this site are streamed from our own server". The player actually reads MEGA in the browser (\`lib/megaPlay.ts\`, \`lib/mega.ts\`), and MEGA is not named among the third parties.
- It says "a brand guide link or file", but uploads are off (\`content.ts:832\`, \`BRAND_GUIDE_UPLOAD = false\`).

**Change:** the analytics lane's text (their §3.8, MEGA and "link" fixes); bump UPDATED.

**Effort:** S.

### KA-22: www duplicate (P1, APPROVAL; F3)

**Evidence:**
- \`https://www.kreators.army/pricing\` returns 200 with no redirect (my curl).
- Both hosts are custom domains (\`wrangler.jsonc:10-13\`).
- The Worker cannot redirect page paths (see the refutation in section 5).

**Change:**
- A Cloudflare dashboard Redirect Rule: host \`www.kreators.army\` → \`https://kreators.army\${path}\`, 301, keep the query string.
- KA-04's canonicals mitigate this until then.

**Effort:** S.

### KA-23: Player takes about 7 s to first frame (P1, APPROVAL; F20)

**Evidence:**
- 7,350 ms on desktop and 6,895 ms on a phone; a third open was still loading at 5 s (CRO lane, 3 opens).
- MEGA free downloads run at 0.25-1.3 MB/s (\`lib/mega.ts:375\`).
- The library is the main proof asset.

**Change:**
- Fast-start renditions (or full reels) in a public Cloudflare R2 bucket behind a custom subdomain, so no Worker CPU is used.
- INFERRED: 107 reels at 11-29 MB is about 2 GB, inside R2's free 10 GB with no egress fees.
- Update the CSP \`media-src\` and the privacy text.
- Keep the poster, spinner and CTA, which already work while loading.

**Effort:** L. **Risk:** medium (infrastructure, client rights).

### KA-24: AI-bot access at the edge (P1, APPROVAL; F4)

**Evidence:**
- robots.txt allows all bots, and spoofed user agents get 200.
- INFERRED: Cloudflare's "Block AI bots" / AI Crawl Control acts on *verified* bots and cannot be tested from outside.

**Change:** the founder opens Cloudflare → Security → Bots / AI Crawl Control and confirms that search and answer bots are allowed.

**Effort:** S. If they are blocked, all the GEO work is moot.

### KA-25: Entity split (P1, APPROVAL; F15)

**Evidence:**
- Names in circulation: Kreators.Army, Kreators Army, Kreators.Agency (old site and AI answers), "Voxpop Content", Instagram handle \`kreatorsdotagency\`.
- Two parent lines: "Part of Kreators.App" (\`Footer.tsx:38,347-350\`) and "Managed and owned by BrandingBum".
- LinkedIn and X go to personal / BrandingBum profiles.
- No company LinkedIn page and no YouTube channel.
- The founder's YouTube and Substack bios describe coaching, not vox pop.

**Change:** founder decisions in F15. After them, WP-follow-up updates \`Footer.tsx\`, \`content.ts:97-101\`, \`blog/seo.ts\` sameAs and author \`url\`/sameAs, and the llms.txt "Who runs it" line.

**Effort:** M (accounts), S (code).

### KA-26: Citable proof (P1, APPROVAL; F21)

**Evidence:**
- No named case study, review or directory profile.
- The rivals that AI answers cite have all three.
- The library has 13 brands (CircleStore 66, Hackdaily 12).

**Change:**
- 3-5 permissioned mini case studies: brand, goal, mechanisms, number of videos, time frame, 3-4 embedded videos, and a public view count with its date.
- Google Business Profile reviews.
- No AggregateRating markup unless the reviews are real third-party ones.

**Effort:** M.

## 8. P2 and P3 items (compact)

| ID | Evidence | Change | Effort | Risk | Class | Pkg |
|---|---|---|---|---|---|---|
| KA-27 | Unknown paths, \`/pricing/\` and missing \`/assets/*.js\` all return 200 HTML (my curl). Cause: \`not_found_handling: "single-page-application"\` (\`wrangler.jsonc:20\`) | Phase 2 of KA-01: \`"404-page"\` plus a prerendered noindex \`404.html\` that still boots the app. Test with local wrangler (harness \`worker.cjs\` on a 21xxx port; never \`pnpm --filter @kreators/api dev\`, which binds 8797) | M | M | CARE | WP1 |
| KA-28 | \`/assets/*\` has \`max-age=0, must-revalidate\`; repeat view makes 33 revalidations on / | \`public/_headers\`: \`/assets/*\` → \`public, max-age=31536000, immutable\`; \`/fonts/*\` → \`max-age=2592000\`; \`/cast/*\`, \`/logos/*\`, \`/icon-*\`, \`/logo.png\`, \`/apple-touch-icon.png\` → \`max-age=604800\`; plus the KA-06 llms.txt charset line. Keep the \`/*\` block unchanged (\`apps/api/test/headers.test.ts\`) | S | Low | AUTO | WP5 |
| KA-29 | Step 2 at 390 px: Next 120×48 sits at y=1277 on its own row | Inside the existing \`@media (max-width:734px)\` block in \`pages-c.css\` (about line 1095): \`.bf-nav:not(.bf-nav-send) .bf-next{order:-1;flex-basis:100%;margin-left:0}\` | S | V. low | AUTO | WP2 |
| KA-30 | /faq main content links only to /contact; answers have no money link; no FAQ permalinks (\`FaqItem.tsx\`) | Permalink to \`/faq/<slug>\` inside each FaqItem. \`FAQ_GROUP_LINK\` map **in FaqPage.tsx**: trial→/trial, pricing→/pricing, production→/how-we-work, rights→/pricing, format→/why-voxpop. In FaqAnswer.tsx, one money link and one matching guide (cost→vox-pop-video-cost-india, where-can-i-use→where-to-post-vox-pop-videos, scripted→what-is-vox-pop-content) | S | Low | CARE | WP2 |
| KA-31 | 0 links from core page content to the 22 guides (inventory) | Use the existing \`TextArrow\` / \`Link\`; no new shared component. /why-voxpop → what-is-vox-pop-content, psychology-of-vox-pop, vox-pop-vs-ugc; /trial → what-goes-in-a-vox-pop-brief; /why-kreators → vox-pop-vs-ugc plus /pricing (WP3). /pricing → vox-pop-video-cost-india; /how-we-work → how-a-vox-pop-shoot-works, eleven-ways-to-vary-a-vox-pop-batch, how-to-edit-vox-pop-videos; /events and /founders → vox-pop-for-b2b-brands; /retail → street-interview-marketing-playbooks; plus "See pricing" / "How the trial works" on the format pages (WP4) | S | Low | CARE | WP3, WP4 |
| KA-32 | /pricing: packages start at 1,680 px on a phone, below a 1,200 px calculator (\`Pricing.tsx:308-327\`); every package button says "Request a trial video" with no reason given | Put \`pr-packages\` first and the calculator second, retitled "Need a different number? Work out a batch". Add "Every package starts with a trial on your own brand." under \`PackageCards\` (\`components/Packages.tsx:112\`; shows on Home and /pricing) | S | Low | CARE | WP4 |
| KA-33 | \`LibraryEnd\` renders only when \`left===0\` (\`VideoLibrary.tsx:1058\`) | Also render the card (or a slimmer \`DeckCard\` + \`PrimaryFace\`) beside "View more · N left" when \`left>0\`; check last-row fill at 390, 768 and 1440 | M | Low | CARE | WP4 |
| KA-34 | \`LibraryShell.tsx:24\` and \`VideoLibrary.tsx:981\` promise posted links and a reach filter (0/107 have them); \`Testimonials.tsx:38\` "in their own words", H1 "happy"; /testimonials and /numbers have no in-page CTA | Library lead "Real street interviews for real brands. Play any video right here."; library meta drops "reach" and "open it where it was posted" (WP4). Testimonials meta "Feedback from founders and marketing teams who made vox pop street interviews with Kreators.Army.", H1 "What clients told us", plus a \`PrimaryCta\` after the wall (WP3). Restore the library copy once KA-50 adds links | S | Low | AUTO | WP3, WP4 |
| KA-35 | Six terms for the paid work ("paid pilot" ×3, "pilot engagement", "paid project", "paid engagement") | \`Trial.tsx:53\` → "A short test run on your own brand, usually ready in 7 to 14 days, so you can judge the format before you buy a package."; \`content.ts:401\` and \`Trial.tsx:77\` → "…commits you, or us, to a package."; \`Trial.tsx:305\` lead "This is how a package runs." Keep "pilot agreement" as the document's name | S | Low | CARE | WP3 |
| KA-36 | Why Kreators repeats 56% of its sentences from other pages and contrasts only with "scripted content" | Add a "Why brands pick Kreators.Army" block with the six verified reasons (inventory §2.5: published prices; trial first, 7-14 days; one team end to end; one planned batch, 14-21 days; eleven mechanisms with no repeated question; rights on full payment, ads included), each mapped to content.ts. Keep the H1 (F17) | M | Low | CARE | WP3 |
| KA-37 | \`content.ts:153\` FEATURES: six unexplained labels, used only in \`WhyVoxpop.tsx:120\` | Replace with three explained reasons (inventory §2.5 C19) plus guide links. The optional sourced Mosseri line (CLAIMS E22) only with its link | S-M | Low | CARE | WP3 |
| KA-38 | \`WhyUs.tsx:113\` "Not another editing agency" (contrast never made); \`:115\` unverified "campaigns across consumer brands"; \`:13-14\` a 22-word H2; \`Interaction.tsx:29\` H2 duplicates the /how-we-work H1; eyebrow lacks "vox pop" | \`:113\` → "One team, from the question to the final cut"; \`:115\` → "See {n} of our videos in the library." (live count); \`:13-14\` sentence → \`<p>\`, H2 "Why vox pop with Kreators.Army"; Interaction H2 → "Every video starts with a question"; eyebrow (\`Hero.tsx:161\`) → "Vox pop street interviews for D2C brands" (no city: F17) | S | Low | CARE | WP3 |
| KA-39 | \`HowWeWork.tsx:413\` "so the next one is stronger" implies improvement | "Every batch shows us what works, and we bring it to the next one." | S | V. low | AUTO | WP4 |
| KA-40 | Thank-you offers only \`tel:\` (\`ContactForm.tsx:1116-1120\`) | Add a \`whatsappHref()\` link beside the number | S | V. low | AUTO | WP2 |
| KA-41 | \`/api/videos\` starts at 1.2-1.3 s on mobile; no edge cache; TTFB 100-260 ms | \`public/theme.js\`: on /, /video-library and /blog*, add \`<link rel=preload href=/api/videos as=fetch crossorigin>\` (must match the app's fetch, so there is exactly one request). \`apps/api/src/routes/videos.ts\`: \`caches.default\`, 60 s | S | Low-med | CARE | WP5 |
| KA-42 | Post LCP 1,464 ms vs 712 ms static; index 2,296 vs 672 ms; \`/blog\` CLS 0.028-0.033 (\`main.tsx:44\`, \`Layout.tsx:49-58\`, \`blogTileMedia.tsx:61\`) | When \`#root > main[data-prerendered]\` exists, call \`render\` after the first paint (rAF then setTimeout). Give the bento media a fixed box. Applies to every page KA-01 prerenders | S-M | Low-med | CARE | WP1 |
| KA-43 | No consent or release copy outside one blog post | F8 | S | — | APPROVAL | W2 |
| KA-44 | Pricing hidden in the Work menu (\`content.ts:864-878\`; founder round 17) | F14 | S | Low | APPROVAL | W2 |
| KA-45 | No reply time anywhere | F9 | S | — | APPROVAL | W2 |
| KA-46 | Nothing on exclusions, deliverable spec, rights scope or length (library median 57.9 s, range 22.9-152.7 s) | F18 | S-M | — | APPROVAL | W2 |
| KA-47 | "Bengaluru, India" appears only in footer, Contact and Terms; rivals answer "which cities?" | F16 | S | — | APPROVAL | W2 |
| KA-48 | No Clutch, Sortlist, DesignRush, GoodFirms, GBP or Justdial profiles | F21 | M | — | APPROVAL | founder |
| KA-49 | The library plays from MEGA; no VideoObject; no brand YouTube | F22 | M | — | APPROVAL | W2 |
| KA-50 | 0/107 views and posted links; "Rode Mic" vs "Rode"; titles like "Guess the Price V04"; empty categories | F23 (founder, in /admin) | S | — | APPROVAL | founder |
| KA-51 | iprmentlaw.com 404 (consent post); healthcare-economist.com suspended (questions post); nic.in PIB PDF timed out (cited on 21 posts); pwc.in 403 (8 posts) | F25 | S | — | APPROVAL | W2 |
| KA-52 | Status is only new/contacted/archived; \`status_at\` is overwritten (\`leads.ts:226\`) | F12 | S-M | — | APPROVAL | W2 |
| KA-53 | 5 rows/hour per IP hash, drafts included (\`contact.ts:9,88,204\`) | F26 | S | Med | APPROVAL | W2 |
| KA-54 | H1 "Turning real reactions into brand content" names neither format nor channel | F17 | S | — | APPROVAL | W2 |
| KA-55 | No About page; founder appears only in Terms and the blog byline | F19 | S-M | — | APPROVAL | W2 |
| KA-56 | One portrait client poster is used for every share | F27 | S | — | APPROVAL | W2 |
| KA-57 | Footer ask: title ends at 9,092 px, buttons start at 9,784 px | F28 | S | Low | APPROVAL | W2 |
| KA-58 | No "real people, never AI or paid actors" line, no "rights included", one heavy path only | F29 | S-M | — | APPROVAL | W2 |
| KA-59 | All posters 720×1280 (10.4 MB total); 640-edge saves 59% | Store a 640-edge variant at publish (\`admin/posterEncode.ts\`), serve it in \`apps/api/src/posters.ts\`, \`srcset\`/\`sizes\` in frames, ring, Footer and VideoLibrary; the founder backfills in /admin | M | Med | CARE | W2 |
| KA-60 | First visit: 79 service-worker requests / 486 KB, 330 KB of them duplicates | Drop icon-512, maskable and apple-touch from \`includeAssets\`; hash fonts via CSS import; skip \`prefetchRoutes\` when an SW exists; register the SW on idle | S-M | Med | CARE | W2 |
| KA-61 | \`/rss.xml\` returns the shell (my curl) | \`apps/web/public/_redirects\`: \`/rss.xml /blog/rss.xml 301\`; verify with local wrangler; fall back to a 404 if unsupported | S | Low | CARE | WP1 |
| KA-62 | \`/favicon.ico\` returns the shell; \`lang="en"\` vs blog en-IN; RSS link on blog pages only; main stylesheet named \`blog-*.css\` (\`vite.config.ts:108\` heuristic) | Real \`public/favicon.ico\`; \`lang="en-IN"\`; RSS alternate in \`index.html\`; name the main sheet by original file name | S | V. low | AUTO | WP1 |
| KA-63 | Logos 256×256 shown at 22-36 px; a matching \`If-None-Match\` still returns 200 (\`posters.ts:58-59\`); \`media.ts:16\` reads the whole file per Range (1.84 s) | Re-encode logos at 96×96 (same names); return 304 in \`posters.ts\`; stream-slice in \`media.ts\`. Deleting the 9 unused mp4s needs F30 | S | Low | AUTO/CARE | WP5 |
| KA-64 | \`content.ts:792\` "one field needs a look" shows with 3 errors; \`content.ts:92\` "Start your vox pop journey"; Events step text repeats \`content.ts:570\` (\`Events.tsx:88,104,119\`) | "Hmm, something needs a look." / "Start with a trial on your own brand" (WP3). \`Events.tsx:104\` → "We talk to people where they already are: at the stall, in the queue, after the talk." (WP4) | S | V. low | CARE | WP3, WP4 |
| KA-65 | A11Y-01 the trial/question switch is 40 px on phones (\`pages-c.css\`); A11Y-02 \`.tile-brand\` 11 px (\`styles/frames.css:129\`); A11Y-03 4 decorative cast buttons in the tab order (\`WhyUs.tsx\`); A11Y-04 \`.to-top\` 40×40 (\`components.css:2177\`) | 44 px minimum height (WP2); 12 px (WP5); \`tabIndex={-1}\` plus aria-hidden or a role change (WP3); 44×44 (WP2) | S | V. low | AUTO | WP2, WP3, WP5 |
| KA-66 | \`.etl-mini\` is translucent while stuck (\`home.css:1361-1380\`); Sochu's bubble covers Bolu's face on desktop /contact | Opaque background while stuck (WP3); move the bubble only if the fix lives in \`Contact.tsx\`/\`pages-c.css\`, else defer (WP2) | S | Low | CARE | WP3, WP2 |
| KA-67 | Minimum path is 3 fields plus 6 presses | Quiet "Skip the rest and review" on step 1 (\`goTo(REVIEW)\` after \`checkStep1()\`, \`ContactForm.tsx:522\`). The founder may veto (thinner briefs) | S | Low | CARE (opt.) | WP2 |
| KA-68 | Odometer puts "0 1 2…9" into page text 16× on /; CTA labels repeat 2-4× in the DOM (\`ui.tsx:464-553\`, \`tabs.tsx:597-603\`) | Draw the decorative copies with CSS \`attr()\` | M | Med (button visuals) | CARE | W2 |
| KA-69 | Style recalculation 1,049 ms; 363 kB render-blocking CSS; footer is 957 elements on every page; motion is 25% of the entry chunk | P-01 option 2 (deal the cover reel first; needs KA-13), P-07 CSS per route, P-08 \`content-visibility\` on \`.ft\`, P-11 hero WebP, P-12 lazy motion, T13 image dimensions | M-L | Med | CARE | W2 |
| KA-70 | Partial leads are never pruned; duplicate drafts across tabs; WhatsApp and phone leads never reach the inbox | F12 | S-M | Med | APPROVAL/CARE | W2 |
| KA-71 | "Refund and delivery guarantee terms…" (\`content.ts:449\`, \`Pricing.tsx:283\`, \`Terms.tsx:62\`; mirrors \`source-doc.md:152\`); 161 of 697 /trial words are restrictions | F31 | S | Low | APPROVAL | founder |
| KA-72 | No Indian price answer ranks; the cost post shows only Kreators.Army prices | F32 | S | — | APPROVAL | founder |
| KA-73 | Home is 16.3 phone screens; How we work 15.7 | F33 | M | Med | APPROVAL | founder |

## 9. Work packages: AUTO and CARE items, built in parallel

No two packages edit the same file. These rules apply to all packages:
- **Ports:** serve only on the lead-assigned 21xxx ports. Suggested: WP1 21610-21617, WP2 21620-21624, WP3 21630-21634, WP4 21640-21644, WP5 21650-21654, integration gate 21660-21664. The lead confirms they are free; a harness worker's inspector uses port+1.
- **Builds:** build into \`.work/growth/build/<wp>/dist\`, never \`apps/web/dist\`.
- **Never** run \`pnpm dev\`, \`vite preview\` or \`pnpm --filter @kreators/api dev\` (ports 5183, 4183, 8797).
- **No git, no deploys.** Intercept \`/api/*\` in any browser test.
- **Checks:** builders run quick checks only (typecheck, their own flow, a few screenshots). One integration gate runs at the end (section 10), as the founder asked.

**Common commands:**
- Typecheck: \`pnpm --filter @kreators/web exec tsc -p tsconfig.json --noEmit\`, and \`pnpm --filter @kreators/api typecheck\` when API files change.
- Build: \`pnpm --filter @kreators/web exec vite build --outDir /Users/gururajj/Documents/kreators/kreators-army/.work/growth/build/<wp>/dist --emptyOutDir\`.
- Copy-lint: \`node .work/tools/harness/copy-lint.cjs\` on that dist.

### WP1: Crawlable pages (prerender, head, schema, llms.txt, 404)

**Goal:** every sitemap URL ships its own static HTML (title, description, canonical, OG/Twitter, H1, body text, JSON-LD), with no visual change for visitors.

**Items:**
- KA-01, KA-04, KA-05, KA-06 (seo.ts part), KA-07
- KA-08 (/blog title)
- KA-27 (phase 2, after phase 1 passes)
- KA-42, KA-61, KA-62

**Files owned:**

| Area | Files |
|---|---|
| Build scripts | \`apps/web/scripts/blogPrerender.ts\` |
| Blog | \`apps/web/src/blog/prerender.tsx\`, \`apps/web/src/blog/seo.ts\` |
| New | \`apps/web/src/site/prerender.tsx\`, plus one new shared page/head module (e.g. \`apps/web/src/lib/prerenderPage.ts\`) |
| Components | \`apps/web/src/components/ui.tsx\`: **only** \`Seo\`, \`useHeadTag\`, \`dropPrerenderedHead\` and an exported \`SSR_HEAD\` |
| App shell | \`apps/web/src/lib/store.ts\`, \`apps/web/src/site/Layout.tsx\`, \`apps/web/src/main.tsx\` |
| Pages | \`apps/web/src/site/pages/Blog.tsx\`, \`BlogPost.tsx\`, \`blogTileMedia.tsx\`, \`apps/web/src/screens/NotFound.tsx\` |
| Config | \`apps/web/vite.config.ts\`, \`apps/web/index.html\` |
| Public (new) | \`apps/web/public/favicon.ico\`, \`apps/web/public/_redirects\` |
| API | \`apps/api/src/index.ts\` (admin rewrite), \`apps/api/wrangler.jsonc\` (phase 2 only), a new API test file for the admin rewrite |

**Not owned:**
- WP3 makes the \`WhyKreators.tsx:54,92\` SSR guards.
- WP5 adds the llms.txt charset line in \`_headers\`.
- WP1 reads \`content.ts\` (\`PACKAGES\`, \`FAQS\`, \`SITE\`) but does not edit it.

**Acceptance:**
1. Typecheck. \`pnpm --filter @kreators/api test\` passes, including \`headers.test.ts\`. The build passes with the new build checks (one H1, no skeleton, no body \`<script\`, Seo captured, ≥40 words, no \`mega.nz\`, JSON-LD parses).
2. \`node scripts/perf-budget.mjs\` on the dist: index.html has no new modulepreloads, and the first download stays within budget.
3. Static checks on the dist (a node script reading every HTML file), and the same with curl after deploy, on all 65 sitemap URLs:
   - 65 unique titles and 65 unique descriptions;
   - a self canonical \`https://kreators.army/<path>\` with no trailing slash and no query;
   - og:url, absolute og:image, twitter:card;
   - at least one ld+json that parses;
   - exactly one \`<h1>\`, matching the rendered H1.
   - /contact-us has canonical → /contact.
   - /faq has FAQPage with 25 Questions.
   - /pricing has Offers 50000, 85000, 150000 and 35000 INR, \`valueAddedTaxIncluded:false\`, and **no** Offer with price 0.
   - \`grep -L\` shows no AggregateRating or Review anywhere.
   - The sitemap still has 65 URLs.
4. \`sw.js\` precache lists \`index.html\` and no other \`.html\`.
5. llms.txt:
   - contains \`+91 90191 71505\`, 25 \`/faq/\` lines, /founders, /events and /retail;
   - contains none of "5/5", "440", "500+ Creators", "100x".
6. Run harness \`smoke.cjs\` (all routes × 2 widths × 2 themes) on the dist served on WP1's port: 0 console errors, no CSP violations.
7. Screenshots at 390 and 1280, light and dark, of /, /pricing, /faq, /faq/how-much-does-it-cost, /why-kreators, /blog and one post. They should match the live site, apart from the static paint before JS.
8. Throttled (4x CPU, Fast 4G) check at 390 in Chrome and WebKit: no desktop-markup flash longer than one frame.
9. Re-run \`.work/growth/tech-seo/rawcrawl.cjs\` and \`.work/growth/inventory/scripts/raw-fetch.cjs\` against the local serve, and diff them with today's data.
10. Phase 2, with a local wrangler via harness \`worker.cjs\` on WP1's port:
    - \`/does-not-exist\` → 404 + noindex;
    - \`/pricing\` → 200; \`/pricing/\` → 307 to /pricing;
    - \`/admin\` and \`/admin/videos\` → 200, \`X-Robots-Tag\` noindex, **no home markup**;
    - \`/assets/missing.js\` → 404;
    - \`/rss.xml\` → 301 to /blog/rss.xml.

### WP2: Lead path (contact form, FAQ, blog CTAs)

**Goal:** every path into the form is short and visible, no lead is silently lost, and FAQ answers and posts lead to the money pages.

**Items:**
- KA-14, KA-15, KA-17, KA-29, KA-30, KA-40
- KA-08 (/faq title)
- KA-65 (A11Y-01, A11Y-04)
- KA-66 (bubble, only if local to its files)
- KA-67 (optional)

**Files owned:**
- \`apps/web/src/site/pages/Contact.tsx\`
- \`apps/web/src/components/ContactForm.tsx\`
- \`apps/web/src/components/brief/*\` (only if needed)
- \`apps/web/src/styles/pages-c.css\`
- \`apps/web/src/styles/components.css\`
- \`apps/web/src/components/FaqItem.tsx\`
- \`apps/web/src/site/pages/FaqPage.tsx\`, \`apps/web/src/site/pages/FaqAnswer.tsx\`
- \`apps/web/src/blog/posts/*.ts\` (post bodies, not \`*.meta.ts\`)
- \`apps/web/src/blog/render/PostView.tsx\`
- \`apps/web/src/components/Nav.tsx\` (back-to-top only)

**Acceptance:**
1. Typecheck. The build passes (the blog check validates every post). \`pnpm --filter @kreators/api test\` passes unchanged (\`contact.test.ts\`). Copy-lint passes.
2. Harness \`flows/contact.cjs\` on WP2's port in \`--contact ok\`, \`fail\` and \`limit\` modes. The real API is never called.
3. Playwright, iPhone 13 profile at 390×844:
   - \`#c-name\` getBoundingClientRect().top < 844 (target about 710);
   - steps 2-5: Next fully visible, not overlapping Back/Skip, either on one row or full width first;
   - the mode switch is at least 44 px tall; back-to-top is 44×44.
   - Desktop 1440 screenshots of /contact steps 1, 2 and review are unchanged apart from the Reach block's position.
4. The honeypot input \`name\` is not "company" and the label is "Leave this empty". The intercepted \`/api/contact\` body still carries the \`company\` key.
5. The thank-you screen has a \`wa.me\` link.
6. Every FAQ item on /faq links \`/faq/<slug>\`. There are 5 group links. Each answer page has one money link and one guide link.
7. \`grep -c "type: 'cta'"\` is at least 1 in all 22 posts. The cost post's short answer links /pricing. PostView's closing line links /pricing and /trial. Screenshot the cost post at 390 and 1280.

### WP3: Proof, claims hygiene and core copy (owns \`content.ts\`)

**Goal:** no result is shown without its note, no proof block is empty or mismatched, and the core pages say why to choose Kreators.Army using verified facts only.

**Items:**
- KA-09, KA-11, KA-12, KA-13
- KA-34 (testimonials and numbers parts), KA-35, KA-36, KA-37, KA-38
- KA-08 (/trial title)
- KA-31 (/why-voxpop, /trial, /why-kreators links)
- KA-64 (error line, footer ask)
- KA-65 (A11Y-03)
- KA-66 (sticky bar)
- plus the two SSR guards in \`WhyKreators.tsx:54,92\` that WP1 needs. **Do these first.**

**Files owned:**
- \`apps/web/src/lib/content.ts\`, \`apps/web/src/lib/videoFind.ts\`
- \`apps/web/src/site/Kit.tsx\`
- \`apps/web/src/site/home/Hero.tsx\`, \`WhyUs.tsx\`, \`Interaction.tsx\`
- \`apps/web/src/styles/home.css\`
- \`apps/web/src/site/pages/Testimonials.tsx\`, \`Numbers.tsx\`, \`WhyKreators.tsx\`, \`WhyVoxpop.tsx\`, \`Trial.tsx\`, \`FormatPage.tsx\`
- \`apps/web/src/styles/pages-a.css\`

**Constraints:** WP3 does **not** edit \`pages-d.css\` (Trial styles; owned by WP4). Use Tailwind utilities if spacing is needed on /trial.

**Acceptance:**
1. Typecheck, build, copy-lint.
2. Harness \`smoke.cjs\`, \`flows/street-sizes.cjs\` (hero clearance at all 8 sizes with the new note), \`flows/scene.cjs\` and \`flows/theme.cjs\`.
3. Rendered checks:
   - \`.hero\` text contains "Past results, not a promise.".
   - /numbers with a 0-views fixture has no "No videos in the ranking yet" and no "ranked" in the lead or meta. With a fixture where 3 or more videos have views, the ranking shows.
   - /events, /retail and /founders with a fixture holding the matching brands and titles show those videos; with none they fall back to a random draw. Make a fixture variant under \`.work/growth/build/wp3/\` if needed.
   - /trial's phone and /why-kreators' photo preview resolve a FyndFlow row in both the seed fixture and a UUID fixture.
   - \`/why-kreators\` renders under WP1's SSR loader (WP1 reruns it).
4. Claims diff review: every new sentence maps to a \`content.ts\` fact or a CLAIMS.md VERIFIED entry. List the mapping in the hand-off. No new numbers. "free" appears only in "Is the trial free?".
5. Screenshots at 390 and 1440, light and dark: /, /why-kreators, /why-voxpop, /testimonials, /numbers, /trial, /events.

### WP4: Pricing, process, formats and library

**Goal:** the money page leads with the packages, the process and format pages link to proof and guides, and the library stops overpromising and shows its CTA.

**Items:**
- KA-32, KA-33
- KA-34 (library part)
- KA-39
- KA-08 (/pricing, /how-we-work, /video-library titles)
- KA-31 (/pricing, /how-we-work, /events, /founders, /retail links)
- KA-64 (Events repeat)

**Files owned:**
- \`apps/web/src/site/pages/Pricing.tsx\`, \`HowWeWork.tsx\`, \`Events.tsx\`, \`Founders.tsx\`, \`Retail.tsx\`
- \`apps/web/src/components/Packages.tsx\`
- \`apps/web/src/site/LibraryShell.tsx\`, \`apps/web/src/site/VideoLibrary.tsx\`
- \`apps/web/src/styles/library.css\`, \`apps/web/src/styles/pages-b.css\`, \`apps/web/src/styles/pages-d.css\`

**Acceptance:**
1. Typecheck, build, copy-lint.
2. Harness \`flows/library.cjs\` and \`flows/player.cjs\` (fixture only; no MEGA).
3. Calculator: entering 25 still links \`/contact?videos=25&brands=1\`.
4. On /pricing at 390, the "Three packages" heading sits above the calculator. The trial line shows under the package cards on Home and /pricing.
5. Library: the CTA card is visible with \`left>0\` at 390, 768 and 1440, and the grid has no hole. "open it where it was posted" and "reach" are gone from the lead and meta.
6. Screenshots at 390 and 1440, light and dark: /pricing, /how-we-work, /events, /founders, /retail, /video-library.

### WP5: Speed and caching

**Goal:** mobile Home LCP about 1.5 s on Fast 4G, cached hashed assets, a faster deck, smaller static images.

**Items:**
- KA-16, KA-28
- KA-06 (charset line)
- KA-41, KA-63
- KA-65 (A11Y-02)

**Files owned:**
- \`apps/web/public/_headers\`, \`apps/web/public/theme.js\`
- \`apps/web/src/components/frames.tsx\`, \`apps/web/src/styles/frames.css\`
- \`apps/web/src/site/home/Work.tsx\`
- \`apps/web/src/components/Footer.tsx\` (the \`<img loading>\` attribute only)
- \`apps/web/public/logos/*.jpg\`
- \`apps/api/src/routes/videos.ts\`, \`apps/api/src/posters.ts\`, \`apps/api/src/media.ts\`, plus their test files

**Acceptance:**
1. Typecheck (web and api). \`pnpm --filter @kreators/api test\` passes, with new tests for the poster 304 on a matching \`If-None-Match\`, a media Range read without \`arrayBuffer\` of the whole file, and the videos edge-cache path. \`headers.test.ts\` still passes. \`perf-budget.mjs\` passes.
2. Serve the dist with the full fixture on WP5's port and run \`.work/growth/perf/measure.cjs\` pointed at it (\`--only /\`, Fast 4G, 4x CPU):
   - the LCP element is the front card and LCP is at most about 1.6 s, against 2.93 s live;
   - exactly one poster has high priority;
   - CLS stays 0;
   - exactly **one** \`/api/videos\` request on / with no "preload not used" warning.
3. Harness \`flows/ring.cjs\`, \`hover.cjs\` and \`previews.cjs\` pass. Hero screenshots at 390 and 1440 show the same composition (card size change at most 5%).
4. After deploy (gate checklist), \`curl -I\`:
   - \`/assets/<hash>.js\` → \`public, max-age=31536000, immutable\`;
   - \`/llms.txt\` → \`charset=utf-8\`;
   - the logo files are smaller.

## 10. Integration gate (one agent, once, at the end)

1. Typecheck, then \`pnpm -r test\` (shared, api, web), then one build into \`.work/growth/build/gate/dist\`.
2. Copy-lint, then \`perf-budget.mjs\`.
3. Harness \`smoke.cjs\` and the flows: contact, library, player, theme, scene, street-sizes.
4. The WP1 static-HTML checks on all 65 URLs.
5. Fix what fails.
6. Write the deploy checklist:
   - founder approval;
   - no migration needed for WP1-WP5;
   - after deploy:
     - curl checks;
     - GSC sitemap submit (KA-03);
     - Rich Results Test and LinkedIn Post Inspector on /, /pricing and /faq;
     - re-run \`rawcrawl.cjs\` and \`measure.cjs\` against live.

## 11. Founder questions (APPROVAL items), each with a recommended answer

| # | Question | Recommended answer | Unlocks |
|---|---|---|---|
| F1 | May we retire the old Framer site? | **Yes, today.** Remove the third-party gmail mailto links and the "Free Trial Video", "/month", "unlimited revisions" and "viral" wording now. Then 301 the site to kreators.army, or replace it with a one-screen notice plus noindex. Retire or recover kreators.xyz | KA-02 |
| F2 | Verify Search Console and Bing by DNS TXT? | **Yes.** Domain property, import into Bing, submit the sitemap, turn on Crawler Hints. About 15 minutes in Cloudflare | KA-03 |
| F3 | Redirect www to apex? | **Yes.** One dashboard Redirect Rule, 301, keeping path and query | KA-22 |
| F4 | Are AI and answer bots allowed at the edge? | **Allow** the search and answer bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Bingbot, Googlebot). Training bots are your call; allowing them helps GEO. Check Security → Bots / AI Crawl Control | KA-24 |
| F5 | What should happen to the unverified proof? | **Now:** remove "★ 5/5 (440) · 500+ Creators" unless you can name the source (if so, label it, e.g. "5/5 from 440 reviews on X"); otherwise show "107 videos in the library" (live count). Remove the metric headlines from the 6 testimonials and fix 500K+ against 250K+. Move BrandingBum out of "Trusted by" (it is the owner and has 0 library videos). Add Hackdaily (12 videos, D5) if it was a paying client. Keep 100M+ views and 250K+ followers only with a period ("to Nov 2026, across videos we made"); drop 280% engagement and 99% satisfaction unless you have a method. **Later:** named, permissioned quotes (F21) | KA-10 |
| F6 | What can the site say about the trial? | Give the usual trial size and the fee policy. Suggested FAQ answer: "It depends on the scope. Before anything starts, we confirm in writing how many trial videos you get and whether there's a fee, so you know the cost up front. [Most trials are N video(s).] Nothing in the trial commits you to a package." Never "free" | KA-18 |
| F7 | Shorter /trial restrictions? | **Yes:** "Trial videos are for review only. They can't be posted or used in ads unless you buy a package.", linked to Terms §4 | KA-71 |
| F8 | What is your actual consent practice (written release or on-camera consent, minors, takedown requests)? | State it, then publish one FAQ ("Do the people on camera agree to be filmed?") and a short /how-we-work section linking the consent guide | KA-43 |
| F9 | Can you commit to a reply time? | **Yes, if true:** "We usually reply within one working day." Shown on /contact and the thank-you screen | KA-45 |
| F10 | Lead alerts? | **Yes:** Cloudflare Email Routing (free) plus the \`send_email\` binding to kreatorsarmy@gmail.com, an alert on each sent brief and a 09:00 IST digest of partial leads. Pair it with a domain address such as hello@kreators.army (CRO-17) | KA-19 |
| F11 | Measurement: reverse content.md:770? | **Yes, first-party only:** attribution saved with each lead (visit-only, not 90-day), anonymous daily counts behind a flag, GPC honoured, no Cloudflare Web Analytics, no third-party scripts. You apply migration 0010 remotely before that deploy | KA-20 |
| F12 | Pipeline stages and data hygiene? | Stages new / contacted / qualified / trial / won / lost / spam / test, with \`contacted_at\` set once and \`won_inr\`. Delete untouched partial leads after 180 days. Group duplicate drafts by email. Add an admin "Add enquiry" for WhatsApp and phone leads | KA-52, KA-70 |
| F13 | Approve the privacy text? | **Yes now:** the MEGA disclosure and "link" (not "link or file"). Add the measurement and alert paragraphs (analytics lane §3.8) only with F10 and F11 | KA-21 |
| F14 | Put Pricing in the desktop top nav (reverses your round-17 call)? | **Yes:** \`{label:'Pricing', to:'/pricing'}\` after "How we work"; keep it in the Work menu and footer. There is about 225 px free at 1440 | KA-44 |
| F15 | One entity? | Use "Kreators.Army" everywhere. Make "Managed and owned by BrandingBum" the only parent line, and show Kreators.App as a sister brand or remove it. Rename Instagram from @kreatorsdotagency if a Kreators.Army handle is free. Create a LinkedIn company page and a YouTube Shorts channel, then add those (not personal profiles) to sameAs. Add a Kreators.Army line to the BrandingBum, YouTube and Substack bios. Say "formerly Kreators.Agency" once, on the About section | KA-25 |
| F16 | Where do you shoot, and in which languages? | State Bengaluru plus any travel policy and languages. Then add a "Where do you shoot?" FAQ, a "How many videos from one shoot day?" FAQ and schema \`areaServed\` | KA-47 |
| F17 | Home H1, price anchor in the hero, city in the eyebrow, Why Kreators H1? | **Keep the H1** for now. Add to the hero lead: "Packages start at ₹50,000 for 5 videos, and you see a trial on your own brand first." Add "· Bengaluru" to the eyebrow only if you mainly shoot there. Why Kreators H1 → "Why brands pick Kreators.Army" (optional) | KA-54, KA-36 |
| F18 | Pricing facts? | Supply: what is excluded (travel, participant thank-you gifts, permits, props, product samples, raw footage); the deliverable spec (resolution, captions, music licensing, number of revision rounds); usage-rights scope (duration, paid ads and whitelisting). Video length: approve "Most of our videos run between about 25 seconds and 2½ minutes, and just over half are under a minute." (library data) | KA-46 |
| F19 | About section? | **Yes:** short, verified facts only, plus Person schema. Use the blog's approved author bio as the base | KA-55 |
| F20 | Move video playback off MEGA? | **Yes, as a pilot:** fast-start renditions of the top 20 reels in a public R2 bucket (free tier; no Worker CPU), CSP \`media-src\` updated, privacy text updated. Confirm client permission to host the files | KA-23 |
| F21 | Case studies, reviews, directories? | **Yes:** 3-5 permissioned mini cases (start with CircleStore, Hackdaily, Rode, 8Club). A Google Business Profile in Electronics City, asking happy clients for reviews. Free profiles on Clutch, Sortlist, DesignRush, GoodFirms and Justdial, with facts identical to the site. Pitch the "top UGC agencies India" lists as the vox pop specialist | KA-26, KA-48 |
| F22 | Post videos where search can see them? | **Yes, with client consent:** a Kreators.Army YouTube Shorts channel, then VideoObject markup with YouTube embed URLs and posters (never MEGA URLs) | KA-49 |
| F23 | One hour of library data in /admin? | **Yes:** views and posted links for the top 10-20 videos (this brings back the /numbers ranking and the "open it where it was posted" copy); rename "Rode Mic" to "Rode" and "Jinal Modi" to the brand; tidy titles like "Guess the Price V04"; set categories | KA-50 |
| F24 | Which library videos feature founders? (open since 2026-11-12) | Name 2-4, so /founders stops drawing at random | KA-12 |
| F25 | Fix the dead sources in the posts? | **Yes:** replace iprmentlaw (404) and healthcare-economist (suspended) with working sources. Open the nic.in PIB PDF (cited on 21 posts) and pwc.in (8 posts) in a browser; if they are dead, use an archived copy or drop the sentence unless CLAIMS.md still backs it | KA-51 |
| F26 | Rate limit? | Stop counting drafts and keep 5 *sends* per hour per IP hash, so offices and NAT don't hit 429 | KA-53 |
| F27 | Branded share image? | **Yes:** a 1200×630 Kreators.Army card, replacing the FyndFlow client poster | KA-56 |
| F28 | Footer ask layout (you like the footer)? | Move the buttons directly under the heading and keep the ring below. There are 692 px between them today, so they never share a screen | KA-57 |
| F29 | Positioning lines and paths? | Add "Real strangers, never AI or paid actors" (if always true) and "Usage rights included on full payment, including ads" to Home and Why Kreators. Add a quiet WhatsApp secondary link on Pricing and Trial; the primary CTA is unchanged. An /agencies page and category pages later | KA-58 |
| F30 | Delete the 9 bundled mp4s (about 78 MB) that no live row uses? | **Yes**, after a final admin check | KA-63 |
| F31 | Does the pilot agreement contain refund and delivery guarantee terms? | If yes, keep the line. If not, change it to "Refund and delivery terms are in the pilot agreement." | KA-71 |
| F32 | A market price-context block? | **Not now.** Ship the Offer schema and the cost-post links first; competitor ranges would need sources | KA-72 |
| F33 | Shorten long mobile pages? | Collapse the platform strip and the team-stats block on phones, after measurement (KA-20) shows how far visitors scroll | KA-73 |

## 12. Dependencies and order

**Order:**
1. **Founder, today (about 1 hour):** F1, F2, F3, F4, F5.
2. **Build:** WP1-WP5 in parallel, then the integration gate, then the founder deploys.
3. **After deploy:** submit the sitemap and request indexing (KA-03). Then build W2: approved copy, measurement and alerts, KA-59, KA-60, KA-68, KA-69.

**Dependency map:**
- **KA-01:**
  - needs the WP3 \`WhyKreators.tsx\` SSR guards;
  - should follow the F5 decision before deploy, or unverified figures become crawlable raw HTML;
  - enables KA-05, KA-07, KA-27 (phase 2) and KA-42, and gives KA-03 something worth indexing.
- **KA-04** is required by KA-01: Seo must stop stripping the prerendered canonical.
- **KA-13** enables P-01 option 2 (W2, KA-69).
- **KA-20:**
  - needs F11, KA-21 (privacy text) and migration 0010 applied remotely **before** the admin read code;
  - its \`data-cta\` attributes touch \`ui.tsx\` (WP1) and the CTA call sites in WP3, WP4 and WP5 files, so it runs in W2.
- **KA-19** needs Email Routing (F10) and shares its cron with KA-70.
- **KA-23** needs a CSP change, which must be kept in step across \`_headers\`, \`apps/api/src/headers.ts\` and \`headers.test.ts\`, plus the privacy text.
- **KA-50** (library data) enables:
  - the /numbers ranking (reverses KA-11's hiding automatically);
  - the library "posted" copy (reverts part of KA-34);
  - KA-49 VideoObject.
- **KA-18 and KA-43-KA-47** feed W2 edits to \`content.ts\` (FAQ) and /trial and /pricing copy.
- **KA-25** follow-up code (sameAs, footer parent line, llms "Who runs it") lands after F15.
`,
};

export default report;
