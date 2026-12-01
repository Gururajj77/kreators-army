// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from REPORT-wave3.txt.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: 'growth-wave-3-competitor-2026-12-01',
  title: 'Growth wave 3: what we took from the competitor',
  date: '2026-12-01',
  summary: 'Why the site didn\'t feel taken from the competitor, and what this round took from them: a page-by-page table, the new posts and FAQ pages, what we won\'t take and why, and your 1 December answers applied across the site, with the questions still open, new checks, the final check results and the deploy steps.',
  markdown: `# Growth wave 3: what we took from the competitor

Written for you on 1 December 2026. You asked why the site still didn't feel inspired by, or taken from, the competitor's site. This report answers that, and shows what this round took from them, page by page.

**Updated later the same day with your answers.** You answered 6 of the questions in section 5 and gave us one new fact, on delivery times. Each answer now reads the same way on every page, post and FAQ answer. The next section shows where. Section 5 marks what's answered and what's still open, and adds a few new checks.

**Nothing is deployed yet.** The changes sit uncommitted on top of commit 65bd616 ("beta V1.7"), next to the admin Enquiries round (archive and delete). Section 7 has the deploy steps. No database migration is needed.

## Founder answers applied (1 December)

The first column is your answer. The last column quotes the line as the site now says it. The same wording is in the FAQ's Google markup and in llms.txt.

| Your answer | Where it changed | The line now |
|---|---|---|
| **Ads:** "only videos" | New FAQ "Do you run our ads?" (on /faq, its own page, /pricing and /how-we-work). The last step on Home, /why-kreators, /trial, /how-we-work and /about. The steps on /founders and /retail, and the who-does-what split on /events. The Meta ads, agency questions and where-to-post posts. | "No. We make and deliver the videos. Your team or agency runs any ads; we don't buy media." On /events: "Afterwards, you or your agency run any ads." The posts add "or run ad accounts". |
| **Sizes:** "primary is vertical" | New FAQ "What sizes do you deliver?" (on /faq, its own page and /pricing). The /pricing "What you get" tile and the line under it. The package list everywhere, the /founders list, and a new "Main format" row on /about. The Meta ads, agency questions and cost posts. | "Vertical (9:16) is our main format, made for Reels, Shorts and other short-form feeds. Need another size? Ask when we confirm the scope." No other size and no video length is named anywhere. |
| **Consent:** "yes", it covers ads | The consent answer on /faq and /how-we-work, "Footage you can't use" on /why-kreators, /about, the /pricing "What you get" lead, llms.txt, and the Meta ads, agency questions, consent and AI posts. | "Everyone on camera agrees to be filmed and to the video being used, including in ads." Nothing says how releases are signed or how minors are handled (still open). |
| **Shoots:** "clients cant come to the shoot" | New FAQ "Can we come to the shoot?" (on /faq, its own page, /founders and /how-we-work), llms.txt, the agency questions post and the shoot guide. | "Street shoots are run by our crew only, and clients don't come along. A founder video is different: your founder is on camera. Event videos are filmed at your own event, which your team runs." Please check this wording (check A in section 5). |
| **Press:** "no press yet" | Nothing added | No press strip, no "as seen in" and no media mention anywhere. |
| **Trial start:** "when scope is confirmed" | Every trial line in running text: /trial, /contact, /about, /why-kreators, Home step 2, the FAQ, llms.txt, the ask at the end of every post, and 9 posts. | "Your free trial is usually ready 7 to 14 days after we confirm the scope." The closing band adds: "We confirm the scope in writing, and the days count from then." Its title and the Home hero note keep the short "usually ready in 7 to 14 days". |
| **Batches:** "general delivery timeline is 14 to 21 days only trial is 7 to 14" | Every batch line: Home and /why-kreators step 5, the /trial pilot steps, the /pricing pilot note, /how-we-work, /about, the FAQs "How long does it take?" and "Is it a monthly plan?", llms.txt and the posts. | "A batch usually takes 14 to 21 days. We confirm the exact delivery dates in the pilot agreement, once planning for the shoot is done." Nothing gives a batch 7 to 14 days or the trial 14 to 21. When the 14 to 21 days start isn't said. |

**What your answers unlocked from their site** (wave 3 held these back only because we didn't have the facts):

- Their process ends on the hand-over and says who runs the ads. Our steps on Home, /why-kreators, /trial, /how-we-work, /about, /founders and /retail now end the same way, and the /events split says it too.
- Their FAQ answers whether they run the ads. Ours now has "Do you run our ads?". Your answers also gave us "What sizes do you deliver?" and "Can we come to the shoot?".
- Their "what you get" names the video format and says the footage can be used in ads. Our /pricing tile now reads "Vertical 9:16: our main format", and its lead says everyone on camera agreed to the video being used in ads.
- Their closing band leads with speed. Ours now also says when the days start.

**New pages:** 3 FAQ answer pages: https://kreators.army/faq/do-you-run-our-ads, https://kreators.army/faq/can-we-come-to-the-shoot and https://kreators.army/faq/what-sizes-do-you-deliver. The FAQ now has 59 answers and the sitemap 111 addresses.

**The final check fixed 14 small lines in 6 posts** so they match the site: two posts now use the site's "Can we come to the shoot?" wording; three lines no longer imply you can get extra versions or openings of a video; eight lines no longer state our own practice on signed releases and minors (they now read as general advice); and one table row now says "Vertical (9:16)".

## 1. Why it didn't feel taken, and what changed

- In wave 2 we studied their site, but a review then removed whatever followed them closely: the founder story frame, the three event angles, the band on why people trust people, "real strangers, real answers" and the Canva stat.
- So the site kept our old shape, with only general claims about vox pop. That's why it didn't read as taken from them.
- This round, two planners mapped every section of their public pages, one by one: we have it, we take it, or we can't have it.
- We took their page structures, frameworks and arguments across the main pages and the blog, and put back all five things wave 2 removed. Every line is in our words and uses only our facts.
- We still never use their name, their sentences, their clients, their numbers, or proof we don't have (section 4).

## 2. What we took, page by page

The first column describes their idea in our words. The last column quotes the new line on our site, as it reads after your answers.

### Every page

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| Every page ends on the same band. It leads with how soon the first videos arrive, then asks for the product and the audience. | The closing band on every page (the footer layout is unchanged) | "Your free trial, usually ready in 7 to 14 days" and "Tell us what you sell and who it's for. You bring the product truth. We bring the street." |
| One button label everywhere, and the same few secondary links. | Every link to the library | "Request a trial video" (unchanged), and "Browse video library" on every link to the library |
| Each guide ends on a short ask with the speed. | The end of every blog post | "Your free trial is usually ready 7 to 14 days after we confirm the scope. Send a short brief, and we plan the questions around your product." |

### Home

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| The speed promise sits right by the main button. | Hero, under the buttons | "Free trial on your own brand · usually ready in 7 to 14 days" (no city, as you asked) |
| A band on how a viewer goes from noticing, to believing, to acting. | The Why us band, after the videos | Heading: "People trust people. So we film people." **Stop:** "In a phone feed, people give a post about 1.7 seconds. So we open on something happening, a face mid-answer, and bring your product in early." **Believe:** "Nobody on camera reads lines, and people notice. A stranger's honest answer is the closest an ad gets to a tip from a friend." **Act:** "Then make the next step easy. Every video can close on what it is and where to find it: your website, a marketplace or a store." Sources: Facebook IQ 2016 and Nielsen 2021. |
| The process starts from what the audience doubts, and the shoot follows a prepared structure, not a script. | The steps on Home, /why-kreators, /about and /contact | Step 1: "Tell us your goal, what every video must include and, in your own words, what stops people buying." Step 5: "We shoot from a plan, not a script: the questions are set, the answers aren't." |
| The video showcase links on to the "why" pages. | Under the Work videos | "Why vox pop works" and "Why brands pick us" |
| Case studies sit between the videos and the testimonials, with slots for results. | New "Case studies" section | "What we made, brand by brand" and "5 brands and 97 videos, with the formats we used for each." Facts fill the slots (videos, dates), never results. |
| Their product range, one line per format on who it's for. | New "Formats" rail, before Pricing | "Street, founder, event or shop": "For brands that want honest answers about what they sell." / "For founders who want to take the mic and ask people themselves." / "For brands with a launch, pop-up or meetup full of people with opinions." / "For brands with a product people can pick up and try." |

### How we work (their core product page)

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| A walk-through of one encounter, from the stop to the verdict, with no set or casting. | Chapter 1, new "One interaction, start to finish" | "No studio, no actors, no set. Our anchor stops someone on the street and asks the question. They owe your brand nothing, so they say what they really think." |
| A four-part anatomy of an ad, from the first seconds to the call to action. | Chapter 4, "Hook, hold, proof, ask" | "Most edits follow four beats." **Hook:** "The question, or a face mid-reaction, not a logo card." **Hold:** "The answer builds: a follow-up, a guess, a second person who disagrees." **Proof:** "The moment that settles it, in the stranger's own words." **Ask:** "A clean close: what it is, and where to find it, when the brief asks for it." |
| Client logos right under the hero. | Under the hero | A "Trusted by" row with the same six brands as Home |
| Advice on how the best clients use the videos. | Chapter 6, new "Getting the most from a batch" | "Test ideas, not tweaks. Put a guessing video against a debate, not two cuts of the same one." / "Post them all, and have your team or agency run the ones people watch to the end as ads." / "Keep your other content going." / "Tell us what worked." |
| A few questions answered before the final ask. | End of chapter 6, "Questions about the process" | Eight answers: scripted answers, working with your team, who runs the ads, control of the message, whether you can come to the shoot, consent, judging the videos, where we shoot |

### Why Kreators (their why-us page)

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| Everyone sells street interviews now, and what decides quality is hard to see. | Section "Easy to copy the look. Hard to copy the work." | "Street interviews are everywhere now. Agencies sell them, creator shops sell them, and anyone with a phone and a mic can shoot one. Look past the mic, though, and four things decide whether a vox pop works: the question, the people you pick, whether they agreed to be filmed, and the edit." |
| The ways cheap versions fail. | New "Where cheap vox pop goes wrong", 4 cards | "Footage you can't use", "Answers that sound planted", "One lucky video" ("One good video can be luck. A good batch needs a plan.") and "The in-house saving" |
| Counters that show scale. | A second row under the figures | "500+ Short videos made" and "100+ Hours of footage shot" (your hero numbers; the unanswered stats are untouched) |
| A craft story: the job is mostly being turned down, and judgement only comes from doing it. | New tile | "A lot of a street shoot is hearing no." "Knowing who to ask, how to open and when to move on only comes from doing it again and again. That's our anchors' job, so it never has to be yours." |
| One team for every setting. | New formats section | "Street, founder, event or shop" and "Wherever the people are, the same team plans, films and edits the videos." |
| Case studies before the final ask. | A compact case-study rail | The 5 case studies |
| A hero that leads with real strangers. | Hero lead (put back) | "So we go the other way: real strangers, real answers, and nothing read from a script." |

### Why vox pop (their category page)

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| Viewers have grown wary: of studio ads, then scripted creator ads, then paid influencers, and now AI fakes. Backed by a third-party survey. | New section "Your customers have seen every kind of ad" | "First came the glossy studio ad, and people learned to skip it. ... Now AI can churn out a 'homemade' ad in minutes." "So people trust less of what they see. A stranger answering a question on a real street is one of the few things that still reads as real." Beside it: Canva's "78% of consumers said they prefer ads that people made" (as reported by The Next Web, put back), and the NielsenIQ study on AI ads. |
| The cost of doubt: the creative drives most of an ad's effect, and few ads ever win, so more of the same won't fix belief. | The research section, renamed | "More ads won't buy trust." "The video is the part of an ad you control, and only about 1 in 20 ads ever pulls ahead. Making more copies of the same ad doesn't make people believe it." New card: Motion's study of 578,750 ads, "About 1 in 20". |
| It can be filmed wherever people are. | New "Where we can film" | "Anywhere real people already are, if the place allows it." Then: on the street, at your launch or pop-up, at meetups and community nights, in your store, at your office. |
| Case studies before the final ask. | New "Real brands, real streets" rail | The 5 case studies |

### Pricing, trial and contact

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| "What you get" as big tiles: finished ads, not footage. | /pricing, new "What you get" | "Every video arrives edited and ready to post. Everyone on camera agrees to be filmed and to the video being used, including in ads." Tiles: "5, 10 or 20 finished videos for one brand, each with its own idea" / "Vertical 9:16: our main format, with captions, made for Reels, Shorts and other short-form feeds" / "Usage rights to post and to run as ads, once paid in full". Then "Need another size? Ask when we confirm the scope. Raw footage isn't included." Prices unchanged. |
| Product pages end with a short FAQ. | /trial, new "Trial questions" | Is the trial free, can I post the trial video, is there a minimum commitment |
| The contact page asks for the product and the audience first. | /contact lead (form fields unchanged) | "Tell us what you sell and who it's for. Send the trial brief, or as much of it as you have now." |

### FAQ

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| The topics buyers ask about that we didn't answer. | /faq, 18 new answers, each with its own page | "Do you only film street interviews?", "What do I get in a package?", "Is there a minimum commitment?", "How do you work with our team?", "Why choose Kreators.Army?", "How should we judge whether the videos work?", "How do brands get the most from a batch?", the 8 new questions from the format pages (below), and, from your answers, "Do you run our ads?", "Can we come to the shoot?" and "What sizes do you deliver?" |
| Questions sorted into tabs, one of them about working together. | /faq groups | A new sixth group, "Working together" (now 7 answers) |
| Each answer page shows related answers and links to the why pages. | Every /faq answer page | Related questions now show how their answer starts. Two cards: "Why vox pop works" and "Why brands pick Kreators.Army". |

### Case studies

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| Case cards with a headline, a short paragraph and result slots; why the format suits each case. | /case-studies and each case page | Fact chips (videos, dates, lengths) instead of results, and "Why the format suits" each brand, for example CircleStore: "A price guess turns every viewer into a player. They guess along, then stay for the reveal." Waxys: "You can't smell a video, so a stranger's face does the smelling for you." |

### Founders

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| A three-part story frame: the origin, the difference, and why it matters to the viewer (put back). | Hero panel "What a founder video answers" | "Why you built it" / "What you do differently" / "Why it matters to them", with "We plan it with you before the shoot. The answers on the street stay real." |
| The problem: a founder's belief is hard to put across in a shop listing, and filming feels like extra work. | Lead and why section | "Viewers see who you are, what you do differently and why it matters." "Your product page shows what you sell. It rarely shows why you built it, and filming yourself can feel like one more job on a long list. So we plan it with you and bring the crew." |
| Four steps, with the prep done for you. | New "How a founder shoot works" | "We do the prep: the questions, the crew and the edit. Your founder just talks to people." Steps: Talk it through / Lock the brief / Take the mic / Get the batch. The last step now ends: "Your team or agency runs any ads; we don't buy media." |
| What a shoot gives you. | New tile "What every package includes" | Five lines from the package list, now including "Vertical (9:16) videos ready for Reels, Shorts and other short-form feeds", then "Not included: travel, thank-you gifts for the people we interview, permits, props and raw footage." |
| An FAQ on the founder's doubts. | 7 questions on the page | New: "Where do we film a founder video?", "How does vox pop fit with our other content?" and "Can we come to the shoot?" |

### Events

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| The videos outlive the event. | Lead | "We bring the mic and the crew, and you get short videos you can keep posting long after the doors close." |
| The problem: a room full of material, a busy team, all gone when the doors close (put back). | Why section | "An event fills a room with people who have something to say, and your team has its hands full running it. Once the doors close, those conversations are gone unless someone filmed them." |
| Who does what. | New two-line split | "Your team: Runs the event, gets our crew in and tells us who is coming. Afterwards, you or your agency run any ads." / "Our team: Plans the questions, finds people worth hearing, then films, edits and delivers the videos. We don't buy media." |
| Where it works. | "Where it fits", now 4 cards | New: "Conferences and expos: People who work in your category, between the talks and at the stalls." |
| Three creative angles (put back). | "On the floor", "Three angles we plan for" | "First reactions" / "Experts and regulars" / "The community" ("Put enough of them together and the crowd becomes the story.") |
| A last step that puts the videos to work. | New fourth beat "After the event" | "Post them as Reels and Shorts, run them as ads, and use them to promote your next event." |
| A client logo strip. | Under the hero | "At events with" Rode, Ansh Mehra and 8Club |
| Case cards: what was filmed, and why it suits the format. | New "Events we've filmed" | Rode: "People on the floor at a Rode launch, in one short video." Ansh Mehra: "People at a design meetup, asked what AI changes about design." 8Club: "People at an 8Club community event." (Please confirm: section 5.) |
| Judging results in three levels, with an honest caveat. | New "How to tell if an event video worked" | "Did people stop?" / "Did they get it?" / "Did they take a next step?" and "These numbers show attention and interest. On their own they can't show that an event paid for itself, and we never promise views or sales." |
| An FAQ on event doubts. | 6 questions on the page | New: "Who are event vox pops for?", "What do you need from us for an event shoot?", "Can we run event videos as ads?" |

### Retail

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| A reason to try, and exactly where to buy. | Lead | "We put yours in their hands, film the first try, and end each video on where to buy it." |
| Three jobs: familiar before the shelf, a reason to try, a clear place to buy. | "Three jobs for a retail video" | "Know it on sight" / "The first try" ("First taste, first sniff, first try.") / "Where to buy it" |
| Grab attention at the start with a genuine reaction. | Under the why | "Each video opens on the first try, not on a logo card: a real reaction is what makes people stop." and "Sell in more than one place? Tell us in the brief, and we'll plan which video ends where." |
| A four-step plan. | New "From brief to shelf" | Your products and shops / Plan the questions / Film the first try / End on where to buy. The last step now ends: "Your team or agency runs any ads; we don't buy media." |
| Brand proof cards. | New "Product brands we've filmed" | Waxys, BreadBerry and Clotrio, each with "What we filmed" and "Why it suits the format". "No sales figures: those belong to the brand." |
| A measurement table with an honest caveat. | New "How to tell if it's working" | "A click shows interest, not a visit to a shop. Only a fair comparison can show a lift in sales, and we never promise one." |
| An FAQ on retail doubts. | 6 questions on the page | New: "We sell in several places. Can each video point to a different one?", "Do you have to film in a shop?", "Is retail vox pop only for launches?" |

### Video library and blog

| Their idea | Where it is now | Our new line(s) |
|---|---|---|
| The library opens with how many videos they've made, then a selection. | /video-library intro | "We've made 500+ short videos for brands. Here's a selection. Real strangers, never AI or paid actors. Play any video right here." |
| The library page sells the range of formats. | Its Google description | "Vox pop examples from Kreators.Army: street interviews, product tests, guessing games and event videos made for real brands. Filter by brand and play any video." |
| Their blog's topic types: an evidence post, a how-to for ads, a buyer's checklist, a post on creative testing, and one on AI against real people. | 5 new posts (section 3) | Each is our own research, with linked sources. |
| Their blog title (our old one was a light edit of it). | /blog heading | "Notes from the footpath" and "Guides on vox pop, street interviews and short-form video, from the team that plans, films and edits them." |
| The four-part ad anatomy, for editors. | How to edit vox pop videos | New "For ads, add the ask" |
| Check what's broken before you change format. | Vox pop vs UGC | New "Check what broke before you switch" |

## 3. New pages and posts

**5 new blog posts:**

- [Does vox pop advertising work? What the research says](https://kreators.army/blog/does-vox-pop-advertising-work)
- [How to use vox pop videos in Meta ads](https://kreators.army/blog/vox-pop-videos-in-meta-ads)
- [12 questions to ask before you hire a vox pop agency](https://kreators.army/blog/questions-to-ask-a-vox-pop-agency)
- [Creative testing: why variety beats one perfect ad](https://kreators.army/blog/creative-testing-with-vox-pop)
- [AI-made ads vs real people: what viewers notice](https://kreators.army/blog/ai-ads-vs-real-people)

Each is about 4,600 words, cites only independent sources, and credits you as the author, like the other posts. 6 older posts gained links to them or a new section, and 3 had small wording fixes. After your answers, 13 posts were brought in line with them (the table at the top).

**18 new FAQ answer pages** (each also in the /faq page, its Google markup and llms.txt):

- https://kreators.army/faq/what-else-do-you-film
- https://kreators.army/faq/whats-in-a-package
- https://kreators.army/faq/is-there-a-minimum-commitment
- https://kreators.army/faq/how-do-you-work-with-our-team
- https://kreators.army/faq/why-choose-kreators-army
- https://kreators.army/faq/how-should-we-judge-the-videos
- https://kreators.army/faq/how-to-get-the-most-from-a-batch
- https://kreators.army/faq/how-does-vox-pop-fit-with-other-content
- https://kreators.army/faq/who-are-event-videos-for
- https://kreators.army/faq/can-each-video-point-to-a-different-store
- https://kreators.army/faq/is-retail-vox-pop-only-for-launches
- https://kreators.army/faq/where-do-we-film-a-founder-video
- https://kreators.army/faq/what-do-you-need-from-us-at-an-event
- https://kreators.army/faq/do-you-have-to-film-in-a-shop
- https://kreators.army/faq/can-event-videos-run-as-ads
- From your answers: https://kreators.army/faq/do-you-run-our-ads
- From your answers: https://kreators.army/faq/can-we-come-to-the-shoot
- From your answers: https://kreators.army/faq/what-sizes-do-you-deliver

**In numbers:** the sitemap grows from 88 to 111 addresses, the FAQ from 41 to 59 answers, and the blog from 22 to 27 posts. No other new pages: the rest of section 2 is new sections on pages you already have.

## 4. What we did not take, and why

These are the lines we never cross:

- **Their wording.** No sentence, heading or tagline of theirs. A check against 164 of their pages, fetched today, finds no run of 8 or more words in common, and no heading close to theirs.
- **Their name, sub-brands and trademarks.** None appear on the site. Our copy check looks for them and found none.
- **Their clients and people.** No client, host or testimonial name of theirs.
- **Their numbers and results.** Not their own multiples, revenue figures, ad counts, benchmark tables or delivery time. Our delivery times are yours: 7 to 14 days for the trial, 14 to 21 for a batch. The only other numbers we cite come from independent research, with a link.
- **Proof we don't have.** No testimonial wall with names and photos, press strip, awards, benchmark report, named founder roster, named host or retailer logos. You told us there's no press yet, so there's no press strip. The rest needs facts from you (section 5).
- **Claims you haven't confirmed.** We name no size other than vertical (9:16), no video length, and no uses beyond "usage rights on full payment, including ads". Nothing says how releases are signed or how minors are handled, and nothing promises extra versions or openings of a video (question 4).
- **Things that don't fit us.** Their "best agencies" list (it would name other agencies), their seated studio format (we don't offer one), and ad-spend or revenue questions on the contact form (your form fields stay as they are).

## 5. Questions for you

Each answer lets us add something the competitor has. Short answers are fine. You answered 6 of them on 1 December (2 of them in part); they're marked **Answered** or **Partly answered** below. The rest are still open.

**Ads and consent**

1. Do we run or buy ads for clients, or only deliver the videos for your team or agency to run? **Answered:** only videos. The site now says we make and deliver the videos, and your team or agency runs any ads.
2. Does the consent people give on the street cover use in ads, as well as posts? Do they sign a release on the spot, and how are minors handled? **Partly answered:** yes, the consent covers ads, and the site now says so. **Still open:** releases on the spot, and minors. The site says nothing about either (check D below).

**What we deliver**

3. Which video sizes do we deliver: only vertical 9:16, or also 4:5, 1:1 or 16:9? Is there a usual length range? **Partly answered:** vertical is the main format. The site invites other sizes as a question when we confirm the scope (check C below). **Still open:** a usual length range. The site names none.
4. Do we ever cut a second opening, or a second version of a video, for testing? If yes, is it included or extra? (See check F below.)
5. Can raw footage be bought as an add-on, or is it never available?
6. Beyond "usage rights on full payment, including ads": may clients use the videos on their website, in emails, on marketplace listings (Amazon, Flipkart) and on in-store screens?
7. Retail: can one video come in several versions, each ending on a different place to buy? If so, does each version count as an extra video?

**Shoots and editing**

8. Can clients (the founder or the marketing team) come to the shoot? **Answered:** clients can't come to the shoot. Please check the wording we used (check A below).
9. If a stranger says something negative about the product, what do we tell buyers? Draft: "Honest answers are the point, so not every reaction is glowing. We build each edit around the strongest moments for your goal, and you decide where the final videos go."
10. Do videos ever open on a logo, and does every video end on where to buy? The site now says "most edits" follow the four beats, and the close comes "when the brief asks for it".
11. Is a planning call a fixed step? /founders now says "We talk through your business ...".
12. Are the trial's 7 to 14 days counted from the brief, or from when we confirm the scope? **Answered:** from when the scope is confirmed. You also told us a paid batch usually takes 14 to 21 days, and only the trial is 7 to 14. Both are now on every page that gives a timing (check E below).

**Formats and packages**

13. Events: are these three lines right, and may we show them? Rode: "People on the floor at a Rode launch". (Was it a launch, or a show or tour? The same page also says "Shows and tours ... like our work with Rode".) Ansh Mehra: "People at a design meetup, asked what AI changes about design." 8Club: "People at an 8Club community event."
14. Do event and founder shoots use the same 5, 10 and 20 video packages and prices? If yes, we add the FAQ "Is there an event package?".
15. Do event organisers or sponsors buy shoots from us, not only brands? If yes, /events can name them.
16. Founders: can one package mix founder-led and anchor-led videos? Has any founder-led shoot happened that we may show, with the brand's OK?
17. May we name and show your anchors on /founders and /events, with a photo and a one-line track record (true numbers only)?
18. Would you offer a seated or indoor format, or videos where people react to a brand's existing ad? If yes, it can become a fourth format page.

**Proof**

19. Can any clients give a named testimonial (name, role, brand, photo) with their permission? Their testimonial wall is built on these, and we won't invent any.
20. Any press, podcast or TV mentions, or awards, we can show? **Answered:** no press yet. The site has no press strip and no media mentions.
21. Would you share real numbers from our own videos (for example, views per video), so we could one day publish an honest "what we've seen" page? And roughly how many people have we interviewed, or how many shoot days have we done, for a counter next to "500+ short videos made"?
22. Which shops or marketplaces do Waxys, BreadBerry and Clotrio sell through, and may we name them on /retail?

**Site and form**

23. Should the contact form ask "How did you hear about us?", with options including ChatGPT or another AI tool? It needs a new form field and a new field in your OpnForm alert form, so it's yours to approve.
24. Library: once the library tidy is done, may we add a format filter (Street, Product test, Event) and a category filter?
25. Shall we write the planned post "Polished brand ads vs real reactions" next round?
26. Quick yes or no: we put back Canva's "78% prefer ads made by people" on /why-voxpop and in two posts, cited "as reported by The Next Web" (canva.com blocks fetching). Is that OK? And every post credits you as the author: is that OK too?

**New checks from your answers** (please read the exact wording once):

- **A. Who comes to the shoot.** On /faq, /faq/can-we-come-to-the-shoot, /founders, /how-we-work, the FAQ's Google markup and llms.txt: "Street shoots are run by our crew only, and clients don't come along. A founder video is different: your founder is on camera. Event videos are filmed at your own event, which your team runs. Before any shoot, we plan together and lock your goal, products, must-haves and the things to avoid. Afterwards, you review the videos and send feedback through one main contact. Minor edit changes are included." The agency questions post and the shoot guide use the same first sentences. Please confirm three things: the rule is right for street shoots; at a founder shoot only the founder comes; and at an event you are there because it's your own event. Nothing is said about shop or office shoots.
- **B. Ads.** "We make and deliver the videos. Your team or agency runs any ads; we don't buy media." The posts add "or run ad accounts", and the agency questions post says your team or agency "pays for" the ads.
- **C. Sizes.** "Vertical (9:16) is our main format, made for Reels, Shorts and other short-form feeds. Need another size? Ask when we confirm the scope." Is it OK to invite size requests when the scope is confirmed? No other size is promised.
- **D. Releases and minors.** The consent guide's "Our rule" lines on signed releases and minors now read as general advice, because your own practice isn't confirmed (question 2). Say if they should describe your own practice again.
- **E. Timings.** Trial: "usually ready 7 to 14 days after we confirm the scope". Batch: "usually 14 to 21 days", with no start point. What sets the delivery dates for retainer batches is still your open question from wave 2.
- **F. Openings in the Meta ads post.** It now asks for "Different openings across the batch. Each video in a batch tries a different idea, so you can test the openings against each other." Its creative-loop Edit step reads "Open on the reaction, and leave room for the ask." Say if you do deliver extra openings or ad versions (question 4).

## 6. Checks and results

**Final check after your answers: everything passes.** It ran on one build holding wave 3, your answers and its own fixes.

- **Typecheck:** whole repo, passes.
- **Tests:** 230 of 230 (shared) and 328 of 328 (API) pass, 558 in all.
- **Build:** passes. 27 posts and 85 other pages are built ahead of time.
- **Speed budget:** within budget.
- **Copy check:** clean. It bans the competitor's name and trademarks.
- **Page check:** 112 pages, with 111 unique titles and descriptions (the one repeat is the old /contact-us address, as before). The sitemap has 111 addresses. Google markup parses everywhere.
- **FAQ:** all 59 answers read the same on /faq, in its Google markup, on each answer page and in llms.txt, including the 3 new ones.
- **Blog:** 27 of 27 posts pass the blog check.
- **Distance from their site:** checked against 164 of their pages. No run of 8 or more words in common, in the built site or in any source file. No competitor name or coined term anywhere.
- **Your answers, everywhere:** a sweep of all 114 built pages (llms.txt included) on ads, sizes, consent, who comes to the shoot, press, trial days and batch days. Nothing contradicts your answers or each other, and the trial and batch timings are never swapped.
- **Every changed page, opened in a browser:** 436 of 436 checks pass. That is 109 pages (106 changed and the 3 new FAQ pages), at desktop and phone width, in light and dark. No page scrolls sideways, and there are no console or security errors.
- **Phone length (390 px wide, footer included):**
  - Home is 14.7 screens. The cap is about 15.
  - /founders 9.1 (cap 9.5), /events 10.8 (cap 11), /retail 8.9.
  - Other pages: /why-voxpop 12.5, /why-kreators 11.5, /how-we-work 11.8, /pricing 13.2, /trial 10.9, /faq 8.8.
- **Screenshots:** looked at on every changed section, on phone and desktop. All render cleanly.
- **Contact form flow:** 88 of 88 passed in wave 3, on a local test copy, so nothing was sent. The form fields haven't changed since.
- **Unchanged, as you asked:** prices, the nav menus, the footer layout, the contact form fields, the security headers, the admin and the API, the unanswered stats, and the two undecided lines.

**What the final check fixed (14 small lines in 6 posts):**

- Two posts now use the same "can we come to the shoot" wording as the site.
- Three lines no longer imply you can get extra versions or openings of a video.
- Eight lines no longer state our own practice on signed releases and minors. They now read as general advice.
- One table row in the cost post now says "Vertical (9:16)".

**What the two wave 3 reviewers caught (all fixed):** One reviewer tried to prove a claim false; the other checked that we took enough, but not too much. They found 6 must-fix items, and all 6 were checked and fixed:

1. **Edit rules you never confirmed.** "Every edit follows four beats" and "never on a logo" are gone. The site now says "Most edits follow four beats" and "not a logo card".
2. **The AI post's labelling advice.** It now applies to endorsers, as India's guidelines do. A small thank-you for the people we interview is called a grey area.
3. **The 8 format-page questions** now have their own /faq pages.
4. **The library intro** now says how many videos we've made.
5. **The library's Google description** now names the range of formats.
6. **The /why-voxpop research section** now makes the argument "More ads won't buy trust".

They also fixed 19 small things, for example:

- the /pricing tile now says "Usage rights", not "Yours";
- "Most of a street shoot is hearing no" became "A lot of";
- "viewers can tell" became "people notice";
- a new promise to "answer in writing" was removed;
- "Real strangers, never AI or paid actors" now appears once per page.

**This report:** after adding it to /admin again, the API typecheck passes, and all 328 API tests pass, including the check on every report.

## 7. Deploy

1. **Before deploy:**
   - Glance at the three "Events we've filmed" lines and Rode (question 13). They come from your library titles, but you haven't confirmed them. Say if any should come off first.
   - Read the "Can we come to the shoot?" wording once (check A in section 5).
   - Say yes to the commit (beta V1.8). It holds wave 3, your answers round and the admin Enquiries round (archive and delete), all uncommitted on top of 65bd616 (beta V1.7).
2. **Deploy:** from the repo root, run \`pnpm deploy\`. There's no database migration this round.
3. **After deploy:**
   - Open https://kreators.army/faq/can-we-come-to-the-shoot, https://kreators.army/faq/do-you-run-our-ads, https://kreators.army/faq/what-sizes-do-you-deliver and https://kreators.army/pricing#what-you-get once.
   - On your phone, open Home, /why-voxpop, /events and one new post.
   - If Search Console is set up, submit the sitemap again. It now has 111 addresses, 23 more than the live site.

**Still open from wave 2 (unchanged):**

- the two undecided lines;
- the unanswered stats (250K+, 280%, the team stats and the testimonial metrics);
- each case-study brand's OK;
- what sets the delivery dates for retainer batches;
- the account settings.

**Done since wave 2:** /about no longer calls you "he". The bio now uses your name instead of a pronoun, and the link reads "Read the guides".
`,
};

export default report;
