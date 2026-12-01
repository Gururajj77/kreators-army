// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from REPORT-wave2.txt.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: 'growth-wave-2-changes-2026-11-30',
  title: 'Growth wave 2: founder answers and copy upgrade, 2026-11-30',
  date: '2026-11-30',
  summary: 'What this round changed after your answers of 30 November, including your two follow-up messages: every answer, the copy upgrade, all changes page by page, the new pages, the admin changes, sources, checks, deploy steps, what is still yours to do, and open questions.',
  markdown: `# Growth wave 2: founder answers and copy upgrade, 2026-11-30

Written for you, the founder, on 30 November 2026. This report lists what this round changed on the site, the admin and the blog, and why. It also covers your two follow-up messages of the same day (section 10), and lists what is still yours to do.

**Nothing is deployed yet.** The changes sit uncommitted on top of commit 858a356 ("beta V1.6"). Section 8 has the deploy steps. Two database migrations must run **before** the deploy.

## 1. Summary

- **Your answers are built in.** All 26, except 23 (you said skip) and 1 (a Cloudflare dashboard setting only you can change). Answer 26 (delete 9 unused videos) waits on one read-only check you run first. Your two follow-up messages are built in too (section 10).
- **The trial is free unless we agree otherwise in writing before it starts.** Every direct answer on the trial's cost now says so: the FAQ, Terms section 3, llms.txt, the glossary, the cost guide, /trial and /contact. "Free trial" stays in buttons and leads. Most trials are 1 to 3 videos. There are no refunds.
- **The pilot, then a retainer.** The pilot is "a month to check we're a good fit. It isn't a retainer contract." If we carry on after it, it's always a retainer: "3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra." This sentence sits next to every pilot line: the FAQ, Terms section 6, /pricing, /trial, the steps on Home and /why-kreators, About, llms.txt and 5 blog posts.
- **Hero proof row:** "100M+ Views", "500+ Short videos made" and "100+ Hours of footage shot", then "Trusted by brands" with the note "Past results, not a promise." The old "500+ Creators" and "5/5 (440)" (with its star) are gone from the whole site.
- **"Trusted by" shows outside clients only:** CircleStore, Hackdaily, Waxys, Rode, Ansh Mehra and 8Club. FyndFlow and BrandingBum are your own brands, so they are no longer shown as clients anywhere.
- **Privacy page corrected.** It no longer says videos stream "from our own server". It now says most videos are stored with MEGA, so MEGA receives a visitor's IP address when a video plays. It links MEGA's privacy policy.
- **Faster replies:** wherever the site says "We usually reply within 48 to 72 hours.", it now adds "For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505."
- **Email alerts (added later in this round):** they are now built. Each sent enquiry is relayed to a private OpnForm form, which emails it to you. Drafts are never sent. They stay off until you set them up: see the "Email alerts setup (OpnForm)" report in /admin. The privacy page says so in one sentence.
- **Socials:** Instagram now links instagram.com/kreators.army. LinkedIn links BrandingBum's company page, and a new YouTube icon links youtube.com/@brandingbum. "kreatorsdotagency" is gone from the site.
- **New facts where buyers look for them:**
  - reply time: 48 to 72 hours;
  - what no package includes;
  - where we shoot, and in which languages;
  - consent;
  - "Real strangers, never AI or paid actors";
  - "Usage rights included on full payment, including ads".

  Each fact lives in one place in the code. So the pages, the FAQ, llms.txt and the search markup all say the same thing.
- **7 new pages:** About us, a case-studies index, and one page each for CircleStore, Hackdaily, Waxys, BreadBerry and Clotrio. There are also 16 new FAQ answer pages, so the sitemap grows from 65 to 88 addresses.
- **Copy upgrade across the site.** We studied the competitor site from your brief for its structure, topics, objection handling and general claims about vox pop. Then we rewrote our copy in our own words:
  - no sentences of theirs;
  - none of their client results or numbers;
  - their name appears nowhere on the site.

  Four research findings, each with a named and linked source, now back the general claims.
- **Pricing:** prices are unchanged. New: a "Not included" list, a "What the market charges" block with unnamed but sourced ranges, the retainer line and the faster-reply line.
- **Phones:** Home is 25% shorter (16.9 to 12.6 phone screens) and How we work is 41% shorter (17.6 to 10.4). Nothing was removed, and desktop is unchanged.
- **Admin:**
  - enquiries have stages (New through Won or Lost, plus Spam and Test) and a deal value;
  - "Add enquiry" for WhatsApp and phone leads;
  - a daily clean-up of old half-finished briefs;
  - the form's limit now counts only sent briefs;
  - this Reports page is new.
- **Blog:** 7 dead or moved sources are replaced across the 22 posts, and the trial, pilot, retainer, refund and not-included wording is updated.
- **Link previews:** a new 1200 x 630 Kreators.Army share card replaces the client video poster.
- **Checks:** every check passed at the final gate. A claims reviewer then found 6 must-fix items, and all 6 are fixed (section 7). The follow-up changes went through their own review, gate and fix round, and every check passes (section 10.4).

### What's still yours to do

**Before deploy**

- [ ] Say yes to the commit (beta V1.7).
- [ ] Record a database restore point, run \`pnpm db:migrate\` (0010, then 0011), then \`pnpm deploy\` (section 8).
- [ ] Get each case-study brand's OK: CircleStore, Hackdaily, Waxys, BreadBerry and Clotrio.
- [ ] Read /about once. It calls you "he" ("Read his guides"). Say if you'd like that changed.
- [ ] Decide the two lines: keep, change or remove. You asked "what are these lines?". We wrote them from what we saw; you never gave them to us.
  - "Apps and services can work too, when the question is about the problem you solve." It is in the FAQ "Will this format work for my brand?".
  - "If your shoot needs any of these, we agree it with you before the shoot." It sits under the Not-included list on /pricing and in the FAQ "What isn't included in a package?".
- [ ] Confirm or remove the stats still unanswered:
  - "250K+ Followers" and "280% Engagement" (Home's Work section, /why-kreators and /numbers);
  - the team stats "10+ Creative professionals", "100+ Projects completed" and "99% Client satisfaction" (/numbers, Home, /why-kreators and /careers);
  - the testimonial metric headlines.
- [ ] Open https://www.linkedin.com/company/brandingbum once and check it's the right page. A bot can't open it. Your own profile, linkedin.com/in/brandingbum, stays on About's founder card.
- [ ] Say what sets delivery dates for retainer batches. The site still says "Delivery guarantee terms are in the pilot agreement", which only covers the pilot.
- [ ] Optional: say if the retainer price should be fixed when you sign. Terms section 5 says the price in your signed agreement applies. Section 6 says retainer months are billed at the pricing-page prices. The two fit together, so nothing has to change.

**Accounts and settings** (you said "rest i will do")

- [ ] Instagram: make the handle kreators.army live. The site now links instagram.com/kreators.army, because the old @kreatorsdotagency isn't live. A bot can't check Instagram, so open the link once after the rename.
- [ ] Cloudflare dashboard: allow AI and search bots (answer 1), and add a redirect from www.kreators.army to kreators.army.
- [ ] Verify the site in Google Search Console and Bing Webmaster Tools, and submit the sitemap.
- [ ] Point kreators.agency (the old Framer site) at kreators.army.
- [ ] Set up email alerts: see the "Email alerts setup (OpnForm)" report in /admin. It takes an OpnForm form, a token and two secrets. Its Send test check works once this round is deployed.

**After deploy**

- [ ] Run the read-only \`file_ref\` query (section 8) so the 9 unused bundled videos (about 78 MB) can be deleted next round.
- [ ] Send us the YouTube links as your videos go up. They switch on video results in Google for the case studies.
- [ ] Optional: in /admin, do the library clean-ups that migration 0011 left out (section 3.17).

**No longer pending (you answered them):**

- whether every trial is free (free unless stated otherwise);
- the retainer;
- Hackdaily (a paying client);
- FyndFlow and BrandingBum in "Trusted by";
- the hero figures 100M+, 5/5 (440) and 500+ Creators;
- the privacy page;
- the LinkedIn page and the YouTube channel (BrandingBum's).

## 2. Your answers, and what we did with each

| No. | Your answer | What we did | Left for you |
|---|---|---|---|
| 1 | Allow AI and search bots: "yes" | Nothing to build. | Allow them in the Cloudflare dashboard. |
| 2 | "most trials are 1 to 3 videos and free. pilot month is for testing alignment and not in a retainer contract" | Every "any fee" line is gone. The site, FAQ, Terms, llms.txt and all 22 posts now say the trial is free and most trials are 1 to 3 videos. The scope is still confirmed in writing. The pilot is described as "a month to check we're a good fit. It isn't a retainer contract." **Follow-up:** you said "trials are free unless stated otherwise" and "its always a retainer after pilot 3 months minimum". So every direct answer on the trial's cost now says "free unless we agree otherwise in writing", and every pilot line is followed by the retainer terms (section 10). | Nothing. |
| 3 | Shorter /trial restrictions: "yes" | /trial, the FAQ and the posts now say "Trial videos are for review only. They can't be posted or used in ads unless you buy a package." It links to Terms section 4, which keeps the full wording. | Nothing. |
| 4 | Refund and delivery terms: "yes but no refund" | "There are no refunds. Delivery guarantee terms are in the pilot agreement." It appears on /pricing, in the FAQ (a new refund question), in the pilot steps, in Terms section 6 and in the cost post. | Say what sets delivery dates for retainer batches (section 1). |
| 5 | Consent: "consented" | New FAQ "Do the people on camera agree to be filmed?" with the answer "Yes. Everyone on camera consents to being filmed." How we work and About have a consent note linking the consent guide. Nothing about written releases or minors was added. | Nothing. |
| 6 | Reply time: "48 to 72 hours" | "We usually reply within 48 to 72 hours." It appears on /contact, both thank-you screens, /trial, /pricing, /faq, About, llms.txt and a new FAQ. **Follow-up:** each of those places now adds "For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505." Email alerts were built later in this round (a relay to OpnForm). They stay off until you set them up: see the "Email alerts setup (OpnForm)" report. | Optional: set up the email alerts (section 1). |
| 7 | Not included: travel, thank-you gifts, permits, props, raw footage | A "Not included" list on /pricing (#not-included), a one-line version on Home, three FAQs, and Terms section 5. "We may hold back raw footage" is removed everywhere, because raw footage is never delivered. No specs, revision counts or video lengths were invented. | Decide one line we added: "If your shoot needs any of these, we agree it with you before the shoot." Keep, change or remove it (section 1). |
| 8 | Bengaluru, soon other major cities at extra cost; English, Hindi (optional) or Hinglish | Two new FAQs (where, languages). Notes on How we work, /pricing, /careers and About. Search markup: areaServed Bengaluru, languages en and hi. | Nothing. |
| 9 | Hero: "dont add bengaluru" | No city in the hero. The hero lead now ends: "Packages start at ₹50,000 for 5 videos, after a free trial on your own brand." | Nothing. |
| 10 | Positioning lines: "is fine" | "Real strangers, never AI or paid actors" and "Usage rights included on full payment, including ads" are on Home, /pricing, /why-kreators, /why-voxpop, the library, How we work and About. The quiet WhatsApp line on /trial and /pricing is now part of the faster-reply line (same WhatsApp link). The main button is unchanged. | Nothing. |
| 11 | Pricing in the top nav: no change | No change. Pricing stays last in the Work menu. | Nothing. |
| 12 | Footer: "footer is fine" | Layout unchanged. Only one text change, from answer 15. The footer's link columns follow the menus, so they gain "Case studies" and "About us". **Follow-up:** a YouTube icon joins the social icons; the layout is unchanged. | Nothing. |
| 13 | Long phone pages: "do best ui/ux practice" | Home and How we work are shorter on phones. Repeated cards now swipe sideways, secondary blocks open with a tap, and spacing is tighter. Nothing was removed, and desktop is unchanged (section 3.16). | Swipe each rail once on a real iPhone. |
| 14 | About section from online research | New /about page, built only from facts we could verify, with sources (section 4.1). No founding year and no years of experience, because the public sources disagree. | Read /about once before deploying. It calls you "he"; say if you'd like that changed. |
| 15 | One entity: "yes" | "Kreators.Army" everywhere. "Managed and owned by BrandingBum" is the only parent line. The footer now says "Sister brand: Kreators.App". "Kreators.Agency" is shown once, on About. It is also in the search markup as an old name, so search engines join the two. **Follow-up:** Instagram now links instagram.com/kreators.army. LinkedIn links BrandingBum's company page, and a YouTube icon links youtube.com/@brandingbum. | Make the Instagram handle kreators.army live. Open the LinkedIn link once to check it. Point kreators.agency (it still goes to the old Framer site) at kreators.army. |
| 16 | Branded share image: "fix it" | New share card /og-card.png (1200 x 630). It is the default link preview on every page, with the large-image card. | Check one shared link in WhatsApp or LinkedIn after deploy. Caches may show the old image for a while. |
| 17 | "write case studies" | 5 case studies from library facts only: what the brand sells, video count, dates, lengths, formats and example videos. No results, views, quotes or metrics. Linked from How we work, /why-kreators, /numbers, /testimonials and /retail. | Get each brand's OK (section 1). |
| 18 | Founder videos: "none" | /founders no longer shows library videos as founder examples. Its video slots are replaced by "How a founder video runs" and a "Not used to being on camera?" panel. The question deck says "These aren't founder videos." | Nothing. |
| 19 | Library tidy: "fix" | Migration 0011: 131 guarded fixes. "Rode Mic" becomes "Rode", "Guess the Price V01" to "V07" become "Part 1" to "Part 7", spelling and title case are fixed, and 101 categories are filled. It is safe to run twice, and it deletes nothing. | Apply it before deploy (section 8). The doubtful items are listed in section 3.17; do them in /admin if you agree. |
| 20 | Video SEO: "fix" | Video markup is written only for a video with a public YouTube link, never a MEGA one. No video has a YouTube link yet, so no page carries video markup today. | Send us each video's YouTube link as it goes up. We add it in apps/web/src/lib/caseStudies.ts. |
| 21 | Dead sources in posts: "fix" | 7 dead or moved sources replaced with working primary sources. One clause the new source doesn't support was dropped (section 3.15). | Nothing. |
| 22 | Market price block: "fix" | A "What the market charges" block on /pricing. It shows three unnamed ranges, with the type of source only (section 6.2). | Re-check the ranges every few months. Delete a row when its source changes. |
| 23 | Move playback to R2: "skip" | Skipped. | Nothing. |
| 24 | Lead tracking: "yes" | Enquiry stages, "first contacted" set once, a deal value for Won, "Add enquiry", and a daily clean-up of untouched half-finished briefs after 180 days (section 5). | Apply migration 0010 before deploy. |
| 25 | Rate limit: "fix" | Only sent briefs count: 5 per hour per connection. Autosaved drafts no longer block a send. | Don't test it on the live site, because each test send is a real enquiry. |
| 26 | Delete 9 unused bundled videos: "fix" | **Not deleted yet.** No live video row or page uses them. But the API tests and the test harness still read them, and hidden or draft rows can only be checked in the live database. | Run the read-only check in section 8. A later round then moves the test files and deletes the 9 videos (about 78 MB). |
| Brief | "update the entire website copy..." | A copy pass on every page and every FAQ, using the competitor research for structure, topics and general format claims, in our own words (section 3). Their numbers and client results were not used. | Nothing. |

Your open items are in section 1, "What's still yours to do".

### Still not answered, so left exactly as they were

- The stats "250K+ Followers" and "280% Engagement", the testimonial metric headlines (such as the 280% one) and the team stats ("10+", "100+", "99%").
- The two lines we inferred (section 1).

## 3. Every change, by page

"Before" is the live site today. "After" is what ships with this round. Where a later fix or your follow-up answers replaced a first draft, this list shows only the final wording. Section 10 lists the follow-up changes on their own.

### 3.1 Every page

| Where | Before | After |
|---|---|---|
| Footer ask, title | Start with a trial on your own brand | Start with a free trial on your own brand |
| Footer ask, text | See the format on your own brand first. Scope, the number of trial videos and any fee are confirmed in writing. | See the format on your own brand before you spend anything. Most trials are 1 to 3 videos, ready in 7 to 14 days. We confirm the scope in writing. |
| Footer brand line | Part of Kreators.App | Sister brand: Kreators.App (layout unchanged) |
| Work menu (and footer column) | Video library, Testimonials, The numbers, Pricing | Video library, **Case studies**, Testimonials, The numbers, Pricing |
| Company menu (and footer column) | Blog, Careers, FAQ, Contact | **About us**, Blog, Careers, FAQ, Contact |
| Link preview image | A client video poster (fyndflow.jpg, 506 x 900), small "summary" card | Kreators.Army share card (og-card.png, 1200 x 630), large-image card, with a matching alt text |
| Search markup (Organization) | No old names, area served or languages; sameAs instagram.com/kreatorsdotagency | Adds old names "Kreators Army" and "Kreators.Agency", area served Bengaluru, and languages English and Hindi. sameAs is instagram.com/kreators.army only. The BrandingBum parent gets the LinkedIn company page and the YouTube channel. |
| Footer social icons (also /contact) | Instagram (@kreatorsdotagency), LinkedIn (linkedin.com/in/brandingbum), X | Instagram (kreators.army), LinkedIn (BrandingBum's company page), X, and a new YouTube icon (@brandingbum). Layout unchanged. |

### 3.2 Home (/)

| Where | Before | After |
|---|---|---|
| Search description | Street interview (vox pop) videos for D2C brands. We take your question to the street and turn real reactions into short videos for Reels, Shorts and more. | Vox pop street interview videos for D2C brands: real people, real reactions, cut for Reels and Shorts. From ₹50,000 for 5 videos, after a free trial. |
| Hero proof row | 100M+ Views · 500+ Creators · ★ 5/5 (440) · Trusted by brands: FyndFlow, CircleStore, Waxys, Rode, BrandingBum, Ansh Mehra, 8Club | 100M+ Views · 500+ Short videos made · 100+ Hours of footage shot · Trusted by brands: CircleStore, Hackdaily, Waxys, Rode, Ansh Mehra, 8Club. "Past results, not a promise." stays. Phones show a 2 by 2 grid with all six rings. |
| Hero lead (answer 9) | We take your question to the street, real people answer on camera, and we build the strongest moments into short-form videos. | We take your question to the street, real people answer on camera, and we cut the best moments into short videos. Packages start at ₹50,000 for 5 videos, after a free trial on your own brand. |
| Work section lead | Vox pop means "voice of the people": short street interviews made for Reels, Shorts and every short-form feed. | Vox pop means "voice of the people": real people answering one good question, cut into short videos for Reels, Shorts and every short-form feed. |
| Why us, lead | Natural chats with real people, made for the feed. Planned to grab attention and hold it, never scripted. | Real strangers, never AI or paid actors. Natural chats, made for the feed. Planned to grab attention and hold it, never scripted. |
| Why us, body | Most influencer and creator videos today feel scripted. So we do the opposite. We take the conversation to the street and film real reactions to what you sell. | Scripted creator videos are starting to look the same. No two street answers are the same. We take your question to real people and film how they react to what you sell. |
| Platforms line | ...One shoot, cut for every short-form feed your customers already watch. | ...One shoot, cut for every short-form feed your customers already watch. Post the videos, run them as ads, or both. |
| "From trial to batch" lead | Start with a trial on your own brand. If you want to continue, this is how it runs. | Start with a free trial on your own brand. If you like what you see, this is how a package runs. |
| Step "The trial" (also on /why-kreators) | We make a short trial on your brand, usually in 7 to 14 days, so you can see the format before you commit. Scope, the number of videos and any fee are confirmed in writing. | We make a free trial on your brand, usually 1 to 3 videos in 7 to 14 days. We confirm the scope in writing before we start. |
| Step "Prepay and plan" | Sign the pilot agreement and pay for the package up front. Before each shoot, we lock the goal, products, audience and must-haves. | Sign the pilot agreement and pay up front. The pilot is a month to check we're a good fit, not a retainer. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. Before each shoot, we lock the goal, products and must-haves. |
| Step "Shoot, edit, deliver" | ...Minor edits are included. Usage rights pass to you on full payment. | ...Minor edits are included. Usage rights, including ads, pass to you on full payment. |
| "The question" section lead | A question that looks good on paper doesn't make a good video by itself. The setup, the person, the follow-up and the edit all count. | Ask a good question and viewers answer it in their heads, then stay to hear what a stranger said. But a question alone isn't enough: the setup, the person, the follow-up and the edit all count. |
| Pricing section heading | Pay per batch, not per month | Priced per batch, paid up front |
| Pricing section lead | Every package is for one brand and paid in full before production. The bigger the batch, the lower the rate per video. | Same, plus: Usage rights, including ads, come with full payment. |
| Pricing section, new lines | (none) | "Not included: travel, thank-you gifts for the people we interview, permits, props and raw footage. Details" (links to /pricing#not-included), and "Real strangers, never AI or paid actors." |
| 5-video package line (also /pricing) | A first batch to put the format to work. | A first batch, with a different idea in each video. |
| 10-video package line (also /pricing) | More room for creative variety across the batch. | Twice the ideas to test, at a lower rate per video. |
| "Every package includes" (also /pricing) | Usage rights on full payment | Usage rights on full payment, including ads |
| Line under the package cards (also /pricing) | Your first package starts with a trial on your own brand. | Your first package starts with a free trial on your own brand. |
| Pricing question links | Is the trial free? / Can an agency split a package? / How does payment work? / Where can I use the videos? | "Can an agency split a package?" is replaced by "What isn't included in a package?" |
| Home FAQ (6 questions) | ...Is this a monthly plan? ... Can I request revisions? ... | These two are replaced by "Are these real people, or actors or AI?" and "Where do you shoot?". The three shown first on phones are now trial, cost and real people. |

### 3.3 Pricing (/pricing)

| Where | Before | After |
|---|---|---|
| Search description | Vox pop video packages from Kreators.Army: 5 videos for ₹50,000, 10 for ₹85,000, 20 for ₹1,50,000. One brand per package, fully prepaid, GST extra. | Vox pop video packages: 5 videos for ₹50,000, 10 for ₹85,000, 20 for ₹1,50,000. One brand each, prepaid, GST extra, usage rights included. Free trial first. |
| Heading | Priced per package, not per month | Priced per package, paid up front |
| Lead | ...The trial comes first, so you see the format on your brand before you commit. | ...The trial comes first, and it's free. |
| New: two promises under the cards | (none) | Real strangers, never AI or paid actors. / Usage rights included on full payment, including ads. |
| New: quiet line | (none) | Questions about pricing? We usually reply within 48 to 72 hours. For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. (Both are links.) |
| New: "Not included" list (#not-included) | (none) | Travel / Thank-you gifts for the people we interview / Permits / Props / Raw footage. Below it: "If your shoot needs any of these, we agree it with you before the shoot. We shoot in Bengaluru. Soon we'll shoot in other major Indian cities too, at an extra cost." |
| New: "What the market charges" | (none) | Lead: "Prices published in India, for context. Ranges, not quotes, checked in November 2026. What each price includes, and whether it includes GST, differs from seller to seller." Rows: other vox pop studios, about ₹10,600 to ₹18,000 a video; agencies making UGC videos, about ₹7,000 to ₹15,000 a video; UGC creators, about ₹800 to ₹25,000 a video, often 30 to 50% more to run it as an ad; Kreators.Army, ₹10,000 down to ₹7,500 a video with usage rights including ads (₹7,000 a video beyond 20). No firm is named. |
| Payment box | Refund and delivery guarantee terms are in the pilot agreement. | There are no refunds. Delivery guarantee terms are in the pilot agreement. / The pilot is a month to check we're a good fit. It isn't a retainer contract. / If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the package prices on this page. Taxes are extra. |
| Rule "Fully prepaid" (also Home) | you pay the whole package fee up front, before planning starts. | Same, plus: There are no refunds. |
| Rule "Usage rights" (also Home) | for the final videos pass to you on full payment. | for the final videos pass to you on full payment, including for ads. |
| "If a payment is late or partial" box | Work may be paused / We may hold back edited videos or raw footage / Usage rights stay on hold | Work may be paused / We may hold back the edited videos / Usage rights stay on hold |
| Question links | 4: monthly plan, different number, agency split, taxes | 8: adds "Is there a retainer?", "What isn't included in a package?", "Can I get a refund?" and "Do I get the raw footage?" |

### 3.4 Trial (/trial)

| Where | Before | After |
|---|---|---|
| Search title | Vox pop trial video for your brand | Free vox pop trial video for your brand |
| Search description | See Kreators.Army's vox pop style on your own brand before you commit. What the trial is, the brief, how trial videos may be used, and what happens after. | See vox pop on your own brand before you buy. The trial is free unless agreed otherwise in writing. Most are 1 to 3 videos, ready in 7 to 14 days. |
| Heading | See it on your own brand first | See it on your own brand, free |
| Lead | A short test run on your own brand, so you can judge the format before you buy a package. | A short trial on your own brand, so you can judge the format before you buy a package. Most trials are 1 to 3 videos, made in 7 to 14 days. It's free, and it doesn't commit you to anything. |
| New: quiet line under the buttons | (none) | We usually reply within 48 to 72 hours. For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. |
| Card 1 | "A short test run": A look at the format on your own brand, before any package. It usually takes 7 to 14 days. | "Free, and short": Most trials are 1 to 3 videos on your own brand, usually ready in 7 to 14 days. The trial is free unless we agree otherwise in writing before it starts. |
| Card 2 "Agreed in writing" | The scope, the number of trial videos and any trial fee are confirmed in writing between us. | We confirm the scope in writing too, so you know what you'll get. |
| Trial rules (answer 3) | Five long rules: review and approval only; no posting, sharing, boosting, ads, reuse or sublicensing without a paid project in writing; posted videos must come down if asked; no ownership or usage rights from the trial alone; either side may step back over a conflict of interest | Three short lines: "Trial videos are for review only." / "They can't be posted or used in ads unless you buy a package." / "If we don't go ahead, they stay unused." Then a link: "The full terms for trial videos" (Terms section 4). |
| "If you want to continue" lead | This is how a package runs. | This is how a package runs, from your feedback to your batch. |
| Pilot step "Pilot agreement and prepayment" | We sign a pilot agreement and send an invoice. You pay the full package fee up front. Work starts when the payment arrives. | We sign a pilot agreement: a month to check we're a good fit, not a retainer contract. You pay the full package fee up front, and work starts when it arrives. There are no refunds. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. |
| Pilot step "Usage rights" | The rights to use the final videos pass to you on full payment, on the terms of the pilot agreement. | The rights to use the final videos, including in ads, pass to you on full payment, on the terms of your signed agreement. |

### 3.5 Contact (/contact) and the thank-you screens

| Where | Before | After |
|---|---|---|
| Search description | Ask Kreators.Army for a trial, or just ask us a question. Fill in the guided brief form, send us an email, or reach us on WhatsApp or by phone. | Request a free vox pop trial video, or ask a question. Fill in the guided brief, email us, or WhatsApp or call. We usually reply within 48 to 72 hours. |
| Lead | Send the trial brief, or as much of it as you have now. We'll confirm the trial's scope, number of videos and any fee in writing. | Send the trial brief, or as much of it as you have now. The trial is free unless we agree otherwise, and we usually reply within 48 to 72 hours. |
| "What happens next", step 1 | We read your brief. | We read your brief and usually reply within 48 to 72 hours. |
| Step 2 | We confirm the trial's scope, number of videos and any fee in writing. | We confirm the trial's scope in writing. The trial is free unless we agree otherwise. |
| Step 3 | We make the trial on your brand, usually in 7 to 14 days. | We make the trial on your brand, usually 1 to 3 videos in 7 to 14 days. |
| Question line | Ask us anything about the format, the trial or the packages. | Same, plus: We usually reply within 48 to 72 hours. |
| New: faster-reply line (both modes) | (none) | For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. (Both are links.) The socials gain a YouTube icon. |
| Thank-you screen, trial | Next, we'll confirm the trial's scope, number of videos and any fee in writing. | Next, we'll confirm the trial's scope in writing. We usually reply within 48 to 72 hours. |
| Thank-you screen, question | We'll reply by email. | We'll reply by email, usually within 48 to 72 hours. |
| Thank-you screens, contact line | You can also reach us at [email] or [WhatsApp] / call [number]. (under the buttons) | The faster-reply line, right under the lead. Its links are now underlined. The call link is still in Contact's Reach block and the footer. |

### 3.6 FAQ (/faq) and the answer pages

The FAQ goes from 25 to 41 questions. Each new question gets its own page at /faq/<slug>, a sitemap line, FAQ search markup and an llms.txt line, all automatically.

**16 new questions**

| Group | Question (page) | Answer |
|---|---|---|
| The format | Are these real people, or actors or AI? (are-these-real-people) | Real people. We film real strangers, never AI or paid actors. We plan the questions, but we never script the answers. |
| The format | Do the people on camera agree to be filmed? (do-people-agree-to-be-filmed) | Yes. Everyone on camera consents to being filmed. |
| The format | Which languages do you shoot in? (which-languages) | English, Hindi or Hinglish. Hindi is optional, so tell us which one suits your audience. |
| The format | Do I need to sell online? (do-i-need-to-sell-online) | No. Each video can end by telling people where to buy: your website, a marketplace or a store. |
| The trial | How soon will you reply? (how-soon-will-you-reply) | We usually reply within 48 to 72 hours. For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. |
| Packages and pricing | Do you work with small brands and startups? (do-you-work-with-small-brands) | Yes. Packages start at ₹50,000 for 5 videos. The trial is free unless we agree otherwise in writing, so you can see the format on your own brand before you spend anything. |
| Packages and pricing | Is there a retainer? (is-there-a-retainer) | Yes. Work after the pilot is always on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. The pilot is a month to check we're a good fit. It isn't a retainer contract. You pay for the pilot up front, as one package for one brand. |
| Packages and pricing | What isn't included in a package? (what-is-not-included) | Travel, thank-you gifts for the people we interview, permits, props and raw footage. If your shoot needs any of them, we agree it with you before the shoot. |
| Packages and pricing | Do I get the raw footage? (do-i-get-raw-footage) | No. Raw footage isn't part of any package. You get the edited videos, ready to post. |
| Packages and pricing | Can we order more videos later? (can-we-order-more) | Yes. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. Need more than 20 videos in one batch? Add blocks of 5 at ₹35,000 a block. |
| Packages and pricing | Can I get a refund? (can-i-get-a-refund) | No. Packages are prepaid, and there are no refunds. Delivery guarantee terms are in the pilot agreement. That's why the free trial comes first: you see the format on your own brand before you pay. |
| Production | Where do you shoot? (where-do-you-shoot) | In Bengaluru. Soon we'll shoot in other major Indian cities too, at an extra cost. Travel isn't part of the package price. |
| Production | How do we keep control of the message? (how-do-we-keep-control-of-the-message) | Through the brief. Before each shoot, we lock your goal, the products, your key message, the must-haves and the things to avoid. The answers on the street are real, but the questions and the edit follow your brief. |
| Production | Does our founder need to be good on camera? (does-our-founder-need-to-be-good-on-camera) | No. There's no script to learn. Our anchor and crew stand beside your founder, and we plan the questions with you first. |
| Production | Can you film at our event, store or office? (can-you-film-at-our-event-or-store) | Yes, if the venue allows it. Permits aren't part of the package, so the venue's permission comes first. |
| Production | Is event vox pop the same as event coverage? (is-this-event-coverage) | No. Coverage films the stage. We talk to the people in the room and cut their honest reactions into short videos. |

**9 rewritten answers**

| Question | Before | After |
|---|---|---|
| What is vox pop content? | ...we build the strongest reactions into short videos. The answers aren't scripted, and that's what makes the format work. | ...we cut the best reactions into short videos. Nobody knows what a stranger will say next, so viewers stay to hear the answer. The answers aren't scripted, and that's what makes the format work. |
| Will this format work for my brand? | It works best for brands with physical products... Got several products? We can plan the batch across them, with one main goal per video. | Adds: Apps and services can work too, when the question is about the problem you solve. (Still yours to decide: section 1.) |
| Do the people you interview get anything? | ...We agree the exact gift before the shoot. | Adds: Thank-you gifts aren't part of the package price. |
| Is the trial free? | The trial's scope, the number of trial videos and any trial fee are confirmed in writing between us. Ask us about a trial for your brand and we'll set it out. | Yes. The trial is free unless we agree otherwise in writing before it starts. Most trials are 1 to 3 videos, usually ready in 7 to 14 days. We confirm the scope in writing too, and nothing in the trial commits you to a package. |
| How does the trial work? | You complete a short brief, we make the trial on your brand, usually in 7 to 14 days, and you review it. Nothing in the trial commits you, or us, to a package. | You fill in a short brief. We make the trial on your brand, usually 1 to 3 videos in 7 to 14 days, and you review it. It's free unless we agree otherwise in writing before it starts, and nothing in it commits you, or us, to a package. |
| Can I post the trial video? | No. Trial videos are for review only. They can't be posted, boosted, used in ads, reused or sublicensed unless a paid project is confirmed in writing. If we don't go ahead, unposted trial videos stay unused. Anything already posted must come down if we ask. | No. Trial videos are for review only. They can't be posted or used in ads unless you buy a package. If we don't go ahead, they stay unused. Section 4 of our Terms has the details. (The answer page now links "Read section 4 of our Terms".) |
| How does payment work? | ...Refund and delivery guarantee terms are in the pilot agreement. | ...There are no refunds. Delivery guarantee terms are in the pilot agreement. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. |
| Where can I use the videos? | ...including ads, on the terms of your pilot agreement. Usage rights transfer on full payment. | ...including ads, on the terms of your signed agreement. Usage rights are included on full payment. |
| Is it a monthly plan? | No. You pay per package: one batch of videos for one brand, paid in full in advance. A batch usually takes 14 to 21 days. | After the pilot, yes. You start with the pilot: one batch of videos for one brand, paid in full in advance. The pilot is a month to check we're a good fit. It isn't a retainer contract. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. A batch usually takes 14 to 21 days. |

**Other FAQ changes**

- **/faq search description:** before, "Straight answers about vox pop with Kreators.Army: the format, the trial, packages and pricing, production, usage rights and what we can promise." After, "Straight answers about vox pop with Kreators.Army: the free trial, prices, what isn't included, consent, where we shoot, usage rights and results."
- **/faq contact box:** now "Still have a question? We usually reply within 48 to 72 hours. For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505." The call link moved out; calls stay in Contact's Reach block and the footer.
- **Links inside answers:** where an answer names the email, the WhatsApp number or "our pricing page", the page shows it as a link. The words stay the same, so the page, the search markup and llms.txt still match.
- **Guide links:** each new question links its matching blog guide. Consent links the consent guide; real people links "Vox pop vs UGC"; the cost questions link the cost guide; control of the message links the brief guide; the founder-on-camera question links the techniques guide.

### 3.7 How we work (/how-we-work)

| Where | Before | After |
|---|---|---|
| Search description | How Kreators.Army plans, shoots and edits vox pop street interviews: the setup, the variety, the planning, revisions, and what we can and can't promise. | How we plan, shoot and edit vox pop street interviews: real strangers who agree to be filmed, varied ideas, a tight edit, and what we can and can't promise. |
| New: "Everyone agrees to be filmed" (answer 5) | (none) | Everyone on camera agrees to be filmed. Real strangers, never AI or paid actors. Link: "How consent works for street interviews in India". |
| New: "Where, and in which language" (answer 8) | (none) | We shoot in Bengaluru. Soon we'll shoot in other major Indian cities too, at an extra cost. We shoot in English, Hindi or Hinglish. Hindi is optional. |
| New: "The first two seconds" | (none) | On a phone, people give a post about 1.7 seconds before they move on. So the edit opens on something happening: the question, or a face reacting. Then it runs in four beats: 1. The question, 2. The first reaction, 3. The moment that proves it, 4. A clean close. Source: Facebook IQ, 2016 (linked). |
| "Before the shoot" small print | You give us the right context. You never have to manage each conversation. | Tell us why people hesitate to buy: the price, the ingredients, "does it work?". We build questions around those doubts and let real people answer them. You give us the right context. You never have to manage each conversation. |
| New: "How to judge the videos" | (none) | Judge a vox pop video on attention first, then on what people do over the next few weeks. Did people stop? Did they keep watching? Did they act, over a few weeks? Sales usually come from many touches, not one video. So compare the batch with your other content over a few weeks. Link: "Why we never promise views". |
| Quote caption | From working with brands such as Hackdaily, CircleStore and others across consumer categories. | Same, plus the link "Read the case studies". |
| Phones | One long page | Swipe rails and tap-to-open rows (section 3.16). |

### 3.8 Why vox pop (/why-voxpop)

| Where | Before | After |
|---|---|---|
| Search title | Why vox pop | Why vox pop videos work for brands |
| Search description | Vox pop means voice of the people: real people on the street answering real questions, built into short videos for Reels, Shorts and other feeds. | Why street interviews work: real people, honest answers, no script. What research says about trust, attention, AI-made ads and creative, with sources. |
| Lead | ...Their reactions are natural, so they feel more real than scripted ads. | ...They aren't reading lines, so viewers believe them more than a scripted ad. |
| Band heading | They skip ads. They stop for people. | A real answer is hard to scroll past. (The old line echoed a competitor heading.) |
| Bolu's line | They skip ads. They stop for people. | Good question first. Good answers follow. |
| Big two-tone statement | People scroll past ads. But they stop when they see real people talking. | Ads tell people what to think. A stranger's honest answer lets them decide for themselves. |
| Card "Real answers hold attention" | Nobody knows what a stranger will say next. That's what makes the format work. | Nobody knows what a stranger will say next, so viewers stay to find out. A good question also gets them answering it in their heads. |
| Card "Made for the feed" | ...It looks like something from a friend's feed, not like an ad. | ...Feeds are filling up with AI-made ads, and a real person on a real street stands out. |
| Card "Planned, never scripted" | We plan the objective, the questions, the setup and who we approach. We don't script what people say. | We plan the questions and who we approach. We don't script what people say. One answer is an opinion. Five strangers in one video start to feel like proof. |
| New: "What the research says" | (none) | Lead: "Real strangers, never AI or paid actors. Here is why that matters." Four cards with linked sources: 88% (Nielsen 2021), 1.7 seconds (Facebook IQ 2016), AI ads (NielsenIQ 2024), up to 89% (Nielsen 2017). Note under them: "These studies are about people and ads in general, not about our videos. How a video performs depends on many things, so we never promise views or sales." Details in section 6.1. |

### 3.9 Why Kreators (/why-kreators)

| Where | Before | After |
|---|---|---|
| Search title | Why Kreators | Why brands pick us for vox pop |
| Search description | Most influencer and creator videos feel scripted. Kreators.Army takes the conversation to the street and films real reactions to what you sell. | Real strangers, never AI or paid actors. Prices on the website, a free trial on your brand first, and one team from the question to the final cut. |
| Hero lead | Most influencer and creator videos today feel scripted. So, we do the opposite. | Scripted creator videos are starting to look the same. So we go the other way: strangers on the street, answering in their own words, with nothing read from a script. |
| Vox pop points | Real people, real reactions / Feels like a conversation / Built to stop the scroll | Real strangers, never AI or paid actors / Feels like a conversation / Built to stop the scroll |
| Reasons lead | Prices on the website, a trial on your brand first, and one team from the question to the final cut. | Prices on the website, a free trial on your brand first, and one team from the question to the final cut. |
| "Not another editing agency" lead | We take the conversation to the street and film real reactions to what you sell. | Anyone can hold a mic on a street corner. The hard part is the question, the people and the edit. We plan all three, then film real reactions to what you sell. |
| Quote credit | From working with brands such as Hackdaily, CircleStore and others across consumer categories. | Same, plus the link "Read the case studies". |
| Journey steps | (as on Home) | (as on Home: free trial, the pilot and retainer lines, usage rights including ads) |
| Card "Yours to post" | Usage rights pass to you on full payment. Use the videos on your own brand channels, including ads, on the terms of your pilot agreement. | Usage rights included on full payment, including ads. Use the videos on your own brand channels, on the terms of your signed agreement. |

### 3.10 Founders (/founders) (answer 18)

| Where | Before | After |
|---|---|---|
| Hero | A large library video, chosen at random, which read as a founder example | A panel, "How a founder video runs": The problem (your founder asks strangers about the problem your product solves). Their answers (people say how they deal with it today). The product (when it fits, they try what you made, in front of the person who made it). Then: "We plan it with you before the shoot. The answers on the street stay real." |
| Second video | Another random library reel | "Not used to being on camera?": No script to learn. / We plan the questions with you first. / Our anchor and crew stand beside you. / We agree how you introduce yourself. |
| Question deck note | Example questions, from topics we have filmed. | Real questions from our brand shoots. These aren't founder videos. |
| Format lead | ...and hears the answers live on camera. | ...and hears the answers live on camera. No script to learn. |
| "Why" text | People scroll past ads. They stop for a person they recognise having a real conversation. A founder on the street turns the story behind the product into content your channels can keep posting. | A founder asking strangers about the problem is easy to believe. Viewers meet the person who made the product and hear honest answers, not a pitch. |
| Search description | Founder-led vox pop from Kreators.Army. Your founder takes the mic, asks real people about the problem you solve, and we cut it for Reels and Shorts. | Founder-led vox pop from Kreators.Army. Your founder asks real people about the problem you solve, with our crew beside them. No script to learn. |
| New: "Questions about this format" | (none) | Does our founder need to be good on camera? / Who asks the questions? / Are these real people, or actors or AI? |

### 3.11 Events (/events) and Retail (/retail)

| Where | Before | After |
|---|---|---|
| Events "why" text | Your audience is standing in one place, already interested in the same thing. We plan the questions... | We don't film the stage. We talk to the people in the room, who are already in one place and already interested. We plan the questions... |
| Events: new "Questions about this format" | (none) | Is event vox pop the same as event coverage? / Can you film at our event, store or office? / Where can I use the videos? |
| Events lead | We talk to people where they already are: at the stall, in the queue, after the talk. | Unchanged. A sentence added in the draft was dropped, because it repeated a competitor's three event angles. |
| Retail "why" text | ...Add where to find it, and the video tells people what to look for the next time they are in a store. | ...Each video can then end by telling people where to find it: your website, a marketplace or a store. |
| Retail card "First try on camera" | Real people meet the product for the first time and react honestly. | First taste, first sniff, first try: real people meet the product on camera and react honestly. |
| Retail: new case-study links | (none) | Waxys, BreadBerry and Clotrio case studies. |
| Retail: new "Questions about this format" | (none) | Do I need to sell online? / Will this format work for my brand? / Can you film at our event, store or office? |
| Secondary button on /founders, /events and /retail | See the work | Browse video library |

### 3.12 Numbers, Testimonials, Careers and the video library

| Where | Before | After |
|---|---|---|
| /numbers: new links | (none) | Why we never promise views / Read the case studies |
| /testimonials search description | Founders and marketing teams on making vox pop videos with Kreators.Army. | What founders and marketing teams told us after their vox pop videos with Kreators.Army went live, in their own words. |
| /testimonials: new link | (none) | Read the case studies: what we made for each brand |
| /careers lead | We're a team of creative people. We take the conversation to the street and turn real reactions into videos people actually watch. | We're a team of creative people in Bengaluru. We take the conversation to the street, in English, Hindi or Hinglish, and turn real reactions into videos people actually watch. |
| /careers, anchor role | Take the mic to the street and get real people answering on camera. | Take the mic to the street and get real people answering on camera. You'll hear 'no' a lot. Good anchors smile and ask the next person. |
| /video-library lead | Real street interviews for real brands. Play any video right here. | Real street interviews for real brands, with real strangers, never AI or paid actors. Play any video right here. |

### 3.13 Terms (/legal/terms) and Privacy (/legal/privacy)

| Section | Before | After |
|---|---|---|
| Updated date | 10 November 2026 | 30 November 2026 |
| 3. The trial | Its scope, the number of trial videos and any trial fee are confirmed in writing. | Trials are free unless we agree otherwise in writing before the trial starts. Most are 1 to 3 videos, and we confirm the scope in writing too. |
| 4. Trial content | Trial content is for evaluation and approval only... | Starts with a short version: "In short: trial videos are for review only, and they can't be posted or used in ads unless you buy a package. In full: ..." The full text is kept. |
| 5. Packages | (no exclusions listed) | Adds: Packages don't include travel, thank-you gifts for the people we interview, permits, props or raw footage. |
| 6. Payment | ...delivery of edited videos or raw footage may be withheld... Refund and delivery guarantee terms are in the pilot engagement agreement. | ...delivery of edited videos may be withheld... There are no refunds. Delivery guarantee terms are in the pilot engagement agreement. The pilot is a month to check that we're a good fit; it isn't a retainer contract. Work after the pilot continues under a retainer agreement with a minimum term of 3 months, billed monthly at the prices on our pricing page (linked), excluding taxes. |
| 7. Usage rights | Usage rights for final videos transfer on full payment, on the terms of the pilot engagement agreement. | Usage rights for final videos, including use in ads, transfer on full payment, on the terms of the engagement agreement we sign. |
| Links in the text | Looked like the words around them | Underlined, on both legal pages |

| Privacy | Before | After |
|---|---|---|
| Updated date | 11 November 2026 | 30 November 2026 |
| Videos, first paragraph | Videos on this site are streamed from our own server. Some entries link to the same video on Instagram or YouTube; those open on their own sites, which handle data under their own policies. | Most videos on this site are stored with MEGA (mega.io), a cloud storage service. When you play one, your browser fetches the file from MEGA's servers. The file is encrypted there, and your browser decrypts it. So MEGA receives your IP address and the request, and handles them under its own privacy policy (linked to https://mega.io/privacy). If a video can't play that way, MEGA's own player opens on the page instead, or a link opens the video on MEGA's site. The video posters and short preview clips we store, and the site's own files, are served from this website. Some entries link to the same video on Instagram or YouTube; those open on their own sites, which handle data under their own policies. |
| What we collect, last sentence (added with the email alerts) | (none) | When you send the form, we also pass a copy of your answers to OpnForm (opnform.com), a form service that emails it to us; OpnForm handles it under its own privacy policy (linked to https://opnform.com/privacy-policy). |
| Everything else | | Unchanged, including the YouTube and wave.video paragraph |

### 3.14 llms.txt, the sitemap and search markup

- **Sitemap:** 65 to 88 addresses (7 new pages and 16 new FAQ pages).
- **llms.txt:**
  - the trial line is now "The trial is free unless we agree otherwise in writing before it starts. Most trials are 1 to 3 videos, usually ready in 7 to 14 days. We also confirm the trial's scope in writing." plus the review-only line;
  - new lines: "Refunds and the pilot", "The retainer: If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra.", "Not included in any package: travel, thank-you gifts for the people we interview, permits, props and raw footage." and "Reply time" (with the faster-reply sentence);
  - also new: where we shoot, languages, "Who runs it" (with "formerly Kreators.Agency"), the new pages, a case-studies section, and 41 FAQ lines (was 25).
- **Search markup:**
  - Organization gains its old names, area served and languages. Its sameAs is instagram.com/kreators.army;
  - the BrandingBum parent Organization gets sameAs linkedin.com/company/brandingbum and youtube.com/@brandingbum;
  - /about is an AboutPage with your Person (your LinkedIn profile and X);
  - /case-studies is a CollectionPage;
  - each case study is an Article about the brand, with breadcrumbs;
  - the FAQ page has 41 questions;
  - / and /pricing keep 4 Offers;
  - still none: review, rating or job markup, and no video markup until a YouTube link exists;
  - no FyndFlow or BrandingBum is listed as a client anywhere in the markup or llms.txt.

### 3.15 Blog posts (all 22)

Every post's "last updated" date is now 30 November 2026.

**Wording used in every post (answers 2, 3 and 4):**
- **Trial (31 places):** before, "Scope, the number of trial videos and any fee are confirmed in writing." After, "Most trials are 1 to 3 videos. They're free, and we confirm the scope in writing before we start." "Trial" and "free" are kept in separate sentences on purpose, because the blog checker needs it.
- **Trial videos (10 places):** before, a long list ("can't be published, boosted, used in ads, repurposed or sublicensed unless a paid engagement is confirmed in writing"). After, "Trial videos are for review only. They can't be posted or used in ads unless you buy a package."
- **Pilot (3 posts):** "The pilot is a month to check we're a good fit. It isn't a retainer contract."
- **Retainer (5 posts, follow-up):** after each pilot or "Prepay and plan" step: "If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra." In how-a-vox-pop-shoot-works, what-goes-in-a-vox-pop-brief, vox-pop-glossary, vox-pop-video-cost-india and what-is-vox-pop-content.
- **Trial cost (follow-up):** the glossary's Trial definition and the cost post's two trial answers now say "They're free unless we agree otherwise in writing before they start". The ~30 call-to-action lines keep "They're free".
- **Usage rights (5 posts, follow-up):** "on the terms of the pilot agreement" became "on the terms of your signed agreement". In vox-pop-glossary, vox-pop-video-cost-india, street-interview-marketing-playbooks, where-to-post-vox-pop-videos (3 places) and vox-pop-funnel.

**Dead or moved sources replaced (answer 21):**

| Old source | Problem | New source | Where |
|---|---|---|---|
| Government PDF of the influencer endorsement guidelines (consumeraffairs.nic.in) | The whole site is down | The same release on the Press Information Bureau site: https://pib.gov.in/PressReleasePage.aspx?PRID=1892527 | 21 posts (21 source entries and 9 links) |
| PwC India 2024 consumer survey press release | Now redirects to PwC's home page | The archived copy of the same release: https://web.archive.org/web/20260610052355/https://www.pwc.in/press-releases/2024/82-of-indian-consumers-consider-protection-of-personal-data-as-most-crucial-factor-in-building-trust-pwcs-voice-of-the-consumer-survey-2024.html | 8 posts |
| An IP-law firm's page on Mumbai filming permissions | Page gone (404) | Maharashtra Film Cell, single window system: https://www.filmcell.maharashtra.gov.in/AboutUs/single-window-system | Consent guide |
| An economics blog on loss aversion | Account suspended | The 2024 meta-analysis itself (Journal of Economic Literature): https://www.aeaweb.org/articles?id=10.1257/jel.20221698 | Vox pop questions post. The clause "though the ratio varies from person to person" is dropped, because the new source doesn't say it. |
| Hoopla improv glossary (old ?p=1866 address) | Redirects | https://www.hooplaimpro.com/improv-glossary.html | 5 posts |
| TV vox pop study (old informahealthcare.com address) | Old redirecting domain; wrong title and authors | https://doi.org/10.1080/17512786.2016.1223551, with its real title ("How Ordinary is the Ordinary (Wo)man on the Street?") and one author (Kathleen Beckers) | 5 posts |
| A consultancy's copy of a Forbes India article | Not the original | The Forbes India original: https://www.forbesindia.com/article/enterprise/startups/indias-d2c-journey-after-a-rapid-scale-up-why-its-now-all-about-discipline/2991796/1 | Mid-funnel content post |

**Post by post:**

| Post | What changed |
|---|---|
| eleven-ways-to-vary-a-vox-pop-batch | Improv glossary link; trial wording |
| how-a-vox-pop-shoot-works | Endorsement source and link; improv glossary link; trial wording; pilot line; retainer line (with a pricing link). Reading time 27 to 28 min. |
| how-to-edit-vox-pop-videos | Endorsement source; trial wording |
| improv-for-street-interviews | Endorsement source; trial wording (2 places) |
| psychology-of-vox-pop | Endorsement source and link; trial wording (2) |
| street-interview-consent-india | Endorsement source and link; Mumbai filming source now the Maharashtra Film Cell; trial wording. Reading time 30 to 31 min. |
| street-interview-hooks | Endorsement source and link; PwC archive source and link; trial wording |
| street-interview-marketing-playbooks | Endorsement source; PwC archive; trial wording; review-only line; usage rights "on the terms of your signed agreement" |
| street-interview-techniques | Endorsement source and link; improv glossary link; trial wording; call-to-action lead-in shortened to stay under the 7,000-word cap |
| street-interviews-for-small-business | Endorsement source; PwC archive; trial and review-only wording; "It's free for most brands" became "It's free" |
| vox-pop-for-b2b-brands | Endorsement source; TV vox pop study (one author, DOI); trial wording (2) |
| vox-pop-funnel | Endorsement source and link; trial wording (2); usage rights "on the terms of your signed agreement" |
| vox-pop-glossary | Endorsement source; improv glossary link; trial wording (2); review-only line; new trial and pilot definitions, trial step and table row. The Trial definition says "free unless we agree otherwise in writing"; the Pilot definition ends with the retainer terms; the table row says "before any retainer"; Usage rights says "your signed agreement". Reading time 30 to 31 min. |
| vox-pop-market-research | Endorsement source; PwC archive |
| vox-pop-mofu-content-strategy | Endorsement source and link; PwC archive and link; Forbes India original replaces the consultancy copy; trial wording (2) |
| vox-pop-questions | Endorsement source; loss-aversion source and one clause dropped; improv glossary link; TV vox pop study (real title, DOI); trial wording (2); shortened for the word cap |
| vox-pop-strategy-for-indian-brands | Endorsement source and link; PwC archive and link; TV vox pop study (one author); trial wording; shortened for the word cap |
| vox-pop-video-cost-india | Endorsement source; trial wording (2). "Is the trial paid?" now answers "No." "Do you charge for the trial?" now answers "No. Most Kreators.Army trials are 1 to 3 videos. They're free..." The late-payment box now says "There are no refunds" and no longer mentions raw footage. The included-in-every-package answer ends "Not included: travel, thank-you gifts for participants, permits, props and raw footage." The incentive answer adds that thank-you gifts aren't in the package price. Follow-up: both trial answers say "free unless we agree otherwise in writing before they start"; "Is it a monthly plan?" opens "After the pilot, yes." and gives the retainer terms; the cash-flow line ends with the retainer terms (linked); the usage lines say "your signed agreement". "Our package fees don't change with the batch number" stays, because it's still true. Reading time 24 to 25 min. |
| vox-pop-vs-ugc | Endorsement source and link; PwC archive and link; TV vox pop study (one author, DOI, link); trial wording |
| what-goes-in-a-vox-pop-brief | Endorsement source; PwC archive, now quoted as "with 76% worried about privacy and data sharing"; TV vox pop study; trial wording (2); review-only line; pilot line; retainer line (linked); "The pilot agreement is the contract for your first paid package". Reading time 30 to 31 min. |
| what-is-vox-pop-content | Endorsement source; trial wording (2); review-only line; "Prepay and plan" now names the pilot agreement and the retainer terms (linked). Reading time 27 to 28 min. |
| where-to-post-vox-pop-videos | Endorsement source; trial wording (2); review-only wording in the takeaway, checklist, callout and FAQ; usage rights "on the terms of your signed agreement" (3 places) |

No new statistics were added to posts, and no post promises views or sales.

### 3.16 Phones: Home and How we work (answer 13)

Phone screens are measured at 390 x 844 (page height / 844). The footer alone is 2.08 screens and was left alone.

| Page | Before | After | Change |
|---|---|---|---|
| Home | 14,219 px, 16.85 screens | 10,634 px, 12.60 screens | 25% shorter |
| How we work | 14,875 px, 17.62 screens | 8,813 px, 10.44 screens | 41% shorter |

- **Tap-to-open rows.** A secondary block becomes one closed row with a plus icon, like the FAQ rows. It follows the standard accessible pattern, and everything shows if scripts don't run.
  - Home: "Every package includes".
  - How we work: one main job per video, the first two seconds, feedback and revisions, the production cycle, how to judge the videos, the creative system, and what we've learned.
- **Swipe rails.** Repeated cards scroll sideways, with the next card peeking in.
  - Home: the reels (one row now, not two), the four platform feeds, the four filmed questions and the three package cards. /pricing still stacks all three packages.
  - How we work: the examples, the 11 ideas and the 5 street tiles.
- **Duplicate button.** Home's "View more work" button is hidden on phones. The hero already has "Browse video library", and the rail ends on a "View more work" card.
- **Tighter layout.** Home sections have less padding (112 to 56 px a side). The four Army tiles are a compact 2 by 2, and so are the four pricing questions.
- **Bigger tap target.** The library link in Why us is now 44 px tall (it was 21 px).
- **Desktop and tablet:** page heights are identical before and after at 1440, 1280, 1068 and 735 px.
- **Not reached:** Home is above the ~11-screen target. Going lower would mean hiding main content (the 5-step timeline, the FAQ's open first answer or the Army section), so we stopped there.

### 3.17 Library data (migration 0011, answer 19)

| Change | Before | After | Rows |
|---|---|---|---|
| Brand name | Rode Mic | Rode | 1 |
| Series titles | Guess the Price V01 ... V07 | Guess the Price, Part 1 ... Part 7 | 7 |
| Spelling fixes | (various) | (fixed) | 6 |
| Title case | (various) | (fixed) | 16 |
| Empty categories | (empty) | Filled from each brand's own website | 101 |

Every change names its row by id **and** by the exact old value. So a row you already edited in /admin is left alone, and running the migration again changes nothing. It deletes no rows and touches no MEGA field.

Left out on purpose; do these in /admin if you agree:
- "Royal Oak GTP" and "Apple Macbook GTP" titles;
- "Equipments" to "Equipment";
- categories for Offlyn and Ansh Mehra;
- "Jinal Modi" (title "Sunfeast"): we couldn't verify whether the client was the creator or Sunfeast, and naming Sunfeast needs its OK;
- YourPlug and FyndFlow categories.

### 3.18 Internal tools (not visible on the site)

- **copy-lint:** "free trial" and "delivery guarantee" are now allowed. "Get a Free" is still banned. The competitor's name and trademark are now banned on the site. The blog rule now catches only a free package, batch or paid videos.
- **Test harness:**
  - the contact and ring flows expect the new wording;
  - the routes list adds /about, /case-studies, the 5 case studies and 6 new FAQ pages (smoke now covers 54 routes);
  - the admin flow expects the lead stages;
  - the library flow expects the new library lead.
- **CLAIMS.md** (the verified-claims list):
  - the "never call the trial free" rule is retired;
  - section 9 adds your facts, the verified stats with quotes, and the market price sources;
  - section 10 adds the blog source replacements.

## 4. New pages

### 4.1 About us (/about) (answers 14 and 15)

- **Facts card:** based in Bengaluru, India; where we shoot; languages; owned by BrandingBum (linked); founder Shubham Aggarwal; reply time, with the faster-reply line (email and WhatsApp as links).
- **Who we are:**
  - what vox pop is;
  - "Real reactions make strong openings, and they feel more honest than an ad";
  - three promises: real strangers; everyone agrees to be filmed (linked to "How consent works for street interviews in India"); usage rights including ads.
- **Managed and owned by BrandingBum:** BrandingBum is a Bengaluru studio run by Shubham Aggarwal.
  - It began with brand design: brand identities, brand strategy and websites for startups.
  - Today it also helps founders and creators with personal branding and content.
  - Kreators.Army is the part that makes videos for brands.
  - The sister brand, Kreators.App, is a daily planner app that BrandingBum also builds.
- **The founder:** says you founded Kreators.Army and BrandingBum and write the blog's guides. Links: your guides, your LinkedIn profile (linkedin.com/in/brandingbum) and your X. The page's own copy uses "he" and "his" (section 1).
- **How we work:** 4 steps (brief, free trial, package and pilot, shoot-edit-deliver), with links to How we work and Pricing. The trial step says "free unless we agree otherwise in writing before it starts". The package step ends with the retainer terms, with "our pricing page" linked.
- **Where we shoot:** Bengaluru now; other major Indian cities soon, at an additional cost; English, Hindi or Hinglish.
- **Our old name:** "Before Kreators.Army, we were called Kreators.Agency. If you followed us under that name, you're in the right place." This is the only visible mention.
- **Left out on purpose:**
  - founding year and years of experience (the public sources disagree);
  - client counts and ratings from BrandingBum's old site (unverifiable);
  - the "Upgrad" project (it was a mock);
  - book titles.

Sources are listed in section 6.4.

### 4.2 Case studies (/case-studies and 5 brand pages) (answer 17)

| Brand (page) | What the brand sells | Videos | When | Formats used |
|---|---|---|---|---|
| CircleStore (/case-studies/circlestore) | A Bengaluru marketplace for pre-owned goods | 66 | March to November 2026 | Guess the price, sell it to win, money talk, hot takes |
| Hackdaily (/case-studies/hackdaily) | Single-serve wellness sachets, one a powder that melts on the tongue | 12 | 25 August 2026, one batch | Highs and crashes, tongue twisters in Hindi and English, bets |
| Waxys (/case-studies/waxys) | Wax melts for homes, used with a plug-in warmer (no flame) | 6 | 20 April 2026, one batch | Smell it and guess, what a scent reminds you of, how a home should smell |
| BreadBerry (/case-studies/breadberry) | A Bengaluru bakery: sandwich, milk and wheat bread, and buns | 6 | 10 August 2026, one batch | Blindfold tastings, salt or sweet, a square slice |
| Clotrio (/case-studies/clotrio) | Casual wear (men's trunks in multipacks) | 7 | 20 July 2026, one batch | The waistband, the tag you cut off, a blind pick |

- **Each page shows:**
  - the brand and what it sells (linked to its own site);
  - the video count, dates and lengths;
  - what we made, the topics, the formats and the ideas used (chips);
  - 3 or 4 example videos that play in place.
- **Not shown:** results, views, quotes or metrics. The usage-rights line in a draft was removed, because we have no data on each brand's contract.
- **On phones:** cards become compact rows, examples swipe, and formats become a list.
- **Left out:**
  - Rode, 8Club, Offlyn and Ansh Mehra (one video each; better as /events examples);
  - FyndFlow (your own brand, so not an outside client).
- **To drop a case study:** delete its entry in apps/web/src/lib/caseStudies.ts and rebuild. Its page, sitemap line, llms.txt line and card all go with it.

## 5. Admin changes

### 5.1 Lead stages (answer 24)

- **Stages:** New, Contacted, Qualified, Trial, Won, Lost, Spam and Test. Old "Archived" rows keep an extra tab while any exist. You can move them on, but you can't pick Archived again. (Changed on 1 December: see "Archive and delete" below.)
  - Why Archived isn't mapped to Lost: Archived meant "done with it". It could have been a client, a no or spam, so calling it Lost would invent an outcome.
- **Enquiries screen:**
  - stage tabs with counts (they scroll sideways on phones);
  - a summary line, such as "5 open · 1 won for ₹1,75,000 · 1 lost";
  - a stage chip on the All tab, and a source chip on enquiries you added by hand.
- **Lead detail:**
  - a stage menu that saves on change; "Mark as contacted" is kept for New;
  - "First contacted …" is set once, the first time a lead reaches Contacted, Qualified, Trial, Won or Lost (never for Spam or Test);
  - **deal value** (whole rupees, typed as "1,50,000" or "150000"), shown only for Won and saved on Enter or when you click away. Only Won leads count in the total.
- **Delete for good:** only from Lost, Spam, Test or Archived. (Changed on 1 December: now from any stage, see below.)
- **A sent brief comes back:** if you closed a half-finished brief as Lost or Archived and the person then sends it, it returns to New.
- **CSV export:** "stage" replaces "status", and source, contacted_at and won_inr are added at the end.
- **Older tools still work:** \`pnpm leads --status\` and an older admin tab keep working, because the old status is written in step with the stage.
- **Archive and delete (added 1 December, after your message):**
  - **Archive** works from any stage and keeps the first-contacted date, the deal value and the note. **Unarchive** moves an enquiry back to Contacted if it was ever contacted, otherwise to New. "All" now leaves archived enquiries out, and Archived has its own tab.
  - **Delete** works from any stage, after a confirm. It can't be undone, and it doesn't delete a copy already emailed to you through OpnForm.
  - **Select** above the list adds a checkbox to each row. Archive (Unarchive on the Archived tab), Delete and Cancel then act on the ones you picked.
  - **The Stage menu's arrow** now has clear space: it sits 12 px in from the edge, and the longest stage name never runs under it.

### 5.2 Add enquiry (answer 24)

- An **"Add enquiry"** button opens a side sheet for leads that came by WhatsApp, phone, email or another route.
- **Fields:** source, kind, name, email, phone, brand, service, message, note, stage, deal value and when it came in.
- **Rules:** it needs at least a name, brand, email or phone, and the date can't be in the future.
- **Rate limit:** hand-added enquiries never count toward the form's limit.

### 5.3 Daily clean-up (answer 24)

- A new daily job runs at 03:17 UTC (08:47 IST).
- **Deletes:** half-finished briefs 180 days after their last save, if they were never touched. "Never touched" means:
  - the brief came from the form;
  - it is still New;
  - it was never contacted;
  - it has no note and no deal value.
- **Repairs:** the stage of any lead an older version of the site moved (for the gap between migrating and deploying, or after a rollback).
- **Logs:** counts only, never a lead's text. Running it twice is safe.

### 5.4 Contact form limit (answer 25)

- **Before:** autosaved drafts counted toward the limit, so a real send could be blocked.
- **After:** only **sent** briefs count, 5 per hour per connection (by hashed IP). Pressing Send again on a brief that's already sent doesn't count.
- **Drafts:** they have their own flood guard (20 new drafts per hour per connection), and it never blocks a send.

### 5.5 Reports page (this page)

- /admin/reports lists the reports, newest first. Reports with the same date sort by title.
- Each report has a contents list (sticky on wide screens, folded on phones) and a read time.
- Reports are bundled into the Worker and served only to a signed-in admin. No report text reaches the public site.
- **Seeded with:** "Growth audit and backlog (2026-11-30)" and "Growth wave 1 deploy notes", plus this report.

### 5.6 Email alerts (added later in this round)

- **What it does:** each completed enquiry is saved as before, then relayed to your private OpnForm form, which emails it to you. Drafts, the hidden anti-bot field and a second press of Send are never sent. If OpnForm is down, nothing breaks.
- **Enquiries screen:** a closed "Email alerts" section shows On, Paused or Not set up, with a **Send test** button.
- **Off until you set it up:** it needs two secrets, OPNFORM_FORM and OPNFORM_TOKEN. The steps are in the "Email alerts setup (OpnForm)" report.

## 6. Sources and stats added

All were opened and quoted on 30 November 2026, and are recorded in CLAIMS.md sections 9 and 10. On the site, each is cited by name with a link. Each is framed as general research, never as a promise about our videos.

### 6.1 Stats on the site

| Figure | Where | What the source says | Source |
|---|---|---|---|
| 88% | /why-voxpop | "88% of global respondents trust recommendations from people they know more than any other channel." (online survey, September 2021, over 40,000 people) | Nielsen, Trust in Advertising 2021: https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/ |
| 1.7 seconds | /why-voxpop and /how-we-work | "people spend, on average, 1.7 seconds with a piece of content on mobile compared to 2.5 seconds on desktop" | Facebook IQ, April 2016: https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative |
| AI ads | /why-voxpop | "Consumers intuitively identified most of the AI-generated ads"; seen as more "annoying", "boring" and "confusing"; "weaker memory activation in the brain" (over 2,000 people; EEG for about 150) | NielsenIQ, December 2024: https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/ |
| Up to 89% | /why-voxpop | "when creative is strong, it's the overwhelming driver of in-market success"; "up to 80% for traditional TV and 89% for digital advertising" | Nielsen, October 2017: https://www.nielsen.com/insights/2017/perspectives-want-a-successful-ad-get-creative/ |

**Removed after review:** a Canva figure ("78% would rather see ads made by people") was replaced by the 1.7 seconds card. We could only read it in a news report, and its wording matched the competitor's.

### 6.2 Market prices on /pricing (no firm named on the site)

| Range on the site | Sources (checked 30 November 2026) |
|---|---|
| Other vox pop studios: about ₹10,600 to ₹18,000 a video | https://digistreetmedia.com/vox-pop-videos/ ("₹85,000 plus GST per shoot day, 8 videos") and https://clutch.co/profile/thumbstoppers ("Rs 13,000 to Rs 17,000-18,000 per video") |
| Agencies making UGC videos: about ₹7,000 to ₹15,000 a video | https://digistreetmedia.com/services/ugc-video-agency/ (5 videos ₹75,000, 10 ₹90,000, 20 ₹1,60,000, ex-GST) and https://ugccontent.in/services/ugc-content-and-ads ("Standard UGC video ₹7,000 / video") |
| UGC creators: about ₹800 to ₹25,000 a video, often 30 to 50% more to run as an ad | https://identitykit.in/blog/ugc-pricing-india-2026 ("₹800–₹2,500/video" up to "₹10,000–₹25,000+/video"; paid-ad usage "+30–50% of base rate") |

Re-check these before quoting them again. Delete a row as soon as its source stops saying it.

### 6.3 Blog sources

The 7 replacement sources are listed in section 3.15. Each one opened in a browser on 30 November 2026 with a title that matches the cited work.

### 6.4 About page sources

- Our own Terms: "managed and owned by BrandingBum, a proprietorship of Shubham Aggarwal, based in Bengaluru".
- https://brandingbum.com/ ("personal branding, content strategy, and voxpop marketing"; it links to Kreators.Army).
- BrandingBum's 2021 site, archived: https://web.archive.org/web/20211027035427/https://brandingbum.com/ (a brand and web design studio).
- BrandingBum's Contra profile and posts: https://contra.com/brandingbum ("Brand Strategist", Bengaluru).
- https://kreators.app/ (its footer reads "Built ... in India by BrandingBum"; it describes itself as a daily planner).
- Kreators.Agency:
  - the old Framer site at https://kreators.framer.media/ uses the name;
  - https://kreators.work/ lists roles under "Kreators.Agency";
  - the Instagram handle the site linked before this round was @kreatorsdotagency (it isn't live; the site now links kreators.army).

### 6.5 Not used (could not be verified)

- "56 to 70% of performance comes from creative" (we use Nielsen's figure instead).
- "47% of value in the first 3 seconds".
- "2.3x brand lift from creator ads".
- "Reels are 50% of Instagram time".
- Every hook-rate and hold-rate multiple from the competitor's own report.
- All of the competitor's client results.

## 7. Checks run and results

### 7.1 Builders (each checked their own part)

- **Copy and facts (B1):**
  - typecheck clean, build OK, copy-lint clean;
  - contact flow 88/88;
  - reading ease: every non-legal page scores 76 or more;
  - 26 screenshots reviewed at 390 and 1440 px.
- **New pages and markup (B2):**
  - page checks on about, the case studies, home, pricing and a post: one H1, the right canonical, valid JSON-LD, the share card, a sitemap line, no MEGA address, no competitor name;
  - video markup tests pass;
  - smoke 16/16;
  - API tests 224/224;
  - the migration test: the first run changed 131 rows, the second changed 0.
- **Admin and API (B3):**
  - API tests 224/224 and shared tests 225/225;
  - admin flow 29/29 on a local server with a fresh database: reports locked without a session, 5 sends then the 6th refused, stage moves, deal value, Add enquiry, no sideways scroll on phones;
  - clean-up job 7/7: only the 200-day-old untouched draft was deleted.
- **Blog (B4):**
  - blog checker 22/22;
  - all 7 new sources open (status 200).
- **Phones (B5):**
  - smoke 8/8, theme 32/32, sizes 8/8, scene 15/15;
  - own flow 74/78. The 4 failures were already there before this round (section 9).

### 7.2 Integration gate (all parts together)

| Check | Result |
|---|---|
| Typecheck: web, API, shared | All clean |
| Tests | shared 225/225, API 224/224 (every migration, 0001 to 0011, applied by the suite) |
| Build | OK: 22 posts and 67 other pages, 94 files |
| copy-lint, size budget, blog checker | Clean; within budget (first load 718.8 kB); 22/22 |
| Static check of every page | Pass: 88 sitemap addresses; unique titles and descriptions; one H1; valid JSON-LD; share card on all 89 pages; no competitor name anywhere |
| Local Worker checks (fresh database) | 41/41: new pages 200; unknown case study 404; admin pages noindex and no-store; admin API 401 without a session; no report text leaks |
| Smoke: 54 routes x 2 widths x light and dark | 216/216 |
| Flows | contact 93/93, library 248/248, player 33/33, theme 32/32, street sizes 8/8, hover 18/18, pause 82 pass and 0 fail, scene 15/15, admin 231 pass and 0 fail (1 skipped), Reports and lead stages 30/30 |
| Screenshots | 16 reviewed; no regressions, console errors or sideways scroll |

**Gate fixes:**
- No site code needed a fix.
- Four harness expectations were updated for intended changes: routes, the admin enquiries section, a video-player check and the library lead.
- The blog source replacements were added to CLAIMS.md.

### 7.3 Claims review and fixes

A reviewer re-checked every claim and compared our pages with 46 of the competitor's pages, word sequence by word sequence.

- **Overlap:** no marketing page shares more than 5 words in a row with them.
- **Facts:** prices, trial, pilot, refunds, reply time, city, languages and exclusions match everywhere.
- **Links:** every internal link resolves.
- **Reading ease:** every marketing page scores 73 or more.

The reviewer found 6 must-fix items. All are fixed:

| Item | Fix |
|---|---|
| M1. The /founders story panel followed the competitor's founder story beats | Rewritten with our own beats (The problem / Their answers / The product), retitled "How a founder video runs" |
| M2. Case studies said usage rights passed "under our standard terms" | Line removed: we have no data on each brand's contract |
| M3. The blog said the trial was free "for most brands" while the site said free | The blog now says "No." and "It's free" too. Your follow-up settled it: free unless we agree otherwise in writing (section 10) |
| M4. The Canva 78% card had no primary source we could open | Replaced by the Facebook IQ 1.7 seconds card |
| M5. About's consent link label suggested we use signed releases | Relabelled "How consent works for street interviews in India" |
| M6. The NielsenIQ card said more than the source | Now: "were spotted by most viewers, who found them more annoying, boring and confusing than other ads. Brain scans showed weaker memory activity, too." |

Of 13 smaller items, 9 are fixed:
- the /why-kreators lead and the Events sentence (both echoed the competitor);
- the market block's lead;
- Kreators.Agency shown once on About;
- a Terms link on the trial-video answer;
- fuller llms.txt facts;
- "No two street answers are the same.";
- "Is there a retainer?";
- stale code comments, and an unused label.

The rest are yours to decide, or need no action.

After the fixes:
- typecheck clean, build OK, copy-lint clean;
- static check pass;
- smoke 68/68 on the 17 changed pages;
- reading ease 77 or more on every changed page.

### 7.4 This report

This report was added after the gate, and updated after your follow-up answers. These checks were run with it in place:

- API typecheck: clean.
- Web typecheck: clean (first version; the follow-up gate ran it again, section 10.4).
- API tests: 224/224, including the reports tests. They check that each report starts with a title, has a valid date and slug, has no table row wider or narrower than its header, and carries no secret-looking value.
- Shared tests: 225/225 (re-run by the follow-up gate).
- The report's 29 tables were also checked row by row: every row is as wide as its header.
- A scan found no competitor name and no MEGA link or key in the report.
- The report steps changed no site page. The site checks for the follow-up are in section 10.4.

## 8. Deploy steps

The full checklist is in .work/growth2/DEPLOY.txt. In short, from the repo root, logged in to Cloudflare (\`pnpm cf:whoami\`):

**1. Before you deploy:** the "Before deploy" items in section 1: say yes to the commit (beta V1.7), the brands' OK, read /about, the two lines and the unanswered stats.

**2. Record a restore point** (write the bookmark down):

\`\`\`sh
pnpm --filter @kreators/api exec wrangler d1 time-travel info kreators-army
# optional full backup (keep it out of git; it holds enquiries):
pnpm --filter @kreators/api exec wrangler d1 export kreators-army --remote --output ./d1-backup-2026-11-30.sql
\`\`\`

**3. Apply both migrations BEFORE the deploy.** The new Worker reads the columns that 0010 adds. Without them, Enquiries and the form's limit break. Expect exactly two pending: 0010_lead_pipeline.sql, then 0011_library_tidy.sql.

\`\`\`sh
pnpm --filter @kreators/api exec wrangler d1 migrations list kreators-army --remote
pnpm db:migrate
pnpm --filter @kreators/api exec wrangler d1 migrations list kreators-army --remote   # nothing pending
pnpm --filter @kreators/api exec wrangler d1 execute kreators-army --remote --command "SELECT stage, COUNT(*) FROM leads GROUP BY stage"
pnpm --filter @kreators/api exec wrangler d1 execute kreators-army --remote --command "SELECT COUNT(*) FROM videos WHERE brand = 'Rode Mic' OR title LIKE 'Guess the Price V0%'"   # 0
\`\`\`

**4. Deploy straight away:** \`pnpm deploy\`. This also registers the daily job ("17 3 * * *"). Check it in the dashboard: Workers, kreators-army, Settings, Triggers. No new secret, variable or binding is needed. The email alerts use two secrets of their own, only when you turn them on: see the "Email alerts setup (OpnForm)" report.

**5. After deploy, spot checks:**

\`\`\`sh
S=https://kreators.army
for p in /about /case-studies /case-studies/circlestore /faq/can-i-get-a-refund /faq/where-do-you-shoot; do curl -s -o /dev/null -w "%{http_code} $p\\n" $S$p; done   # all 200
curl -s -o /dev/null -w "%{http_code}\\n" $S/case-studies/nope        # 404
curl -s $S/sitemap.xml | grep -o '<loc>' | wc -l                     # 88
curl -s -o /dev/null -w "%{http_code} %{content_type}\\n" $S/og-card.png   # 200 image/png
curl -s $S/faq | grep -o '"@type":"Question"' | wc -l                # 41
curl -s $S/contact | grep -c '48 to 72 hours'                        # 1 or more
# follow-up answers
curl -s $S/faq/is-there-a-retainer | grep -c '3 months minimum, paid monthly'   # 1 or more
curl -s $S/ | grep -c '5/5'                                          # 0
curl -s $S/ | grep -c '500+ Creators'                                # 0
curl -s $S/ | grep -o '<dt>[^<]*</dt><dd class="proof-figure">[^<]*'   # Views 100M+, Short videos made 500+, Hours of footage shot 100+
curl -s $S/legal/privacy | grep -o 'stored with MEGA'                # printed once
curl -s $S/ | grep -c 'https://www.instagram.com/kreators.army'      # 1 or more
curl -s $S/ | grep -c 'kreatorsdotagency'                            # 0
curl -s $S/contact | grep -c 'For a faster reply'                    # 1
curl -s -o /dev/null -w "%{http_code}\\n" $S/api/admin/reports        # 401
curl -s -o /dev/null -w "%{http_code}\\n" $S/api/admin/leads          # 401
\`\`\`

- [ ] In a browser: sign in to /admin. Check that Enquiries shows the stage tabs, and that old leads sit in New, Contacted or Archived as before. Change one lead's stage and check the toast. Open "Add enquiry", then cancel or add a real WhatsApp lead.
- [ ] /admin/reports lists four reports, including this one and "Email alerts setup (OpnForm)".
- [ ] Don't test the form limit on the live site: each test send is a real enquiry.
- [ ] Share a link in WhatsApp or LinkedIn's Post Inspector, and check the new card shows.
- [ ] /video-library shows "Rode" and the "Guess the Price, Part n" titles within about 2 minutes.
- [ ] The day after: the logs show "lead housekeeping: N partial lead(s) deleted, M stage(s) repaired".

**Answer 26 check (read-only):**

\`\`\`sh
pnpm --filter @kreators/api exec wrangler d1 execute kreators-army --remote --command "SELECT id, title, file_ref FROM videos WHERE file_ref LIKE '/media/%.mp4'"
\`\`\`

**Rollback:**
- **Site and Worker:** run \`pnpm --filter @kreators/api exec wrangler rollback\`, or redeploy commit 858a356. The old Worker works on the migrated database. Its daily trigger stays registered but does nothing useful, so remove it in the dashboard or leave it.
- **0010:** needs no rollback. Don't drop the columns.
- **0011:** change single rows back in /admin. A full Time Travel restore to the bookmark also removes every enquiry and edit made after it, so prefer fixing rows one by one.

## 9. Open questions and risks

1. **"Pilot month": answered.** You wrote "its always a retainer after pilot 3 months minimum" and "3 months paid monthly the pricing is exclusive of any taxes and as per the pricing page".
   - The pilot is still "a month to check we're a good fit. It isn't a retainer contract."
   - Every pilot line is now followed by "If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra." "Is there a retainer?" now opens "Yes. Work after the pilot is always on a retainer". "No retainer" is gone everywhere (section 10).
   - No notice period, renewal rule or discount was added, because you didn't give one.
2. **Are all trials free? Answered:** "trials are free unless stated otherwise". Every direct answer on the trial's cost, including Terms section 3, now says the trial is free unless we agree otherwise in writing before it starts.
3. **Hero proof figures: mostly answered.** "100M+ Views" stays ("100m plus is fine"). "5/5 (440)" and "500+ Creators" were not true, so both are gone from the whole site. The row now adds "500+ Short videos made" and "100+ Hours of footage shot". **Still open:** "250K+ Followers", "280% Engagement", the testimonial metric headlines and the team stats ("10+", "100+", "99%"). They are crawlable page text. If they can't be backed up, they are now the site's biggest trust risk.
4. **Privacy page: answered and fixed** ("7 is fine"). The Videos paragraph now says what the code does: most videos are stored with MEGA, the visitor's browser fetches the encrypted file from MEGA's servers and decrypts it, and MEGA receives the IP address under its own privacy policy (linked). Posters, preview clips and site files come from this website.
5. **Two inferred lines: still open.** You asked "what are these lines?". They are sentences we wrote from what we saw, not ones you gave us. Both are unchanged until you decide (section 1):
   - "Apps and services can work too, when the question is about the problem you solve." (based on CircleStore);
   - "If your shoot needs any of these, we agree it with you before the shoot." (under the Not-included items).
6. **Case studies name real clients: still open.** CircleStore, Hackdaily, Waxys, BreadBerry and Clotrio are named without their written OK on file. Hackdaily is settled: "hackdaily was a paying client". It is now also in "Trusted by".
7. **FyndFlow and BrandingBum: answered** ("my own brands so skip them from this list"). Both are out of "Trusted by", and neither is shown as a client in any logo strip, client list, llms.txt or search markup. They stay where they are honestly yours: About, the footer owner line, Terms, library videos, the hero poster and blog examples of videos we made.
8. **kreators.agency still goes to the old Framer site.** Instagram is answered: the site now links instagram.com/kreators.army. Until kreators.agency moves too, search engines and AI tools may keep seeing two businesses.
9. **No video markup yet.** It switches on only when a video has a YouTube link in caseStudies.ts. A link added only in /admin won't reach it, because pages are built ahead of time. The channel is BrandingBum's (youtube.com/@brandingbum), so send us the links as videos go up.
10. **The 9 unused videos (about 78 MB) are still in the bundle.** They are removed after your read-only check, once the test files move.
11. **Market price ranges age.** They are dated "checked in November 2026". Re-check them before they're quoted again, and delete a row if its source changes.
12. **Facebook IQ's 1.7 seconds is from 2016.** The page states the year. Replace it if a newer primary source appears.
13. **Phones:**
    - Home is 12.6 screens, above the ~11 target;
    - two FAQ chat links on Home ("Read the full answer", "All questions") are 43 px tall, just under the 44 px guideline;
    - the inline "Read the case studies" link on How we work sits in a caption.

    All three were there before this round, or are not blocking.
14. **Internal notes: done.** CLAIMS.md now records that the Canva 78% (C01) is no longer used, that the 1.7 seconds (N06) is also on /why-voxpop, and the new NielsenIQ (N03) wording.
15. **Report order: done.** Reports from the same day now list newest round first, so this report shows at the top.
16. **Lead email alerts: built later in this round.** You first said "no need for alerts yet", and the faster-reply line points people to email or WhatsApp. Email alerts were then built anyway: each sent enquiry is relayed to a private OpnForm form, which emails you. They stay off until you set them up: see the "Email alerts setup (OpnForm)" report.
17. **LinkedIn and Instagram can't be checked by a bot.** linkedin.com/company/brandingbum answers 403 and instagram.com/kreators.army answers an error to a plain request. youtube.com/@brandingbum is live. Open the first two once yourself (section 1).
18. **Delivery dates for retainer batches.** The site says "Delivery guarantee terms are in the pilot agreement". That is true for the pilot. You haven't said what sets them for retainer batches, so nothing was changed.
19. **Retainer price at signing.** Terms section 5 says the price in your signed agreement applies. Section 6 says retainer months are billed at the pricing-page prices. These fit together, because the signed agreement comes first. Change it only if you want the retainer price fixed when you sign.
20. **About calls you "he".** That copy came with the About page earlier in this round. Say if you'd like other words.
21. **Test tools changed (internal).** The page checker now expects the kreators.army Instagram link. The smoke test lets /legal/privacy name MEGA. The contact flow uses the same exemption for links inside a sentence as the rest of the test tools. The originals are kept in .work/growth2/build/g7/harness-orig/ and f7/harness-orig/.
22. **One test is flaky (internal).** The library flow's "no match" check at 390 px fails now and then when it runs after 1440 px in the same run. It passes on its own (145/145). It failed the same way before the follow-up, and it isn't a site problem.

## 10. Follow-up answers (30 November)

You sent two short follow-up messages after reading the first version of this report. Everything below ships in the same release as the rest of it. Sections 1 to 9 above already show the final wording.

### 10.1 Your answers, word for word

**First message**

- "trials are free unless stated otherwise"
- "its always a retainer after pilot 3 months minimum"
- "what are these lines?" (the two lines we inferred)
- "hackdaily was a paying client"
- "fyndflow and brandingbum are my own brands so skip them from this list" (the hero's "Trusted by" list)

**Second message**

- "100m plus is fine"
- "5/5 440 is not true instead say more than 500 short videos created"
- "more than 100hours of footage created"
- "500+ creators is not true"
- "7 is fine" (yes, correct the privacy page)
- "3 months paid monthly the pricing is exclusive of any taxes and as per the pricing page" (the retainer)
- "email or whatsapp on 9019171505 for faster response no need for alerts yet"
- "social account at kreatorsdotagency is not live rename to kreators.army"
- "linkedin page is brandingbum and youtube is same, rest i will do"

### 10.2 What we did with each

| Your answer | What we did | Left for you |
|---|---|---|
| "trials are free unless stated otherwise" | Every direct answer on the trial's cost now says "free unless we agree otherwise in writing": 3 FAQ answers, Terms section 3, llms.txt, the glossary's Trial definition, the cost post's two trial answers, the /trial search description and "Free, and short" card, the /contact lead and step 2, and About's trial step. "Free trial" in buttons, leads and about 30 blog calls to action stays. "In writing before it starts" is never followed by a second "in writing before we start". | Nothing. |
| "its always a retainer after pilot 3 months minimum" and "3 months paid monthly the pricing is exclusive of any taxes and as per the pricing page" | One shared sentence follows every pilot line: "If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra." On /pricing it says "at the package prices on this page". "No retainer", "one package at a time", "not per month" and "no monthly plan" are gone. Usage-rights lines say "your signed agreement" instead of "the pilot agreement". No notice period, renewal rule or discount was added. | Say what sets delivery dates for retainer batches. Optional: fix the retainer price at signing (section 9). |
| "what are these lines?" | Nothing changed. Section 1 says what they are and where they sit. | Keep, change or remove them. |
| "hackdaily was a paying client" | Hackdaily joins "Trusted by", second after CircleStore. | Its OK for the case study, as for the other four brands. |
| "fyndflow and brandingbum are my own brands so skip them from this list" | "Trusted by" is now CircleStore, Hackdaily, Waxys, Rode, Ansh Mehra and 8Club. Neither of your brands is shown as a client anywhere. | Nothing. |
| "100m plus is fine" | "100M+ Views" stays. | Nothing. |
| "5/5 440 is not true instead say more than 500 short videos created" | "★ 5/5 (440)" is gone. "500+ Short videos made" takes its place. | Nothing. |
| "more than 100hours of footage created" | New: "100+ Hours of footage shot". | Nothing. |
| "500+ creators is not true" | "500+ Creators" is gone. Neither old claim is left anywhere on the site, in the search markup or in llms.txt. | Nothing. |
| "7 is fine" | The privacy page's Videos paragraph now says what the code does (section 3.13). Updated date: 30 November 2026. | Nothing. |
| "email or whatsapp on 9019171505 for faster response no need for alerts yet" | Next to every reply time: "For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505." On pages, the email opens a mail app and the number opens WhatsApp in a new tab. It is built from the site's one email and phone setting, so it can't drift. Email alerts were built later in this round (a relay to OpnForm). They stay off until you set them up: see the "Email alerts setup (OpnForm)" report. | Optional: set up the email alerts (section 1). |
| "social account at kreatorsdotagency is not live rename to kreators.army" | Every Instagram link now goes to instagram.com/kreators.army. | Make the handle live, then open the link once. |
| "linkedin page is brandingbum and youtube is same, rest i will do" | LinkedIn links linkedin.com/company/brandingbum. A new YouTube icon links youtube.com/@brandingbum (footer and /contact). In the search markup both sit on BrandingBum, the parent. Your own Person keeps linkedin.com/in/brandingbum and X. X is unchanged. | Open the LinkedIn link once (a bot gets 403). |

### 10.3 Page by page: the key sentences

"Before" here is the first version of this report.

| Where | Before | After |
|---|---|---|
| Home hero proof row | 100M+ Views · 500+ Creators · ★ 5/5 (440) · Trusted by brands (with FyndFlow and BrandingBum) | 100M+ Views · 500+ Short videos made · 100+ Hours of footage shot · Trusted by brands (CircleStore, Hackdaily, Waxys, Rode, Ansh Mehra, 8Club). Desktop: the three figures on one line, the brands below. Phones: a 2 by 2 grid with all six rings. |
| Home and /why-kreators, "Prepay and plan" | ...not a retainer. Then we lock the goal, products and must-haves. | ...not a retainer. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. Before each shoot, we lock the goal, products and must-haves. |
| Home and /pricing headings | Pay per batch, not per month / Priced per package, not per month | Priced per batch, paid up front / Priced per package, paid up front |
| /pricing payment box | The pilot line ends the box | Adds: If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the package prices on this page. Taxes are extra. |
| /pricing and /trial quiet lines | Questions about pricing? Message us on WhatsApp. ... / Prefer WhatsApp? Message us. ... | ...We usually reply within 48 to 72 hours. For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. |
| /trial card "Free, and short" | ...The trial is free. | ...The trial is free unless we agree otherwise in writing before it starts. |
| /trial pilot step | ...There are no refunds. | ...There are no refunds. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. |
| /contact lead | ...The trial is free, and we usually reply within 48 to 72 hours. | ...The trial is free unless we agree otherwise, and we usually reply within 48 to 72 hours. |
| /contact and both thank-you screens | You can also reach us at [email] or [WhatsApp] / call [number]. (thank-you screens only) | For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. (new on /contact; replaces the old line on the thank-you screens) |
| FAQ "Is the trial free?" | Yes. The trial is free, and most trials are 1 to 3 videos. ... We confirm the scope in writing before we start, ... | Yes. The trial is free unless we agree otherwise in writing before it starts. Most trials are 1 to 3 videos, usually ready in 7 to 14 days. We confirm the scope in writing too, ... |
| FAQ "Is there a retainer?" | No retainer. You buy one package at a time, for one brand. ... | Yes. Work after the pilot is always on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra. ... |
| FAQ "Is it a monthly plan?" | No. You pay per package: ... | After the pilot, yes. ... |
| FAQ "Can we order more videos later?" | Yes. Book another package for the same brand. Beyond 20 videos, add blocks of 5 at ₹35,000 a block. | Yes. If we carry on after the pilot, it's on a retainer: ... Need more than 20 videos in one batch? Add blocks of 5 at ₹35,000 a block. |
| FAQ "How does payment work?" | ...Delivery guarantee terms are in the pilot agreement. | The same, then the retainer sentence. |
| FAQ "How soon will you reply?" | ...You can also reach us on WhatsApp or by phone. | ...For a faster reply, email kreatorsarmy@gmail.com or WhatsApp +91 90191 71505. |
| Terms 3 | Trials are free, and most are 1 to 3 videos. We confirm the scope in writing before we start. | Trials are free unless we agree otherwise in writing before the trial starts. Most are 1 to 3 videos, and we confirm the scope in writing too. |
| Terms 6 | ...it isn't a retainer contract. | ...it isn't a retainer contract. Work after the pilot continues under a retainer agreement with a minimum term of 3 months, billed monthly at the prices on our pricing page, excluding taxes. |
| Terms 7 | ...on the terms of the pilot engagement agreement. | ...on the terms of the engagement agreement we sign. |
| Privacy, Videos | Videos on this site are streamed from our own server. ... | Most videos on this site are stored with MEGA (mega.io), a cloud storage service. ... (full text in section 3.13) |
| Legal pages and thank-you screens | Links looked like plain text (or showed by weight only) | Links are underlined |
| About | Reply time: 48 to 72 hours. Step "Pick a package": ...GST is extra. ... It isn't a retainer contract. | Reply time adds the faster-reply line. The package step drops "GST is extra." and ends with the retainer sentence. The trial step carries the qualifier. |
| Footer and /contact socials | Instagram (@kreatorsdotagency), LinkedIn (linkedin.com/in/brandingbum), X | Instagram (kreators.army), LinkedIn (company/brandingbum), X, YouTube (@brandingbum) |
| llms.txt | "- The trial: The trial is free. ..."; no retainer line; "- Reply time: We usually reply within 48 to 72 hours." | "- The trial: The trial is free unless we agree otherwise in writing before it starts. ..."; "- The retainer: If we carry on after the pilot, ..."; "- Reply time: ... For a faster reply, email ... or WhatsApp ..." |
| Search markup | Kreators.Army sameAs instagram.com/kreatorsdotagency | Kreators.Army sameAs instagram.com/kreators.army; BrandingBum sameAs the LinkedIn company page and the YouTube channel |
| Blog (8 posts) | See section 3.15 | Retainer lines in 5 posts, the trial-cost qualifier in 2, usage rights "your signed agreement" in 5 |

### 10.4 Checks run

Each message went through a builder, a reviewer, then one gate and one fixer for both.

| Step | Checks | Result |
|---|---|---|
| Builder, first message | Web typecheck, build, copy-lint, page checker, size budget, blog checker (4 posts), text searches, screenshots at 390 and 1440 | All pass |
| Reviewer, first message | Whole-site text compared with the first version; FAQ answers on 3 surfaces; old phrases searched | 1 must-fix: the cost post's "Our package fees don't change with the batch number" read as a retainer price you hadn't given. Your second message settled it: retainer batches use the pricing-page prices, so the line is true and stays. 10 polish items, applied in the next step. |
| Builder, second message | Web typecheck, build, copy-lint, page checker, size budget, blog checker (7 posts), text searches, proof-row screenshots at 1440, 1024, 768, 390 and 360, light and dark | All pass. Fixed after looking: the WhatsApp number split after "+91" in About's narrow card. |
| Reviewer, second message | Text compared with the last review; FAQ answers identical on 3 surfaces (41/41); privacy text checked line by line against the player code; proof row at 15 widths from 1440 to 320, light and dark | Pass, no must-fix. 12 polish items. |
| Gate | Typecheck (web, API, shared); tests: shared 225/225, API 224/224; build; size budget; copy-lint; page checker (89 pages, unique titles and descriptions); blog checker 22/22; smoke on 23 routes at 1440 and 390, light and dark; flows: contact 93/93, theme 32/32, pause 25/25, library 247 of 248; screenshots, including 1100 px | 1 must-fix: the new links on the legal pages couldn't be seen. The library miss is a known flaky check (section 9, item 22). Two test expectations were updated for intended changes (section 9, item 21). |
| Fixer | Underlined the legal-page links (17.7:1 contrast) and the thank-you links; applied 10 polish items. Then web typecheck, build, copy-lint, page checker, size budget, blog checker, smoke 40/40 on 10 changed routes, contact flow 93/93, screenshots | All pass |
| This report | API typecheck and API tests with the updated report in place | Typecheck clean. Tests 224/224 (17 files), including the reports tests (every table row as wide as its header, no secret-looking value). |

Text searches over the final build found none of these: "500+ Creators", "5/5 (440)", "kreatorsdotagency", "our own server", "streamed from", "No retainer", "one package at a time", "not per month", "terms of the pilot agreement", or any rating markup. "5/5" appears only as blog slide counters (slide 5 of 5), and "(440)" only inside React's own code. The two undecided lines, the prices, the unanswered stats and the security headers are unchanged.

### 10.5 Left as they were, on purpose

- The two lines you're still deciding on.
- Prices and packages.
- "250K+ Followers", "280% Engagement", the team stats and the testimonial metric headlines.
- "Free trial" in buttons, leads and blog calls to action.
- Lines that say delivery terms are in the pilot agreement (section 9, item 18).
- The cost post's "Our package fees don't change with the batch number. They change with the batch size." It is now true for retainer batches too.
- /numbers: its fixed six-cell layout has no simple place for the two new figures.
- "formerly Kreators.Agency" on About, and X (x.com/brandingbum).
- The security headers.

## Appendix: files changed

All paths are from the repo root. "+/-" is lines added and removed, against commit 858a356, including the follow-up. "Follow-up" means the builders, fixer and gate of section 10.

| File | What changed | By | +/- |
|---|---|---|---|
| apps/web/src/lib/content.ts | FACTS (with the retainer and faster-reply facts), NOT_INCLUDED, TRIAL_TERMS_HREF, CONSENT_GUIDE; footer ask, journey and pilot steps, package lines, includes, rules, late-payment box; 16 new and 9 rewritten FAQs; Home, pricing and format FAQ lists; format copy; menus; follow-up: SITE.rating removed, new OUTPUT figures, BRANDS without your own brands, SOCIALS and FOUNDER_PROFILES | B1, B2 (menus), fix, follow-up | +241 -46 |
| apps/web/src/site/Home.tsx | Search description | B1 | +1 -1 |
| apps/web/src/site/home/Hero.tsx | Hero lead with price and free trial; follow-up: proof row (100M+ Views, 500+ Short videos made, 100+ Hours of footage shot), star and old figures removed | B1, follow-up | +16 -18 |
| apps/web/src/site/home/Work.tsx | Lead; phone rail, hidden duplicate button | B1, B5 | +10 -11 |
| apps/web/src/site/home/WhyUs.tsx | Lead and body copy | B1, fix | +5 -2 |
| apps/web/src/site/home/Platforms.tsx | Phone swipe rail | B5 | +8 -3 |
| apps/web/src/site/home/Process.tsx | "From trial to batch" lead; phone rail | B1, B5 | +2 -2 |
| apps/web/src/site/home/Interaction.tsx | Section lead | B1 | +1 -1 |
| apps/web/src/site/home/Pricing.tsx | Lead, Not-included and real-people lines, tap-to-open includes, unused label removed; follow-up: heading "Priced per batch, paid up front" | B1, B5, fix, follow-up | +21 -5 |
| apps/web/src/site/home/phone.tsx (new) | Tap-to-open block and swipe-rail helpers for phones | B5 | 64 lines |
| apps/web/src/site/pages/Pricing.tsx | Promises, Not included, market block, refunds and pilot, description, lead; follow-up: retainer line, faster-reply line (replaces the WhatsApp line), heading | B1, fix, follow-up | +100 -6 |
| apps/web/src/site/pages/Trial.tsx | Free trial copy, short rules and Terms link, cards, description; follow-up: trial qualifier, faster-reply line, description | B1, follow-up | +29 -15 |
| apps/web/src/site/pages/Contact.tsx | Reply time, free trial, next steps, description; follow-up: trial qualifier, faster-reply line, YouTube icon | B1, follow-up | +18 -7 |
| apps/web/src/site/pages/FaqPage.tsx | Description, reply line; follow-up: faster-reply line | B1, follow-up | +9 -23 |
| apps/web/src/site/pages/FaqAnswer.tsx | Terms link on the trial-video answer page; follow-up: email, WhatsApp and pricing-page links in answers | fix, follow-up | +12 -2 |
| apps/web/src/site/pages/HowWeWork.tsx | Consent and where/languages facts, first two seconds, judging, brief line, case-study link; phone rows and rails | B1, B5 | +92 -23 |
| apps/web/src/site/pages/WhyVoxpop.tsx | Research block, thesis, band heading, cards, title and description | B1, fix | +84 -14 |
| apps/web/src/site/pages/WhyKreators.tsx | Leads, points, title and description, case-study link; follow-up: "your signed agreement" | B1, fix, follow-up | +21 -8 |
| apps/web/src/site/pages/Founders.tsx | Random videos replaced by the story panel and camera panel; deck note | B1, fix | +46 -33 |
| apps/web/src/site/pages/FormatPage.tsx | "Questions about this format"; "Browse video library" button | B1 | +35 -2 |
| apps/web/src/site/pages/Events.tsx | Format FAQ | B1, fix | +3 -1 |
| apps/web/src/site/pages/Retail.tsx | Case-study links, format FAQ | B1 | +19 -1 |
| apps/web/src/site/pages/Numbers.tsx | Two new links | B1 | +13 -0 |
| apps/web/src/site/pages/Testimonials.tsx | Description, case-study link | B1 | +10 -1 |
| apps/web/src/site/pages/Careers.tsx | Bengaluru and languages, anchor role line | B1 | +2 -2 |
| apps/web/src/site/pages/Terms.tsx | Sections 3 to 7, updated date; follow-up: trial qualifier (3), retainer terms (6), "the engagement agreement we sign" (7) | B1, follow-up | +13 -9 |
| apps/web/src/site/pages/Privacy.tsx | Follow-up: the Videos paragraph (MEGA) and the updated date | follow-up | +16 -4 |
| apps/web/src/site/LibraryShell.tsx | Library lead | B1 | +1 -1 |
| apps/web/src/components/ContactForm.tsx | Thank-you screen lines; follow-up: faster-reply line replaces the old contact line | B1, follow-up | +11 -37 |
| apps/web/src/components/FaqItem.tsx | Guide links for new FAQs; Terms link; follow-up: links inside answers | B1, fix, follow-up | +24 -2 |
| apps/web/src/components/FactText.tsx (new) | Follow-up: shows the email, the WhatsApp number and "our pricing page" as links, without changing the words | follow-up | 88 lines |
| apps/web/src/components/Footer.tsx | "Sister brand: Kreators.App"; follow-up: YouTube icon | B1, follow-up | +11 -4 |
| apps/web/src/components/Packages.tsx | "free trial" under the cards | B1 | +1 -1 |
| apps/web/src/styles/pages-f.css (new) | Styles for the new blocks | B1 | 404 lines |
| apps/web/src/styles/home.css | Phone rules for Home; follow-up: the proof row's layout | B5, follow-up | +322 -42 |
| apps/web/src/styles/components.css | Follow-up: styles for the links inside facts | follow-up | +29 -0 |
| apps/web/src/styles/pages-c.css | Follow-up: faster-reply line on /contact, underlined links on the legal pages and the thank-you screens | follow-up | +29 -0 |
| apps/web/src/styles/pages-d.css | Phone rules for How we work | B5 | +82 -0 |
| apps/web/src/styles/footer.css | Stale comment | fix | +1 -1 |
| apps/web/src/site/pages/About.tsx (new) | About us page; follow-up: trial qualifier, retainer sentence, faster-reply line, founder links | B2, fix, follow-up | 245 lines |
| apps/web/src/site/pages/CaseStudies.tsx (new) | Case-studies index | B2 | 74 lines |
| apps/web/src/site/pages/CaseStudy.tsx (new) | One case study | B2, fix | 209 lines |
| apps/web/src/site/pages/caseStudyParts.tsx (new) | Shared brand logo | B2 | 13 lines |
| apps/web/src/lib/caseStudies.ts (new) | The 5 case studies' data, YouTube links (none yet) | B2 | 233 lines |
| apps/web/src/styles/pages-e.css (new) | About and case-study styles; follow-up: the email in About's narrow card | B2, follow-up | 684 lines |
| apps/web/public/og-card.png (new) | 1200 x 630 share card, 121 KB | B2 | image |
| apps/web/index.html | Default share image and card type | B2 | +5 -5 |
| apps/web/src/App.tsx | Routes /about, /case-studies, /case-studies/:slug | B2 | +6 -0 |
| apps/web/src/site/prerender.tsx | Prerender the new pages | B2 | +48 -4 |
| apps/web/src/blog/seo.ts | Organization fields, founder Person, AboutPage, case-study markup, video markup rule, llms.txt facts; follow-up: sameAs split between Kreators.Army and BrandingBum, "The retainer" and faster-reply lines in llms.txt | B2, fix, follow-up | +165 -14 |
| apps/web/src/blog/types.ts | Stale comment | fix | +1 -1 |
| apps/web/src/blog/render/bento.tsx | Stale comment | fix | +1 -1 |
| apps/web/src/blog/posts/*.ts (22 posts) | Sources, trial, pilot, refund and not-included wording; follow-up: retainer, trial-cost and usage-rights lines in 8 posts | B4, fix, follow-up | see 3.15 |
| apps/web/src/blog/posts/*.meta.ts (22) | dateModified 2026-11-30; 6 reading times +1 | B4 | 1 to 2 lines each |
| apps/web/src/admin/AdminApp.tsx | Reports in the admin nav | B3 | +7 -2 |
| apps/web/src/admin/EnquiriesScreen.tsx | Stage tabs, summary, Add enquiry, chips | B3 | +139 -41 |
| apps/web/src/admin/LeadDetail.tsx | Stage menu, deal value, first contacted | B3 | +129 -21 |
| apps/web/src/admin/api.ts | Stage, add-enquiry and reports calls | B3 | +20 -2 |
| apps/web/src/admin/AddEnquiryDialog.tsx (new) | Add enquiry side sheet | B3 | 321 lines |
| apps/web/src/admin/ReportsScreen.tsx (new) | Reports list and reader | B3 | 184 lines |
| apps/web/src/admin/Markdown.tsx (new) | Safe Markdown display for reports | B3 | 191 lines |
| apps/web/src/admin/pipeline.css (new) | Admin styles | B3 | 527 lines |
| packages/shared/src/admin.ts | Lead stage types, report types, Markdown parser | B3 | +602 -2 |
| packages/shared/src/markdown.test.ts (new) | Parser tests | B3 | 129 lines |
| apps/api/migrations/0010_lead_pipeline.sql (new) | Lead stage, contacted_at, won_inr, source | B3 | 29 lines |
| apps/api/migrations/0011_library_tidy.sql (new) | 131 guarded library fixes | B2 | 159 lines |
| apps/api/src/index.ts | Daily scheduled job | B3 | +15 -1 |
| apps/api/src/leadPipeline.ts (new) | Clean-up and stage repair | B3 | 48 lines |
| apps/api/src/routes/admin/index.ts | Reports routes | B3 | +2 -0 |
| apps/api/src/routes/admin/leads.ts | Stages, deal value, Add enquiry, CSV | B3 | +181 -23 |
| apps/api/src/routes/admin/reports.ts (new) | Reports API (admin only) | B3 | 21 lines |
| apps/api/src/routes/contact.ts | Sent-briefs-only limit, draft flood guard | B3 | +49 -27 |
| apps/api/src/reports/ (new folder) | Reports registry and index, the two seeded reports, and this report (growth-wave-2-changes-2026-11-30.ts) | B3, report | new |
| apps/api/scripts/add-report.mjs (new) | Adds a report from a text file | B3 | 77 lines |
| apps/api/wrangler.jsonc | Daily trigger "17 3 * * *" | B3 | +3 -0 |
| apps/api/test/contact.test.ts | New limit tests | B3 | +81 -15 |
| apps/api/test/d1-sqlite.ts | Test database helper | B3 | +14 -2 |
| apps/api/test/leads-pipeline.test.ts (new) | Stage, deal value, Add enquiry, clean-up tests | B3 | 343 lines |
| apps/api/test/reports.test.ts (new) | Reports tests | B3 | 96 lines |
| .work/v2/blog/CLAIMS.md (internal) | Sections 9 and 10, trial rule | B1, gate | internal |
| .work/tools/harness/ copy-lint.cjs, routes.cjs, flows/contact.cjs, ring.cjs, admin.cjs, library.cjs (internal) | Rules and expectations for the new wording, routes and admin | B1, gate | internal |
| .work/tools/harness/smoke.cjs, flows/contact.cjs and .work/growth2/build/gate/static-check.cjs (internal) | Follow-up: privacy may name MEGA; the inline-link exemption; the new Instagram link expected (originals in g7/ and f7/harness-orig/) | follow-up gate, fix | internal |

**Email alerts (added later in this round).** The counts above were taken before this work. New: apps/api/src/alerts.ts (579 lines), apps/api/src/routes/admin/alerts.ts (17 lines), apps/api/test/alerts.test.ts (753 lines) and apps/api/src/reports/email-alerts-setup-2026-11-30.ts (the "Email alerts setup (OpnForm)" report). Also edited: apps/api/src/env.ts, apps/api/src/routes/contact.ts, apps/api/src/routes/admin/index.ts, apps/api/src/reports/registry.ts, packages/shared/src/admin.ts, packages/shared/src/brief.ts, packages/shared/src/brief.test.ts, apps/web/src/components/brief/state.ts (the form shows the same text), apps/web/src/admin/api.ts, apps/web/src/admin/EnquiriesScreen.tsx, apps/web/src/admin/pipeline.css and apps/web/src/site/pages/Privacy.tsx.
`,
};

export default report;
