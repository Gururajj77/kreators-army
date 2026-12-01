import type { Post } from '../types';
import meta from './questions-to-ask-a-vox-pop-agency.meta';

// (growth3 FMT-BN3, 2026-12-01) The buyer guide: the competitor's "questions to ask before hiring" and "what to look for in a short-form agency"
// posts (hidden costs, then the questions), in our own words, with our own answers from lib/content.ts FACTS, PACKAGE_INCLUDES and NOT_INCLUDED.
// Their "prove you lower cost per acquisition" and "reporting" questions are left out: we never promise results and offer no reporting.
// Never name another agency.
// (growth3b, 2026-12-01) The founder's answers fold into the twelve (still exactly twelve, none swapped): can we come to the shoot -> question 3
// (street shoots are crew-only; /founders puts the client's founder on camera, /events films at the client's event); consent covers ads -> 4;
// vertical is the main format, other sizes asked about at scope -> 5; trial ready 7 to 14 days after scope confirmation -> 6 (8 links to it); a paid
// batch usually 14 to 21 days -> 8; only videos, the brand's own team or agency runs the ads -> 9 and a new FAQ.
// (voice round, 2026-12-01) Each question: why it matters, a good answer and a red flag (list), then our answer and the follow-up as prose.

const post: Post = {
  meta,

  answer: `Before you hire a vox pop agency, ask who will be on camera and who writes the questions. Then ask how your message stays on brief, what the price leaves out, who owns the videos and who runs the ads. End with how long a batch takes and what they won't promise.`,

  takeaways: [
    'Ask who is on camera first. Strangers, actors and AI faces make three very different videos, and only one is a street interview.',
    'A good agency plans the questions and never scripts the answers. The brief keeps your message on track, so nobody has to read lines.',
    'Get the price in writing, with what it leaves out. Travel, thank-you gifts, permits, props and raw footage are the usual gaps.',
    'Know who owns the videos and when, who runs the ads, and whether trial videos can be used anywhere.',
    'Treat any promise of views, reach or sales as a red flag, because nobody controls the platform or the audience.',
  ],

  body: [
    `Most bad vox pop shoots go wrong before anyone stops the first stranger. The agency casts actors, writes the answers, skips consent or sends a price that leaves out half the job. You could have seen all of it at the pitch.`,

    `Below are the twelve questions we'd ask any vox pop or street interview team in India. Each comes with a good answer and the red flags to listen for.`,

    `Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. So we answer all twelve ourselves too, with a link for each, because a list like this is only fair if we hold ourselves to it.`,

    `You'll also find a one-screen table of all twelve, a five-step agency check and a checklist that remembers your ticks.`,

    // ---------------------------------------------------------------- 1. The short list
    { type: 'h2', id: 'what-to-ask', text: 'What should you ask a vox pop agency before you sign?', toc: 'The short list' },

    `Before you sign, ask about the people, the plan, the price, the rights and the promises. Those five areas cover most of the ways a shoot goes wrong. An agency that answers them clearly by email tends to be easy to work with.`,

    {
      type: 'table',
      caption: 'The 12 questions at a glance',
      head: ['Question', 'A good answer', 'A red flag'],
      rows: [
        ['Are the people on camera strangers?', 'Yes, no actors or AI', 'Vague talk of "talent" or avatars'],
        ['Who plans the questions and the answers?', 'Questions planned with you; answers unscripted', 'Answers written in advance'],
        ['How do we keep control, and can we come along?', 'A brief locked before each shoot, and a clear answer on attending', '"Leave it to us on the day"'],
        ['Does everyone agree to be filmed, ads included?', 'Yes, each person on camera, for each use', `"It's a public place, so no need"`],
        [`What's in the price, and what isn't?`, 'A written list of both', 'One number and no list'],
        ['Is there a trial, and can we use it?', 'Scope and use agreed first', 'Trial terms nobody writes down'],
        ['How many different ideas per batch?', 'A different idea in each video', 'One question, many cuts'],
        ['Where, in which languages, how fast?', 'A city, languages and a typical range', 'No dates until you pay'],
        ['Who owns the videos, and when?', 'Usage rights for you, on clear written terms', `"We'll sort the rights out later"`],
        ['What if a video misses the brief?', 'A written revisions policy', 'Endless changes promised, or none'],
        ['What happens after the first batch?', 'Clear terms for what comes next', 'A lock-in nobody mentioned'],
        ['What will you never promise?', 'Views, reach or sales', 'A promise of results'],
      ],
      rowHeaders: true,
    },

    `Keep the table open on your first call. Below, we take each question in turn, after four ways a cheap shoot ends up costing more.`,

    // ---------------------------------------------------------------- 2. Hidden costs
    { type: 'h2', id: 'cheap-gets-expensive', text: 'How does a cheap vox pop shoot get expensive?', toc: 'Hidden costs' },

    `A cheap shoot gets expensive when, after the shoot, the videos can't be used, read as ads or all say the same thing. Then a low quote can cost more than a high one.`,

    { type: 'h3', id: 'actors-or-script', text: 'Actors, or a script that sounds like an ad' },

    `Some "street interviews" use people who were cast and given lines. Viewers notice the polish. And the video loses what a vox pop has over a studio ad, which is a reaction nobody planned.`,

    `There's a legal side too. If anyone on camera is paid, cast or works for you, [India's endorsement guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=1892527) expect you to say so clearly, with labels such as "advertisement" or "paid promotion"[^pib-endorsement].`,

    { type: 'h3', id: 'ai-faces', text: 'AI faces viewers can spot' },

    `Generated people are cheap to make and easy to spot. In NielsenIQ's 2024 study of more than 2,000 people, viewers identified most AI-made ads and found them more annoying, boring and confusing than other ads[^nielseniq-ai]. Passed off as strangers, they also mislead viewers about what they're watching.`,

    { type: 'h3', id: 'no-consent', text: `No consent, so footage you can't use` },

    `If someone on camera didn't agree to be filmed, the risk is yours, because your brand posts the clip. India notified its data protection rules in November 2025, with duties phased in over the following 12 to 18 months[^dpdp-rules].`,

    `So ask how consent is recorded before the shoot, while you can still fix it. This isn't legal advice.`,

    { type: 'h3', id: 'one-idea-repeated', text: 'One idea, repeated' },

    `A batch of ten videos that asks one question ten times gives you one test. And most ads don't take off. Of the 578,750 Meta ads in Motion's 2026 benchmark, about 5% became "winners"[^motion-winners]. Each new idea is another chance, and a repeat is the same chance again.`,

    {
      type: 'callout',
      tone: 'tip',
      title: 'Price the risk as well as the videos',
      text: 'Before you compare two quotes, ask which of these four problems could hit each one. The cheaper quote is only cheaper if the videos can run.',
    },

    // ---------------------------------------------------------------- 3. The 12 questions
    { type: 'h2', id: 'the-12-questions', text: 'Which questions cover the people and the plan?', toc: 'Questions 1 to 4: people and plan' },

    `The first four ask who is on camera, who plans what, how your message stays on brief and whether everyone agreed to be filmed. Get these wrong and nothing else in the quote matters.`,

    `Under each question you'll find why it matters, a good answer, a red flag, our own answer with a link and a follow-up. Our answer is one example of a clear reply, and others can be just as good.`,

    { type: 'h3', id: 'q-real-people', text: '1. Are the people on camera real strangers, or actors or AI?' },

    `This decides what you're buying. A street interview promises that these people were stopped on the day and answered in their own words. That matters, because in Nielsen's 2021 survey of more than 40,000 people, 88% trusted recommendations from people they know above any other channel[^nielsen-trust]. A cast or generated face gives that trust away.`,

    {
      type: 'list',
      items: [
        '**A good answer** is members of the public, stopped on the day, with no actors or AI.',
        '**A red flag** is talk of "talent", "real-looking" people or avatars, or a reluctance to say.',
      ],
    },

    `We film real strangers, never AI or paid actors. More on [who appears on camera](/faq/are-these-real-people).`,

    `Then ask how they find people and what they tell them before filming. A clear answer says where they find people and what they tell them about the brand.`,

    { type: 'h3', id: 'q-who-plans', text: '2. Who plans the questions, and who writes the answers?' },

    `A good vox pop is planned in detail and answered freely. So the agency should plan the questions, the setup and the follow-ups, but never the answers.`,

    {
      type: 'list',
      items: [
        '**A good answer** says the questions and follow-ups are planned with you, and the answers are whatever people say.',
        '**A red flag** is answers "prepared" in advance, or people told what to say before the camera rolls.',
      ],
    },

    `Our interviewer, or your founder if you'd like them on camera, asks the questions we planned with you. Nobody scripts the answers, as our [answer on scripting](/faq/are-the-answers-scripted) explains.`,

    `Also ask what they do when a first answer is polite and flat. A good interviewer has a follow-up ready, and the best clip often comes from the second answer.`,

    { type: 'h3', id: 'q-message', text: '3. How do we keep control of the message, and can we come to the shoot?' },

    `You can't script a stranger, so your control comes from the brief, the question and the edit. Ask the agency how it uses each, and who will be there on the day.`,

    {
      type: 'list',
      items: [
        '**A good answer** describes a brief locked before the shoot, with the goal, the products, the message, the must-haves and the things to avoid. It also says clearly whether you can come along.',
        '**A red flag** is "leave it to us on the day", with nothing written down.',
      ],
    },

    `Before each shoot, we lock your goal, the products, your key message, the must-haves and the things to avoid. [What goes in a vox pop brief](/blog/what-goes-in-a-vox-pop-brief) lists all nine points.`,

    `Street shoots are run by our crew only, and clients don't come along. A [founder video](/founders) has your founder on camera, and [event videos](/events) are filmed at your own event, which your team runs.`,

    `Ask, too, who signs off the brief and whether it can change after the shoot. Late changes may need new footage, so the answer should say what's locked and when.`,

    { type: 'h3', id: 'q-consent', text: '4. Does everyone on camera agree to be filmed, and does that cover ads?' },

    `Consent protects the people on camera first and your brand second. If you can't show that someone agreed, don't run the clip, however good their answer is.`,

    {
      type: 'list',
      items: [
        `**A good answer** is yes, for each use you're paying for, ads included. The team should also be able to tell you how consent is recorded.`,
        `**A red flag** is "it's a public place, so we don't need to ask".`,
      ],
    },

    `In our videos, everyone on camera agrees to be filmed and to the video being used, including in ads. Our [guide to consent for street interviews](/blog/street-interview-consent-india) covers the law in India in more depth.`,

    `Then ask what happens if someone changes their mind after filming, and listen for a clear process.`,

    { type: 'h2', id: 'price-and-batch', text: 'Which questions cover the price and the batch?', toc: 'Questions 5 to 8: price and batch' },

    `The next four ask what the price includes and leaves out, how the trial works, how much variety you get, and where, in which languages and how fast the agency shoots. They turn two similar quotes into two very different jobs.`,

    { type: 'h3', id: 'q-price', text: `5. What's in the price, and what isn't?` },

    `Two quotes for "ten videos" can describe very different jobs. The gaps hide in what the price leaves out, so ask for both lists.`,

    {
      type: 'list',
      items: [
        `**A good answer** is a written list of what's included and what isn't, with the video format and taxes stated.`,
        '**A red flag** is one number and no list, or extras that turn up after the shoot.',
      ],
    },

    `Each of our packages includes planning, an interviewer and crew, a street shoot, short-form editing, minor edit changes and usage rights on full payment. The videos are vertical (9:16), our main format. Need another size? Ask when we confirm the scope.`,

    `Packages leave out travel, thank-you gifts for the people we interview, permits, props and raw footage. GST is extra where it applies. See [our pricing](/pricing).`,

    `Then ask what could push the quote up. A good agency names the usual extras, such as travel or a permit, before they arrive.`,

    { type: 'h3', id: 'q-trial', text: '6. Is there a trial, and can we use the trial video?' },

    `A trial shows the format on your own product before you commit. But its terms matter as much as the trial itself, so ask what it covers and what you can do with the videos.`,

    {
      type: 'list',
      items: [
        '**A good answer** is yes, with the scope, the number of videos and any use of them agreed on paper first.',
        '**A red flag** is a trial whose scope nobody writes down.',
      ],
    },

    `We offer one. It's free unless we agree otherwise in writing before it starts. Most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope.`,

    `Trial videos are for review only. They can't be posted or used in ads unless you buy a package. See [how the trial works](/trial).`,

    `Ask what they need from you for the trial. A short answer, such as the product, the audience and one goal, shows the agency has run trials before.`,

    { type: 'h3', id: 'q-ideas', text: '7. How many different ideas will one batch give us?' },

    `A batch is only as useful as its variety. So if all the videos ask the same question, you've paid for one idea several times over.`,

    {
      type: 'list',
      items: [
        '**A good answer** is a different idea in each video, with the mechanism (how it sparks a reaction) named for each one.',
        '**A red flag** is one question, cut ten ways.',
      ],
    },

    `Each of our videos gets its own mechanism, such as a reveal, an A/B comparison or a challenge, and the people, backdrops and places change too. Our [eleven ways to vary a batch](/blog/eleven-ways-to-vary-a-vox-pop-batch) shows how.`,

    `Ask them to plan five videos for your product. Five different ideas on one page is a good sign, and five versions of one question isn't.`,

    { type: 'h3', id: 'q-where-how-fast', text: '8. Where do you shoot, in which languages, and how fast?' },

    `Location decides who they can stop. Language shapes what people say, and timing decides whether the videos arrive before your launch.`,

    {
      type: 'list',
      items: [
        '**A good answer** names a city, the languages they work in and a typical delivery range, all confirmed by email.',
        `**A red flag** is no dates until after you've paid.`,
      ],
    },

    `We shoot in Bengaluru, and soon we'll shoot in other major Indian cities too, at an extra cost. Interviews can be in English, Hindi or Hinglish, and Hindi is optional.`,

    `A paid batch usually takes 14 to 21 days, and for the pilot we confirm the exact delivery dates in the pilot agreement. Trial timing is under [question 6](#q-trial).`,

    `Ask what can delay the dates. Weather, permissions and late feedback are the usual answers, and a team that names them has planned around them.`,

    { type: 'h2', id: 'rights-and-promises', text: 'Which questions cover rights, revisions and promises?', toc: 'Questions 9 to 12: rights and promises' },

    `The last four questions cover who owns the videos, what happens when one misses, what comes after the first batch and what the agency won't promise. Their answers decide how the work feels three months in.`,

    { type: 'h3', id: 'q-ownership', text: '9. Who owns the videos, and when?' },

    `If you plan to run the videos as ads, you need usage rights that cover ads, and you need to know when they pass to you. And ask whether the agency runs the ads or your own team does.`,

    {
      type: 'list',
      items: [
        '**A good answer** gives you clear usage rights on paper, including ads, says when they apply, and tells you whether they run the ads or only make the videos.',
        `**A red flag** is "we'll sort the rights out later", or an extra fee for ads that you only hear about after the shoot.`,
      ],
    },

    `Usage rights for our final videos pass to you on full payment, including ads, on the terms of your signed agreement. Raw footage isn't part of any package.`,

    `We make and deliver the videos. Your own team or agency runs the ads and pays for them; we don't buy media or run ad accounts. More in [where you can use the videos](/faq/where-can-i-use-the-videos).`,

    `Then ask whether the rights end at any point, and whether they cover each platform you use. Get both answers into the agreement itself.`,

    { type: 'h3', id: 'q-misses', text: '10. What happens if a video misses the brief?' },

    `Some videos will land better than others, because nobody can predict a stranger. So what matters is what the agency does when one doesn't land.`,

    {
      type: 'list',
      items: [
        `**A good answer** is a written revisions policy that says what's included and what costs extra.`,
        '**A red flag** is endless changes promised at the pitch, or no changes at all.',
      ],
    },

    `We include minor edit changes, such as text, trims, clip order and captions. Bigger changes, like a new idea or a reshoot, are discussed first. Delivery guarantee terms are in the pilot agreement. See [how revisions work](/faq/can-i-request-revisions).`,

    `Ask who gives feedback, and in how many rounds. One main contact and a clear round of changes keep the edit moving.`,

    { type: 'h3', id: 'q-after', text: '11. What happens after the first batch?' },

    `The first batch is a test of fit. What comes next should be clear before you sign, so it can't surprise you later.`,

    {
      type: 'list',
      items: [
        '**A good answer** describes what follows and states the minimum commitment, the payment terms and the refund policy.',
        '**A red flag** is a long contract that only comes up after the trial.',
      ],
    },

    `With us, the pilot is a month to check we're a good fit, and it isn't a retainer contract. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra, and there are no refunds.`,

    `Ask what they'd change in the second batch, based on the first. The answer shows whether the agency learns from what it makes.`,

    { type: 'h3', id: 'q-never-promise', text: '12. What will you never promise?' },

    `This question tells you the most about an agency. Nobody controls the platform, the audience, your ad spend or your offer. So nobody can promise how a video will do.`,

    {
      type: 'list',
      items: [
        `**A good answer** rules out promises of views, reach, followers or sales, and explains why.`,
        '**A red flag** is a number of views, a sales figure or a "results or your money back" offer.',
      ],
    },

    `We never promise views or sales. We build each video to earn attention and serve your goal, and [our answer on results](/faq/do-you-guarantee-views) explains the rest.`,

    `Last, ask how you'll know whether it worked. A good answer starts with attention, meaning whether people stopped and kept watching. Then it looks at what they did over the following weeks.`,

    {
      type: 'widget',
      widget: 'poll',
      id: 'first-question-poll',
      props: {
        question: 'Which of the twelve would you ask first?',
        options: ['Are the people on camera strangers?', `What's in the price, and what isn't?`, 'Who owns the videos, and when?', 'What will you never promise?'],
        after: `Any of them is a good start. We'd open with the last one, because the answer shows how far you can trust the rest of the pitch.`,
      },
    },

    {
      type: 'video',
      brand: 'Clotrio',
      title: 'Two Washes',
      caption: 'Clotrio, "Two Washes". It puts strangers and a product on camera with no script, which is what all twelve questions protect.',
    },

    // ---------------------------------------------------------------- 3b. Deal-breakers
    { type: 'h2', id: 'deal-breakers', text: 'Which red flags should end the conversation?', toc: 'Deal-breakers' },

    `Three red flags should end it: actors or AI presented as strangers, no consent from the people on camera, and a promise of views or sales. You can usually fix the rest by asking again and getting the answer on paper.`,

    {
      type: 'comparison',
      title: 'Walk away, or ask again',
      left: {
        label: 'Walk away',
        items: ['Cast or generated people sold as strangers', 'No consent, or no way to show it', 'A promise of views, reach or sales', 'Answers written for people to read out'],
      },
      right: {
        label: 'Ask again, by email',
        items: ['A price with no list of what it leaves out', 'Vague timing', 'Rights that are "sorted later"', 'No word on what happens after the first batch'],
      },
      verdict: 'Problems on the left change what the video is. Problems on the right are paperwork, and paperwork can be fixed.',
    },

    `Run the answers you have so far through the decision tree below.`,

    {
      type: 'widget',
      widget: 'decisionTree',
      id: 'should-we-sign',
      props: {
        title: 'Should you sign with this agency yet?',
        intro: 'A quick way to sort your shortlist.',
        start: 'real-people',
        nodes: [
          {
            id: 'real-people',
            q: 'Did they confirm by email that everyone on camera is a stranger, not an actor or AI?',
            options: [
              { text: 'Yes', next: 'consent' },
              { text: 'No, or not clearly', next: 'walk-away' },
            ],
          },
          {
            id: 'consent',
            q: 'Can they show how everyone on camera agrees to be filmed?',
            options: [
              { text: 'Yes', next: 'promises' },
              { text: 'No', next: 'walk-away' },
            ],
          },
          {
            id: 'promises',
            q: 'Did anyone promise you views, reach or sales?',
            options: [
              { text: 'No', next: 'paperwork' },
              { text: 'Yes', next: 'walk-away' },
            ],
          },
          {
            id: 'paperwork',
            q: 'Do you have the price, what it leaves out, the rights and the timing on paper?',
            options: [
              { text: 'All of it', next: 'start-small' },
              { text: 'Some of it', next: 'ask-again' },
            ],
          },
        ],
        ends: [
          { id: 'start-small', title: 'Start small', text: 'Begin with a trial or a first batch, and judge it on attention first.', tone: 'go' },
          { id: 'ask-again', title: 'Ask again first', text: 'Send the missing questions by email and wait for written answers before you sign.', tone: 'caution' },
          { id: 'walk-away', title: 'Walk away', text: 'This problem changes the video itself, so no contract can fix it. Look elsewhere.', tone: 'stop' },
        ],
        note: `Contracts differ. Read the agreement itself before you sign, and ask a lawyer about anything you're unsure of.`,
      },
    },

    // ---------------------------------------------------------------- 4. What they should ask you
    { type: 'h2', id: 'what-they-should-ask-you', text: 'What should a good agency ask you?', toc: 'What they should ask you' },

    `A good agency asks you almost as much as you ask it. One that quotes without asking about your goal and your buyers is guessing, and a guessed brief makes a guessed video.`,

    `We lock nine points with the brand before each shoot. You can hold any agency to the same list.`,

    {
      type: 'list',
      ordered: true,
      items: [
        'The main goal',
        'The product or products to feature',
        'Who the videos are for',
        'The core message or main selling point',
        'How you want viewers to react',
        'Brand and product facts that must be right',
        'Must-haves, things to avoid and any special shoot needs',
      ],
    },

    `If a pitch skips most of these and jumps to the price, slow it down. Your answers to them shape the price as much as the number of videos does.`,

    // ---------------------------------------------------------------- 4b. First call
    { type: 'h2', id: 'first-call', text: 'What does a good first call sound like?', toc: 'A good first call' },

    `A good first call is short, and both sides ask questions. You ask the twelve questions, and they ask about your goal and your buyers. Below is an imagined example.`,

    {
      type: 'script',
      id: 'first-call-script',
      title: 'Part of a first call with a vox pop agency (an imagined example)',
      context: 'A snack brand speaks to an agency for the first time. Ten minutes in, the brand starts on the questions.',
      lines: [
        { speaker: 'Brand', text: 'Who will be on camera?' },
        { speaker: 'Agency', text: 'Strangers on the street, stopped on the day. Nobody is cast and nobody is given lines.' },
        { speaker: 'Brand', text: 'Then how do we make sure the product comes across properly?' },
        { speaker: 'Agency', text: 'Through the brief. We lock the goal, the message, the must-haves and what to avoid before the shoot. What do you most want people to notice?' },
        { speaker: 'Brand', text: `That it doesn't taste like a diet snack.` },
        { speaker: 'Agency', text: `Then a blind taste test is one idea, and we'd plan four more, each one different, and email you the plan.` },
        { speaker: 'Brand', text: 'And if the videos do badly?' },
        { speaker: 'Agency', text: `We can promise the plan and the craft. We can't promise views, so we'd judge the videos with you, starting with attention.` },
      ],
    },

    `The agency answers clearly, asks a question back and makes no promise it can't keep. Listen for that pattern, whoever you call.`,

    // ---------------------------------------------------------------- 5. Compare answers
    { type: 'h2', id: 'compare-answers', text: `How do you compare two agencies' answers?`, toc: 'Compare two answers' },

    `Compare the answers side by side, on the same twelve questions. Ask each agency to reply by email, then put the replies in two columns and mark each gap.`,

    `Where they differ, ask why. But a higher price with a clear list can cost less than a lower one with gaps. Our [guide to vox pop video costs in India](/blog/vox-pop-video-cost-india) shows how to line two quotes up item by item, so we won't repeat it.`,

    `One more check is worth the time. Ask to see videos made for a brand like yours, then look for them on that brand's own channels. Work that a brand chose to post tells you more than a reel cut for a pitch.`,

    {
      type: 'comparison',
      title: 'Two answers to the same question about rights',
      left: {
        label: 'A clear answer',
        items: ['"Usage rights for the final videos pass to you on full payment, including ads."', 'Says when', 'Says what the rights cover', 'Arrives by email'],
      },
      right: {
        label: 'A vague answer',
        items: [`"Don't worry, you can use them."`, 'No timing', 'No mention of ads', 'Said on a call'],
      },
      verdict: 'Ask for the clear version of each answer. Most agencies will give it once you ask.',
    },

    // ---------------------------------------------------------------- 5b. Prepare
    { type: 'h2', id: 'before-you-call', text: 'What should you prepare before you call an agency?', toc: 'Before you call' },

    `Before you call, note your goal, products, audience and where the videos will run. Ten minutes of notes make the first call more useful and let you compare agencies on the same brief.`,

    {
      type: 'list',
      items: [
        '**The main goal.** New people noticing you, a launch, or people who know you taking a closer look.',
        '**The products.** Which ones, and what a stranger can try, taste, smell or hold in a minute.',
        '**The audience.** Who you want watching, and who you want answering on the street.',
        '**Where the videos will run.** Your own feed, ads or both, because ads change what the edit needs.',
        '**Timing and approvals.** Your launch date, and who on your side signs off the brief.',
      ],
    },

    `Send the same notes to each agency. If one asks better questions about them than the rest, that tells you something too.`,

    // ---------------------------------------------------------------- 6. The agency check
    { type: 'h2', id: 'agency-check', text: 'How do you run an agency check?', toc: 'The agency check' },

    `Run an agency check in five steps over about a week. Most of that week is waiting for replies, so start before you need the videos.`,

    {
      type: 'steps',
      id: 'agency-check-steps',
      title: 'Run an agency check in five steps',
      intro: 'Allow about a week. Do it for each agency on your shortlist, ours included.',
      howTo: true,
      totalTime: 'P7D',
      steps: [
        { name: 'Watch their past work', text: 'Ask for a library of past videos, since a showreel only shows the best moments. Look for strangers, varied questions and unscripted reactions, lukewarm ones included.' },
        { name: 'Send the twelve questions', text: 'Email them, so the answers come back written down and you can compare them later.' },
        { name: 'Line the answers up', text: 'Use two columns and one row per question. Mark each gap and each vague reply.' },
        { name: 'Ask about the gaps', text: 'Book one short call, only about what was missing or unclear.' },
        { name: 'Start small', text: 'Try a trial or a first batch before anything long. Judge it on attention first, then on what people do over the following weeks.' },
      ],
    },

    `The checklist below holds all twelve questions. Tick them off for each agency as the replies come in.`,

    {
      type: 'widget',
      widget: 'checklist',
      id: 'twelve-questions',
      props: {
        title: 'The 12 questions, answered in writing',
        intro: 'Run it once per agency. Your ticks are saved in this browser only.',
        items: [
          { id: 'real-people', text: 'Strangers on camera, no actors or AI' },
          { id: 'who-plans', text: 'Questions planned with us; answers never scripted' },
          { id: 'message', text: 'A brief locked before each shoot', detail: 'Ask whether you can come to the shoot, too.' },
          { id: 'consent', text: 'Everyone on camera agrees to be filmed, ads included', detail: 'Ask how the agreement is recorded and which uses it covers.' },
          { id: 'price', text: `A written list of what's included and what isn't`, detail: 'Travel, gifts for participants, permits, props, raw footage, taxes and the video sizes.' },
          { id: 'trial', text: 'Trial scope and any use of trial videos agreed on paper' },
          { id: 'ideas', text: 'A different idea in each video' },
          { id: 'where-when', text: 'City, languages and typical delivery times confirmed' },
          { id: 'rights', text: 'Usage rights on paper, including ads, and when they apply', detail: 'Also ask who runs the ads.' },
          { id: 'revisions', text: 'A written revisions policy' },
          { id: 'after', text: 'What happens after the first batch, including minimums and refunds' },
          { id: 'no-promises', text: 'No promise of views, reach or sales' },
        ],
        done: 'With all twelve on paper, you can compare like with like.',
      },
    },

    { type: 'cta', text: `Want to put us through the same twelve questions? Ask them in your first message.` },

    { type: 'divider' },

    `This week, copy the twelve questions into an email and send it to each agency on your list, ours included. The replies will tell you more than any showreel.`,

    `We plan the question, the setup, who we approach and the follow-up, and we make the edit. How a stranger answers is out of our hands, and we'd rather say so before you sign. Our [video library](/video-library) shows what that looks like.`,
  ],

  faqs: [
    {
      q: 'How do I choose a vox pop agency in India?',
      a: `Watch their past work first. Then email each agency the same twelve questions, covering who is on camera, who plans the questions, how consent works, what the price leaves out, who owns the videos and what they won't promise. Compare the replies side by side, and start with a trial or a small first batch.`,
    },
    {
      q: 'What should a vox pop quote include?',
      a: `A good quote lists the number of videos, what each package includes and leaves out, taxes, payment terms, delivery timing, revisions and usage rights. It also says who plans the questions and who does the interviews. Kreators.Army packages leave out travel, thank-you gifts for the people we interview, permits, props and raw footage, and GST is extra where it applies.`,
    },
    {
      q: 'Is a trial normal for vox pop?',
      a: `Trials are common and useful. A trial shows the format on your own product before you commit to a batch. Ask for its scope, the number of videos and whether you can use them, all on paper. At Kreators.Army, most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope. Trial videos are for review only unless you buy a package.`,
    },
    {
      q: 'Who owns street interview footage?',
      a: `Ownership depends on the contract, so get the terms on paper. Often the agency delivers edited videos and the brand gets usage rights on agreed terms. Check whether those rights cover ads and when they start. At Kreators.Army, usage rights for the final videos pass to you on full payment, including ads, and raw footage isn't part of any package.`,
    },
    {
      q: 'Does a vox pop agency run the ads too?',
      a: `Not always, so ask before you compare quotes. Making the videos and running the ads are two different jobs, with different costs. Kreators.Army only makes the videos. We deliver them, and your own team or agency runs the ads and pays for them; we don't buy media or run ad accounts. Usage rights, including ads, pass to you on full payment.`,
    },
    {
      q: 'Should the agency handle consent?',
      a: `Yes. The team on the street is the one asking people to appear, so it should get and record their agreement. Ask how that works before the shoot. Everyone who appears in a Kreators.Army video agrees to be filmed and to the video being used, including in ads. India's data protection rules are being phased in, so check your current duties with a lawyer.`,
    },
    {
      q: 'How much does a vox pop agency cost?',
      a: `The cost depends on the number of videos, who plans and runs the interviews, the city, travel and what's included. Kreators.Army packages are 5, 10 or 20 videos, starting at ₹50,000 for 5, with GST extra where it applies. Our [guide to vox pop video costs in India](/blog/vox-pop-video-cost-india) compares prices line by line.`,
    },
    {
      q: 'What red flags should I watch for in a vox pop agency?',
      a: `Three red flags should end the conversation: actors or AI faces presented as strangers, no consent from the people on camera, and any promise of views, reach or sales. Others are worth a second email, such as a price with no list of what it leaves out, vague timing, or rights that will be "sorted later". Ask for each answer on paper before you sign.`,
    },
    {
      q: 'Can a vox pop use actors and still be honest?',
      a: `Only if it says so. A video with cast people can be a fine ad, but it isn't a street interview, and presenting it as one misleads viewers. If anyone on camera is paid, cast or works for the brand, India's endorsement guidelines expect a clear label. Kreators.Army films strangers, never AI or paid actors.`,
    },
    {
      q: 'How is a vox pop team different from a UGC agency?',
      a: `A user-generated content (UGC) agency supplies creators who film themselves using your product, usually to a brief. A vox pop team takes one question to the street, films many strangers reacting and edits the contrast between them. Both put everyday people on screen, but the jobs are different. Our [vox pop vs UGC comparison](/blog/vox-pop-vs-ugc) goes deeper.`,
    },
  ],

  sources: [
    {
      id: 'pib-endorsement',
      title: 'Centre releases endorsement guidelines for Celebs and Social Media Influencers',
      url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1892527',
      publisher: 'Press Information Bureau, Government of India',
      date: '2023-01-20',
      note: 'CLAIMS E26 (section 10 URL).',
    },
    {
      id: 'nielseniq-ai',
      title: 'NIQ research uncovers hidden consumer attitudes toward AI-generated ads',
      url: 'https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/',
      publisher: 'NielsenIQ',
      date: '2024-12-12',
      note: 'CLAIMS N03.',
    },
    {
      id: 'dpdp-rules',
      title: 'Govt notifies DPDP Rules; implementation planned in phases spread over 12-18 months',
      url: 'https://www.theweek.in/wire-updates/business/2025/11/14/del148-biz-dpdp-rules-ld-govt.html',
      publisher: 'PTI, via The Week',
      date: '2025-11-14',
      note: 'CLAIMS E27.',
    },
    {
      id: 'motion-winners',
      title: 'Winning ads are rare',
      url: 'https://runneth.com/library/research/creative-benchmarks-2026/winners-are-rare',
      publisher: 'Motion, Creative Benchmarks 2026',
      date: '2026',
      note: 'C06, re-opened 2026-12-01.',
    },
    {
      id: 'nielsen-trust',
      title: 'Beyond martech: building trust with consumers and engaging where sentiment is high',
      url: 'https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/',
      publisher: 'Nielsen',
      date: '2021-11',
      note: 'CLAIMS N01.',
    },
  ],

  related: ['vox-pop-video-cost-india', 'street-interview-consent-india', 'vox-pop-vs-ugc', 'what-goes-in-a-vox-pop-brief'],
};

export default post;
