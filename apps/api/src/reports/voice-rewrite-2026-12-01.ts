// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from REPORT-voice.txt.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: 'voice-rewrite-2026-12-01',
  title: 'Voice rewrite: written for people',
  date: '2026-12-01',
  summary: 'What we rewrote so the site reads like a person wrote it: the voice we took from the two writers and what we left out, 25 lines before and after, the numbers, the 11 posts left for later, what we didn\'t touch, the checks, the deploy steps and 4 questions for you.',
  markdown: `# Voice rewrite: written for people

Written for you on 1 December 2026. You said the site read like AI. This report shows what we rewrote, how the new voice works, what the numbers say and what's still left.

**Nothing is deployed yet.** You committed most of the rewrite as "beta V1.9" at 11:27. The last rewritten posts, the blog checker's fixes and one llms.txt line are still uncommitted. Section 7 has the deploy steps. No database migration is needed.

## 1. What changed and why

- You asked for copy that reads like a person wrote it, in a mix of the styles of two writers you like, and then for the whole site, beyond the blog.
- We rewrote every page, all 59 FAQ answers, page titles and descriptions, the brief and contact form's visible text, the 404 page and the llms.txt prose. We also rewrote 16 of the 27 posts.
- Mid-round you asked us to finish what had started and stop there, to save credits. So 11 posts keep their old wording for now (section 5).
- Facts, prices and locked lines didn't move. Most pages got a little shorter.
- Your other ask is done too. Home shows no live library count and says "See our videos in the library."

## 2. The new voice in plain words

Before we started, an audit of the site found the words were already simple: a reading-ease score of 77 and a school grade of 5.5. It still read as machine-made because of its shapes. It leaned on "X, not Y" lines, slogan pairs and three-word fragments. It used "real" 453 times. It repeated the same facts in contract wording, and every post followed one skeleton. So most of the work went into rhythm, sentence shape and repetition, and much less into vocabulary.

The mix is about 60% teacher and 40% operator. The teacher leads anything you act on: FAQ answers, the form, steps and prices. The operator leads what you skim first: headings, card titles and the opening of each post.

### What we took from Neil Patel's style (the teacher)

- The answer comes first, then the reason.
- Plain words. A term gets explained the first time it shows up.
- "If you..." sentences that meet the reader's situation.
- Steps one at a time, each starting with a verb.
- A study's name sits in the same sentence as its number.
- A limit sits right next to the claim it limits.

### What we took from Pierre Herubel's style (the operator)

- The first line names the reader's situation.
- A firm view, with the reason shown.
- Concrete details where a draft would put an abstraction.
- Short paragraphs with white space.
- Full sentences that keep their verb, so fewer fragments.

### What we left out on purpose

- **Their personal stories.** Both write as "I" about their own work, clients and results. We have no such stories to tell, so we invented none. The site says "we" for the team, only next to facts, and "you" for the reader.
- **Attention tricks.** Lines like "Sound familiar?", "Here's the thing", "The result?" and one-word question paragraphs.
- **Slogan endings.** Two-part slogan closers, and a moral at the end of each section.
- **Buzzwords and idioms.** "Actionable", "move the needle", "secret sauce", "stop the scroll" and stacks of "playbook" or "framework".
- **Loud formatting.** Bold on many phrases, ALL CAPS, arrows and scarcity lines.
- **Their words.** No run of 8 or more words comes from their pages, and none of their catchphrases is used. Their names appear nowhere on the site. This report is internal, so it names them.

The full rules, with the numbers our checker uses, are in .work/voice/STYLE-GUIDE.txt.

## 3. 25 lines, before and after

| Where | Before | After |
|---|---|---|
| Home, main heading | Turning real reactions into brand content | Strangers answer your question on camera |
| Home, "Why vox pop" heading | People trust people. So we film people. | Why we film strangers |
| Home, "Why vox pop" lead | We build videos around real reactions. Real strangers, never AI or paid actors. Natural chats, made for the feed. Planned to grab attention and hold it, never scripted. | People trust other people, so we film real strangers, never AI or paid actors. We plan each chat to grab attention, but nobody gets a script. |
| Home, question section | But a question alone isn't enough: the setup, the person, the follow-up and the edit all count. | The setup, the person, the follow-up and the edit matter just as much. |
| Home, cast speech bubbles | "Pauses out. Payoff in." and "Objective first. Questions second." | "Cutting the pauses, keeping the payoff." and "Goal first, then the questions." |
| Closing band above the footer | Tell us what you sell and who it's for. You bring the product truth. We bring the street. Most trials are 1 to 3 videos. We confirm the scope in writing, and the days count from then. | Tell us what you sell and who it's for, and we'll take it to the street. Most trials are 1 to 3 videos. The days count from when we confirm the scope in writing. |
| /how-we-work | No studio, no actors, no set. Our anchor stops someone on the street and asks the question. They owe your brand nothing, so they say what they really think. | Our anchor stops a passer-by on the street and asks the question. There's no studio or set, and nobody is an actor. They owe your brand nothing, so they say what they think. |
| /how-we-work, examples | A prediction creates curiosity. An A/B choice creates debate. An unexpected challenge creates humour. A reveal creates surprise. | Predictions make people curious. An A/B choice starts a debate. Give someone an unexpected challenge, and it often turns funny. A reveal brings the surprise. |
| /why-voxpop | Ads tell people what to think. A stranger's honest answer lets them decide for themselves. | An ad tells people what to think, while a stranger's answer lets them decide for themselves. |
| /trial, steps after the trial | Trial review, Consolidated feedback, Package selection | Review the trial, Send your feedback, Pick a package |
| /pricing, payment heading | Fully prepaid | You pay before we start |
| /why-kreators, tiles | Prices on the website. One team does it all. | You can see our prices. We handle the whole job. |
| /faq, title in search results | Vox pop FAQ: trial, pricing, rights | Vox pop FAQ on the trial, pricing and rights |
| FAQ, What is vox pop content? | Vox pop means "voice of the people". We take a question to the street, real people answer on camera, and we cut the best reactions into short videos. Nobody knows what a stranger will say next, so viewers stay to hear the answer. The answers aren't scripted, and that's what makes the format work. | Vox pop, which means "voice of the people", is content where strangers answer a question on camera. We take your question to the street and cut the best reactions into short videos. The answers aren't scripted, so viewers stay to hear what a stranger says next. |
| FAQ, Are these real people? | Real people. We film real strangers, never AI or paid actors. We plan the questions, but we never script the answers. | They're real people. We film strangers, never AI or paid actors, and we plan the questions but don't script the answers. |
| FAQ, Do participants get anything? | Sometimes. A small thank-you helps people stop and spend time with us. It works best as something they can hold or use on the spot. It never decides what they say. | They can get a small thank-you, which helps people stop and spend time with us. Something they can hold or use on the spot works best, and it never decides what they say. |
| Form, first step | First up: who's asking? | First, who's asking? |
| Form, after five reference videos | That's five. Perfect. | That's five, the most the form takes. |
| Form, thank-you after a brief | Thanks, your brief is in. Next, we'll confirm the trial's scope in writing. We usually reply within 48 to 72 hours. | Thanks, we've got your brief. We usually reply within 48 to 72 hours. Next, we'll confirm the trial's scope with you in writing. |
| Post, creative testing (opening answer) | Most ads never become big spenders. In Motion's 2026 benchmark of 578,750 Meta ads, about 5% did. So one polished ad is a single bet. | Creative testing means running several clearly different ads side by side to learn which idea people respond to. It matters because most ads never take off: in Motion's 2026 benchmark of 578,750 Meta ads, about 5% became big spenders. |
| Post, creative testing (key point) | Test ideas, not tweaks. | Test new ideas before small changes. |
| Post, what is vox pop content | The question is the product. No camera, location or edit rescues a weak one. | The question matters more than the camera, the location or the edit, because none of them can rescue a weak one. |
| Post, street interview marketing | Keep at least two honest pauses or stumbles in every cut. Dead air goes. Thinking stays. | Keep at least two pauses or stumbles in each cut. Cut dead air, and keep the thinking. |
| Post, vox pop questions | Order matters. Warm-up first, then the real question, then the follow-up. The stakes question comes last, followed by silence. | Start with a warm-up, then ask the main question and the follow-up. Save the stakes question for last, and stay quiet after it. |
| Post, vox pop video cost | Doing it yourself needs a phone and a clip-on mic. The real bill is two people's hours, and the DIY calculator below puts a number on them. | Doing it yourself needs a phone and a clip-on mic. The bigger cost is two people's hours, and the DIY calculator below puts a number on them. |

## 4. The numbers

We measured the built site with our own checker (voice-lint). It counts the patterns that make copy read as machine-made. Its score is roughly those patterns per 1,000 words, plus small penalties for hard reading. Lower is better. "Before" is the site at Beta V1.8, and "after" is the final build that passed the last check.

### The whole public site

Each sentence is counted once, even when it shows on many pages.

| Measure | Before | After |
|---|---|---|
| AI-tell score (lower is better) | 33.9 | 21.3 |
| "X, not Y" and other contrast lines | 426 | 185 |
| Slogan pairs | 42 | 17 |
| Colon set-ups ("The rule: ...") | 630 | 362 |
| Headings with a colon | 137 | 75 |
| "real" | 453 | 147 |
| "honest" | 169 | 89 |
| The same sentence twice on one page | 510 | 367 |
| Question headings answered with a fragment | 79 | 35 |
| Overused AI words (seamless, elevate and so on) | 3 | 1 |
| Average sentence length, in words | 11.7 | 12.1 |
| Reading ease (higher is easier) | 76.9 | 77.6 |
| School grade | 5.5 | 5.4 |
| Contractions per 100 sentences | 14.2 | 16.2 |
| "You" for each "we" | 3.85 | 4.33 |

Sentences got slightly longer on purpose. We joined choppy fragments into full sentences, and the target for pages is 10 to 14 words.

### Key pages

| Page | AI-tell score | What moved most |
|---|---|---|
| Home | 42.8 to 16.6 | "real" 11 to 4, contrast lines 6 to 0, phone length 14.74 to 14.57 screens |
| /how-we-work | 46.9 to 11.7 | contrast lines 14 to 1, "real" 10 to 1 |
| /trial | 44.4 to 25.0 | longest sentence 40 to 26 words |
| /why-kreators | 42.4 to 14.1 | contrast lines 3 to 0, "real" 4 to 1 |
| /pricing | 35.1 to 20.0 | one fewer contrast line, all prices unchanged |
| /faq | 31.1 to 15.1 | repeated sentences 22 to 6, "real" 10 to 5 |
| /why-voxpop | 30.2 to 8.4 | "real" 12 to 1 |
| /founders | 25.4 to 9.7 | contrast lines 3 to 0 |
| /retail | 25.6 to 8.3 | "real" 4 to 0 |
| /events | 16.6 to 6.8 | "real" 3 to 0 |
| All core pages together | 43.9 to 21.7 | contrast lines 34 to 4, "real" 59 to 16, longest sentence 40 to 30 words |
| The 59 FAQ answer pages | 17 to 4 | colon set-ups 3 to 0 |
| Case studies | 12.9 to 8.4 | slogan pair 1 to 0 |

### The blog

Each post page is counted in full here, so shared parts like the closing band move the untouched posts a little.

| Measure | 16 rewritten posts | 11 untouched posts |
|---|---|---|
| AI-tell score, average | 31.7 to 11.7 | 29.0 to 29.0 |
| Contrast lines | 215 to 4 | 178 to 178 |
| "real" | 302 to 18 | 119 to 120 |
| Colon set-ups | 390 to 127 | 246 to 231 |
| Question headings answered with a fragment | 46 to 2 | 33 to 33 |
| Reading ease | 75.5 to 76.9 | 77.3 to 78.5 |
| Contractions per 100 sentences | 13.3 to 16.9 | 14.8 to 15.0 |
| Words | 98,414 to 95,399 | 72,129 to 70,067 |

We judged 112 pages against the style guide's targets: 61 pass, 38 are close (allowed with a reason), 13 miss and none fail. Each page and post we rewrote passes or is close. The 13 misses are the 11 untouched posts, the /blog index and the CircleStore case study. The /blog index misses because its cards show the old post titles. CircleStore misses only because it uses "you" less often, since it describes a client's story.

## 5. Not done yet

You chose to stop the blog round here to save credits. These 11 posts keep their old wording until a later round. They're unchanged, byte for byte, from before this round.

- street-interview-techniques
- how-a-vox-pop-shoot-works
- street-interviews-for-small-business
- vox-pop-mofu-content-strategy
- improv-for-street-interviews
- vox-pop-market-research
- street-interview-consent-india
- street-interview-hooks
- vox-pop-for-b2b-brands
- does-vox-pop-advertising-work
- how-to-edit-vox-pop-videos

The 11:14 update said 9 posts were still to go. The last two above were queued with a writer but hadn't started when you said stop, so they wait too.

A few small things wait with them:

- **The /blog index.** Its cards show each post's title and description, so it fixes itself as the posts get new titles. Renaming a post also changes the page links that quote its title, so it's best done in the same round.
- **The stock trial line.** "Most trials are 1 to 3 videos. They're free, and we confirm the scope in writing before we start." It's in 6 rewritten and 8 untouched posts. It's allowed in call-to-action boxes. Wherever a post answers the trial-cost question directly, it gives the full condition: free unless we agree otherwise in writing before it starts.
- **The cost post's calculator note.** "Worked out with the starting values above. Change them on the page to use your own." shows 3 times. It comes from a shared widget file that no writer touched.
- **Two old FAQ flags.** The hooks and techniques posts each phrase one FAQ answer slightly differently from /faq. Both flags were there before this round.

## 6. What we left alone, and why

| What | Why it didn't change | Checked by |
|---|---|---|
| Prices, rupee figures, package sizes, tax, retainer and pilot terms | These are commercial terms, so the voice can't touch them. | Same counts before and after, on every page |
| "250K+ Followers", "280% Engagement", the team stats, testimonial metric headlines | You haven't answered where these come from yet. | Same counts before and after |
| Testimonial quotes and client names | These are the clients' own words. | Untouched |
| "Apps and services can work too, when the question is about the problem you solve." and "If your shoot needs any of these, we agree it with you before the shoot." | You're still deciding on these two lines. | Same counts before and after |
| Privacy and Terms pages | Legal text has to match the signed agreements. | Files unchanged |
| Form field names, keys and option values | The form and your OpnForm email alerts depend on them. | The contact flow test sends the same keys and values |
| Nav labels, footer layout and footer link labels | These are fixed. The footer changed only by your own "Part of Kreators.App". | Files compared with V1.8 |
| Source quotes, study numbers, source names, table data, calculator and quiz logic, the author | A quote stays word for word, and the numbers belong to the sources. | Fact check on every changed file |
| Page links, slugs, anchors and heading ids | Links from Google, other sites and other pages must keep working. | 6,128 internal links, 0 broken, no heading id changed |
| The facts in content.ts and your 1 December answers | The meaning stays the same. Only the wording moved. | 106 dropped phrases, each one checked by hand |

## 7. Checks and deploy

### What the final check found

The final check ran on one clean build of the finished site. It passed after one small fix (the doubled "run" in llms.txt's "Who runs it" line now reads "led by", as /about does) and one stale test line.

- **Types and tests.** Typecheck passes everywhere. Tests pass, apart from one apps/api test that needs two video test files deleted from disk around 10:34 today. That isn't from this round (see step 3 below).
- **Build and speed.** The build passes, the security headers file is unchanged, and the site is within its speed budget.
- **Copy rules.** The banned-words check is clean. Titles and descriptions are within length and unique, apart from the known /contact and /contact-us pair.
- **Blog and FAQ.** The blog checker passes all 27 posts, and all 59 FAQ answers match across /faq, their own pages, Google's markup and llms.txt.
- **Links.** 6,128 internal links, with 0 missing pages or anchors.
- **Copying.** No run of 8 or more words is shared with either style writer or the competitor. None of their names is anywhere on the site.
- **Pages in a browser.** 55 routes passed at desktop and phone width, in light and dark mode (220 of 220), with no sideways scroll, no console errors and no new text spilling out of its box.
- **Contact form.** The test flow passed 88 of 88 against a stand-in server. It never touched the real API.
- **Phone lengths.** All are under their caps: Home 14.57 of 15 screens, /founders 9.02 of 9.5, /events 10.75 of 11, /retail 8.90 of 10.5.

The full record is in .work/voice/gate/HANDOFF.txt.

### How to deploy

1. Commit what's uncommitted on top of "beta V1.9". That's the 15 changed files in apps/web/src/blog/posts, apps/web/src/blog/seo.ts, and this report: apps/api/src/reports/voice-rewrite-2026-12-01.ts and apps/api/src/reports/registry.ts. Nothing under .work gets committed.
2. From the repo root, run \`pnpm deploy\`. No database migration is needed.
3. Optional, any time: run \`node apps/api/test/mega/fixtures/build.mjs --force\`, then \`pnpm -r test\`, to bring back the two missing test files. The deploy doesn't run tests.
4. After the deploy, look at /, /pricing, /trial, /contact and /blog/vox-pop-video-cost-india. The sitemap still has the same 111 pages, so you don't need to resubmit it.

## 8. Questions for you

1. **Ownership line.** The site and llms.txt now say "Owned and run by BrandingBum". Your Terms and Privacy pages still say "managed and owned". They mean the same thing. Keep the new wording, or match the legal pages? If you want the legal wording, we'd change SITE.operatorLine, the /about lines and the llms.txt line together.
2. **/pricing description in Google.** It was shortened to fit the length limit and lost "usage rights included". The page itself says it 7 times. Should we bring it back and shorten something else?
3. **/about.** It says Kreators.Army is "the part [of BrandingBum] that makes videos for brands", close to "part of Kreators.App". It reads a little doubled. Leave it, or trim one?
4. **The rest of the blog.** When should we rewrite the 11 posts in section 5 and the /blog index? That's about 70,000 words of posts, against about 95,000 for the 16 done today.

Still open from earlier rounds, unchanged: the two undecided lines, where the unanswered stats come from, and each case-study brand's OK.
`,
};

export default report;
