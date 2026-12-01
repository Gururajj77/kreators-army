import type { Post } from '../types';
import meta from './questions-to-ask-a-vox-pop-agency.meta';

// (growth3 FMT-BN3, 2026-12-01) The buyer guide: the competitor's "questions to ask before hiring" and "what to look for in a short-form agency"
// posts (hidden costs, then the questions), in our own words, with our own answers from lib/content.ts FACTS, PACKAGE_INCLUDES and NOT_INCLUDED.
// Their "prove you lower cost per acquisition" and "reporting" questions are left out: we never promise results and offer no reporting.
// Never name another agency.
// (growth3b, 2026-12-01) The founder's answers fold into the twelve (still exactly twelve, none swapped): can we come to the shoot -> question 3
// (street shoots are crew-only; /founders puts the client's founder on camera, /events films at the client's event); consent covers ads -> 4;
// vertical is the main format, other sizes asked about at scope -> 5; trial ready 7 to 14 days after scope confirmation -> 6 and 8; a paid
// batch usually 14 to 21 days -> 8; only videos, the brand's own team or agency runs the ads -> 9 and a new FAQ.

const post: Post = {
  meta,

  answer: `Before you hire a vox pop agency, ask who will be on camera, who writes the questions, how the message stays on brief, what the price leaves out, who owns the videos, who runs the ads, how long a batch takes and what they will never promise. Clear written answers are a good sign.`,

  takeaways: [
    'Ask who is on camera first. Real strangers, actors and AI faces make three very different videos, and only one is a street interview.',
    'A good agency plans the questions and never scripts the answers. Your message stays on brief through the brief, not through lines.',
    'Get the price in writing with what it leaves out. Travel, thank-you gifts, permits, props and raw footage are the usual gaps.',
    'Know who owns the videos and when, who runs the ads, and whether trial videos may be used anywhere.',
    'Treat any promise of views, reach or sales as a red flag. Nobody controls the platform or the audience.',
  ],

  body: [
    `Most bad vox pop shoots go wrong before the first stranger is stopped. The agency cast actors, wrote the answers, skipped the consent or sent a price that left out half the job. All of it was visible at the pitch, if someone had asked.`,

    `This guide gives you the twelve questions we'd ask any vox pop or street interview team in India, what a good answer sounds like and the red flags to listen for.`,

    `We answer each one ourselves too, with a link, because a list like this is only fair if we hold ourselves to it. Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands.`,

    `You'll also find a one-screen table of all twelve, a five-step agency check and a checklist that remembers your ticks.`,

    // ---------------------------------------------------------------- 1. The short list
    { type: 'h2', id: 'what-to-ask', text: 'What should you ask a vox pop agency before you sign?', toc: 'The short list' },

    `Ask about the people, the plan, the price, the rights and the promises. Those five areas cover the ways a vox pop shoot usually goes wrong, and an agency that answers them clearly in writing is usually easy to work with.`,

    {
      type: 'table',
      caption: 'The 12 questions at a glance',
      head: ['Question', 'A good answer', 'A red flag'],
      rows: [
        ['Are the people real strangers?', 'Yes, never actors or AI', 'Vague talk of "talent" or avatars'],
        ['Who plans the questions and the answers?', 'Questions planned with you; answers never scripted', 'Answers written in advance'],
        ['How do we keep control, and can we come along?', 'A brief locked before every shoot, and a clear answer on attending', '"Leave it to us on the day"'],
        ['Does everyone agree to be filmed, ads included?', 'Yes, every person on camera, for every use', `"It's a public place, so no need"`],
        [`What is in the price, and what isn't?`, 'A written list of both', 'One number and no list'],
        ['Is there a trial, and can we use it?', 'Scope and use agreed in writing', 'Trial terms nobody writes down'],
        ['How many different ideas per batch?', 'A different idea in each video', 'One question, many cuts'],
        ['Where, in which languages, how fast?', 'A city, languages and a typical range', 'No dates until you pay'],
        ['Who owns the videos, and when?', 'You, on clear written terms', `"We'll sort the rights out later"`],
        ['What if a video misses the brief?', 'A written revisions policy', 'Endless changes promised, or none'],
        ['What happens after the first batch?', 'Clear terms for what comes next', 'A lock-in nobody mentioned'],
        ['What will you never promise?', 'Views, reach or sales', 'A promise of results'],
      ],
      rowHeaders: true,
    },

    `Use the table as a shortlist on your first call. The sections below take each question in turn, starting with the four ways a cheap shoot ends up costing more.`,

    // ---------------------------------------------------------------- 2. Hidden costs
    { type: 'h2', id: 'cheap-gets-expensive', text: 'How does a cheap vox pop shoot get expensive?', toc: 'Hidden costs' },

    `When the videos can't be used, read as ads or all say the same thing. A low quote can cost more than a high one if any of these four turns up after the shoot.`,

    { type: 'h3', id: 'actors-or-script', text: 'Actors, or a script that reads as an ad' },

    `Some "street interviews" use people who were cast and given lines. Viewers notice the polish, and the video loses the one thing a vox pop has over a studio ad: a reaction nobody planned.`,

    `There's a legal side too. If anyone on camera is paid, cast or works for you, [India's endorsement guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=1892527) expect you to say so clearly, with labels such as "advertisement" or "paid promotion"[^pib-endorsement].`,

    { type: 'h3', id: 'ai-faces', text: 'AI faces viewers can spot' },

    `Generated people are cheap to make and easy to spot. In NielsenIQ's 2024 study of more than 2,000 people, viewers identified most AI-made ads and found them more annoying, boring and confusing than other ads[^nielseniq-ai]. Presented as real strangers, they also mislead the viewer about what they're watching.`,

    { type: 'h3', id: 'no-consent', text: `No consent, so footage you can't use` },

    `A clip of someone who never agreed to be filmed is a risk you carry, not the agency. India notified its data protection rules in November 2025, with duties phased in over the following 12 to 18 months[^dpdp-rules]. Ask how consent is recorded before the shoot, not after. This is general information, not legal advice.`,

    { type: 'h3', id: 'one-idea-repeated', text: 'One idea, repeated' },

    `A batch of ten videos that asks the same question ten times is one test, not ten. Most ads never take off: in Motion's 2026 benchmark of 578,750 Meta ads, about 5% became "winners"[^motion-winners]. Different ideas give you more chances. Repeats give you the same chance again.`,

    {
      type: 'callout',
      tone: 'tip',
      title: 'Price the risk, not just the videos',
      text: 'Before comparing two quotes, ask of each: if this goes wrong, which of the four is most likely? The cheaper quote is only cheaper if the videos can run.',
    },

    // ---------------------------------------------------------------- 3. The 12 questions
    { type: 'h2', id: 'the-12-questions', text: 'Which questions cover the people and the plan?', toc: 'Questions 1 to 4: people and plan' },

    `The first four: who is on camera, who plans what, how your message stays on brief and whether everyone agreed to be filmed. Get these wrong and nothing else in the quote matters.`,

    `Each question below has five parts: why it matters, what a good answer sounds like, the red flag, our own answer with a link, and a follow-up to ask next. Read our answers as one example of a clear reply, not the only right one.`,

    { type: 'h3', id: 'q-real-people', text: '1. Are the people on camera real strangers, or actors or AI?' },

    `This decides what you're buying. A street interview's whole claim is that these people were stopped, asked and answered. People trust people: in Nielsen's 2021 survey of more than 40,000 people, 88% trusted recommendations from people they know above any other channel[^nielsen-trust]. Cast or generated faces throw that away.`,

    {
      type: 'list',
      items: [
        '**A good answer:** real members of the public, stopped on the day, never actors or AI.',
        '**A red flag:** talk of "talent", "real-looking" people or avatars, or a reluctance to say.',
        '**How we answer:** real strangers, never AI or paid actors. See [are these real people?](/faq/are-these-real-people)',
        `**Ask next:** how do you find the people, and what do you tell them before you film? A clear answer names the place, the approach and what people are told about the brand.`,
      ],
    },

    { type: 'h3', id: 'q-who-plans', text: '2. Who plans the questions, and who writes the answers?' },

    `Good vox pop is planned hard and answered freely. The agency should own the questions, the setup and the follow-ups. Nobody should own the answers.`,

    {
      type: 'list',
      items: [
        '**A good answer:** the questions and follow-ups are planned with you; the answers are whatever people say.',
        '**A red flag:** answers "prepared" in advance, or people told what to say before the camera rolls.',
        '**How we answer:** our interviewer, or your founder if you\'d like them on camera, asks the questions we planned with you, and the answers are never scripted. See [are the answers scripted?](/faq/are-the-answers-scripted)',
        `**Ask next:** what do you do when a first answer is polite and flat? A good interviewer has a follow-up ready, and the best clip usually comes from the second answer.`,
      ],
    },

    { type: 'h3', id: 'q-message', text: '3. How do we keep control of the message, and can we come to the shoot?' },

    `You can't script a stranger, so control has to come from somewhere else: the brief, the question and the edit. Ask where the agency puts it, and who will be there on the day.`,

    {
      type: 'list',
      items: [
        '**A good answer:** a brief locked before the shoot, covering the goal, the products, the message, the must-haves and the things to avoid, and a clear answer on whether you can come along.',
        '**A red flag:** "leave it to us on the day", with nothing written down.',
        '**How we answer:** before each shoot we lock your goal, the products, your key message, the must-haves and the things to avoid. [What goes in a vox pop brief](/blog/what-goes-in-a-vox-pop-brief) lists all nine points. Street shoots are run by our crew only, and clients don\'t come along. A [founder video](/founders) is different: your founder is on camera. [Event videos](/events) are filmed at your own event, which your team runs.',
        `**Ask next:** who signs off the brief, and can it change after the shoot? Late changes may need new footage, so the answer should say what is locked and when.`,
      ],
    },

    { type: 'h3', id: 'q-consent', text: '4. Does everyone on camera agree to be filmed, and does that cover ads?' },

    `Consent protects the people on camera first and your brand second. A clip you can't show consent for is a clip you shouldn't run, however good the answer.`,

    {
      type: 'list',
      items: [
        '**A good answer:** yes, everyone who appears agrees, the agreement covers every use you\'re paying for, including ads, and the team can tell you how it\'s recorded.',
        `**A red flag:** "it's a public place, so we don't need to ask".`,
        '**How we answer:** everyone on camera agrees to be filmed and to the video being used, including in ads. Our [guide to consent for street interviews](/blog/street-interview-consent-india) covers the law in India in more depth.',
        `**Ask next:** what happens if someone changes their mind after filming? Listen for a plain process, not a shrug.`,
      ],
    },

    { type: 'h2', id: 'price-and-batch', text: 'Which questions cover the price and the batch?', toc: 'Questions 5 to 8: price and batch' },

    `The next four: what the price includes and leaves out, how the trial works, how much variety a batch gives you, and where, in which languages and how fast. These are the questions that turn two similar quotes into two very different jobs.`,

    { type: 'h3', id: 'q-price', text: `5. What is in the price, and what isn't?` },

    `Two quotes for "ten videos" can describe very different jobs. The gaps hide in what the price leaves out, so ask for both lists.`,

    {
      type: 'list',
      items: [
        `**A good answer:** a written list of what's included and what isn't, with the video format and taxes stated.`,
        '**A red flag:** one number and no list, or extras that appear after the shoot.',
        `**How we answer:** every package includes planning, an interviewer and crew, a street shoot, short-form editing, minor edit changes and usage rights on full payment. The videos are vertical (9:16), our main format; if you need another size, ask when we confirm the scope. Packages leave out travel, thank-you gifts for the people we interview, permits, props and raw footage. GST is extra where applicable; see [our pricing](/pricing).`,
        `**Ask next:** what would make this quote go up after we sign? The honest answer names the usual extras, such as travel or a permit, before they arrive.`,
      ],
    },

    { type: 'h3', id: 'q-trial', text: '6. Is there a trial, and can we use the trial video?' },

    `A trial shows the format on your own product before you commit. Its terms matter as much as its existence, so ask what it covers and what you may do with it.`,

    {
      type: 'list',
      items: [
        '**A good answer:** yes, with the scope, the number of videos and any use of them agreed in writing first.',
        '**A red flag:** a trial whose scope nobody writes down.',
        `**How we answer:** most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope. They're free unless we agree otherwise in writing before we start. Trial videos are for review only: they can't be posted or used in ads unless you buy a package. See [how the trial works](/trial).`,
        `**Ask next:** what do you need from us for the trial? A short answer, such as the product, the audience and one goal, shows the agency has run trials before.`,
      ],
    },

    { type: 'h3', id: 'q-ideas', text: '7. How many different ideas will one batch give us?' },

    `A batch is only as useful as its variety. If every video asks the same question, you've paid for one idea several times over.`,

    {
      type: 'list',
      items: [
        '**A good answer:** a different idea in each video, with the mechanism named for each one.',
        '**A red flag:** one question, cut ten ways.',
        '**How we answer:** each video gets its own mechanism, such as a reveal, an A/B comparison or a challenge, and the people, backdrops and places change too. See our [eleven ways to vary a batch](/blog/eleven-ways-to-vary-a-vox-pop-batch).',
        `**Ask next:** can you show us how you would plan five videos for our product? Five different ideas on one page is a good sign. Five versions of one question isn't.`,
      ],
    },

    { type: 'h3', id: 'q-where-how-fast', text: '8. Where do you shoot, in which languages, and how fast?' },

    `Location decides who you can stop, language decides what they'll say, and timing decides whether the videos arrive before your launch.`,

    {
      type: 'list',
      items: [
        '**A good answer:** a named city, the languages they work in and a typical range for delivery, confirmed in writing.',
        `**A red flag:** no dates until after you've paid.`,
        `**How we answer:** we shoot in Bengaluru, and soon we'll shoot in other major Indian cities too, at an extra cost. We shoot in English, Hindi or Hinglish; Hindi is optional. A trial is usually ready 7 to 14 days after we confirm its scope. A paid batch usually takes 14 to 21 days; for the pilot, we confirm the exact delivery dates in the pilot agreement.`,
        `**Ask next:** what can delay the dates? Weather, permissions and late feedback are the usual answers, and a team that names them has planned around them.`,
      ],
    },

    { type: 'h2', id: 'rights-and-promises', text: 'Which questions cover rights, revisions and promises?', toc: 'Questions 9 to 12: rights and promises' },

    `The last four: who owns the videos, what happens when one misses, what comes after the first batch, and what the agency will never promise. They decide how the relationship feels three months in.`,

    { type: 'h3', id: 'q-ownership', text: '9. Who owns the videos, and when?' },

    `If you plan to run the videos as ads, you need rights that cover ads, and you need to know when those rights pass to you. Ask, too, who will run the ads: the agency, or your own team.`,

    {
      type: 'list',
      items: [
        '**A good answer:** clear usage rights in writing, including ads, the point at which they apply, and a plain answer on whether they run the ads or only make the videos.',
        `**A red flag:** "we'll sort the rights out later", or an extra fee for ads you only hear about after the shoot.`,
        `**How we answer:** usage rights for the final videos are included on full payment, including ads, on the terms of your signed agreement. We make and deliver the videos; your own team or agency runs the ads and pays for them. We don't buy media or run ad accounts. Raw footage isn't part of any package. See [where can I use the videos?](/faq/where-can-i-use-the-videos)`,
        `**Ask next:** do the rights end at any point, and do they cover every platform we use? Get both answers in the agreement itself.`,
      ],
    },

    { type: 'h3', id: 'q-misses', text: '10. What happens if a video misses the brief?' },

    `Some videos will land better than others; that's the nature of real strangers. What matters is what the agency does when one doesn't.`,

    {
      type: 'list',
      items: [
        `**A good answer:** a written revisions policy that says what's included and what costs extra.`,
        '**A red flag:** endless changes promised at the pitch, or no changes at all.',
        '**How we answer:** minor edit changes are included, such as text, trims, clip order and captions. Bigger changes, like a new idea or a reshoot, are discussed first. Delivery guarantee terms are in the pilot agreement. See [can I request revisions?](/faq/can-i-request-revisions)',
        `**Ask next:** who gives feedback, and in how many rounds? One main contact and a clear round of changes keep the edit moving.`,
      ],
    },

    { type: 'h3', id: 'q-after', text: '11. What happens after the first batch?' },

    `The first batch is a test of fit. What comes next should be clear before you sign, not sprung on you afterwards.`,

    {
      type: 'list',
      items: [
        '**A good answer:** a plain description of what follows, with the minimum commitment, the payment terms and the refund policy stated.',
        '**A red flag:** a long contract that only comes up after the trial.',
        `**How we answer:** the pilot is a month to check we're a good fit. It isn't a retainer contract. If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra, and there are no refunds.`,
        `**Ask next:** what would you change in the second batch, based on the first? The answer shows whether the agency learns from what it makes.`,
      ],
    },

    { type: 'h3', id: 'q-never-promise', text: '12. What will you never promise?' },

    `This is the question that sorts honest agencies from the rest. Nobody controls the platform, the audience, your ad spend or your offer, so nobody can promise what they'll do.`,

    {
      type: 'list',
      items: [
        '**A good answer:** they won\'t promise views, reach, followers or sales, and they explain why.',
        '**A red flag:** a number of views, a sales figure or a "results or your money back" offer.',
        '**How we answer:** we never promise views or sales. We build every video to earn attention and serve your goal. See [our answer on results](/faq/do-you-guarantee-views).',
        `**Ask next:** then how will we know if it worked? A good answer starts with attention, whether people stopped and kept watching, then looks at what they did over the following weeks.`,
      ],
    },

    {
      type: 'widget',
      widget: 'poll',
      id: 'first-question-poll',
      props: {
        question: 'Which of the twelve would you ask first?',
        options: ['Are the people real strangers?', `What is in the price, and what isn't?`, 'Who owns the videos, and when?', 'What will you never promise?'],
        after: 'Any of them is a good start. We would open with the last one, because the answer tells you how honest the rest of the pitch will be.',
      },
    },

    {
      type: 'video',
      brand: 'Clotrio',
      title: 'Two Washes',
      caption: 'Clotrio, "Two Washes". Real strangers, a real product and no script: the thing every one of the twelve questions protects.',
    },

    // ---------------------------------------------------------------- 3b. Deal-breakers
    { type: 'h2', id: 'deal-breakers', text: 'Which red flags should end the conversation?', toc: 'Deal-breakers' },

    `Three of them: actors or AI presented as real strangers, no consent from the people on camera, and a promise of views or sales. The rest can usually be fixed by asking again and getting the answer in writing.`,

    {
      type: 'comparison',
      title: 'Walk away, or ask again',
      left: {
        label: 'Walk away',
        items: ['Cast or generated people sold as strangers', 'No consent, or no way to show it', 'A promise of views, reach or sales', 'Answers written for people to read out'],
      },
      right: {
        label: 'Ask again, in writing',
        items: ['A price with no list of what it leaves out', 'Vague timing', 'Rights that are "sorted later"', 'No word on what happens after the first batch'],
      },
      verdict: 'The left column changes what the video is. The right column changes the paperwork, and paperwork can be fixed.',
    },

    `The decision tree below runs the same logic on the answers you have so far.`,

    {
      type: 'widget',
      widget: 'decisionTree',
      id: 'should-we-sign',
      props: {
        title: 'Should you sign with this agency yet?',
        intro: 'A planning aid for your shortlist, not legal advice.',
        start: 'real-people',
        nodes: [
          {
            id: 'real-people',
            q: 'Did they confirm, in writing, that everyone on camera is a real stranger, never an actor or AI?',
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
            q: 'Do you have the price, what it leaves out, the rights and the timing in writing?',
            options: [
              { text: 'All of it', next: 'start-small' },
              { text: 'Some of it', next: 'ask-again' },
            ],
          },
        ],
        ends: [
          { id: 'start-small', title: 'Start small', text: 'Begin with a trial or a first batch, and judge it on attention first.', tone: 'go' },
          { id: 'ask-again', title: 'Ask again first', text: 'Send the missing questions by email and wait for written answers before you sign.', tone: 'caution' },
          { id: 'walk-away', title: 'Walk away', text: 'This changes what the video is, not just the paperwork. Look elsewhere.', tone: 'stop' },
        ],
        note: 'Contracts differ. Read the agreement itself before you sign, and ask a lawyer about anything you are unsure of.',
      },
    },

    // ---------------------------------------------------------------- 4. What they should ask you
    { type: 'h2', id: 'what-they-should-ask-you', text: 'What should a good agency ask you?', toc: 'What they should ask you' },

    `Almost as much as you ask them. An agency that doesn't ask about your goal, your product and your audience before quoting is guessing, and a guessed brief makes a guessed video.`,

    `Before every shoot we lock nine points with the brand. You can hold any agency to the same list.`,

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

    `If a pitch skips most of these and goes straight to price, slow it down. The answers to these questions shape the price as much as the number of videos does.`,

    // ---------------------------------------------------------------- 4b. First call
    { type: 'h2', id: 'first-call', text: 'What does a good first call sound like?', toc: 'A good first call' },

    `Short, specific and two-way. You ask the twelve questions; they ask about your goal, your product and your audience. Here's an imagined example of how part of it might go. Nothing in it is a real call.`,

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
        { speaker: 'Brand', text: 'That it tastes like the real thing, not like a diet snack.' },
        { speaker: 'Agency', text: 'Then a blind taste test is one idea. We would plan four more, each different, and send the plan in writing.' },
        { speaker: 'Brand', text: 'And if the videos do badly?' },
        { speaker: 'Agency', text: 'We can promise the plan and the craft, not the views. Here is how we would judge them with you.' },
      ],
    },

    `Notice what the agency does: it answers plainly, asks a question back, and makes no promise it can't keep. That's the pattern to listen for, whoever you call.`,

    // ---------------------------------------------------------------- 5. Compare answers
    { type: 'h2', id: 'compare-answers', text: `How do you compare two agencies' answers?`, toc: 'Compare two answers' },

    `Side by side, in writing, on the same twelve questions. Ask each agency to answer by email, then put the answers in two columns and mark every gap.`,

    `Where they differ, ask why. A higher price with a clear list can cost less than a lower one with gaps. Our [guide to vox pop video costs in India](/blog/vox-pop-video-cost-india) shows how to line two quotes up item by item, so we won't repeat it here.`,

    `One more check is worth the time. Ask to see videos made for a brand like yours, then look for them on that brand's own channels. Work that a real brand chose to post tells you more than a reel cut for a pitch.`,

    {
      type: 'comparison',
      title: 'Two answers to the same question about rights',
      left: {
        label: 'A clear answer',
        items: ['"Usage rights for the final videos pass to you on full payment, including ads."', 'Says when', 'Says what the rights cover', 'Arrives in writing'],
      },
      right: {
        label: 'A vague answer',
        items: [`"Don't worry, you can use them."`, 'No timing', 'No mention of ads', 'Said on a call'],
      },
      verdict: 'Ask for the clear version of every answer. Most agencies will give it if you ask.',
    },

    // ---------------------------------------------------------------- 5b. Prepare
    { type: 'h2', id: 'before-you-call', text: 'What should you prepare before you call an agency?', toc: 'Before you call' },

    `Your goal, your products, your audience and where the videos will run. Ten minutes of notes make the first call twice as useful, and they let you compare agencies on the same brief.`,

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

    `Send the same notes to every agency. If one asks better questions about them than the others, that tells you something too.`,

    // ---------------------------------------------------------------- 6. The agency check
    { type: 'h2', id: 'agency-check', text: 'How do you run an agency check?', toc: 'The agency check' },

    `In five steps, over about a week. Most of that week is waiting for written answers, so start before you need the videos.`,

    {
      type: 'steps',
      id: 'agency-check-steps',
      title: 'Run an agency check in five steps',
      intro: 'Allow about a week. Do it for every agency on your shortlist, ours included.',
      howTo: true,
      totalTime: 'P7D',
      steps: [
        { name: 'Watch their real work', text: 'Ask for a library of past videos, not a showreel. Look for real people, varied questions and honest reactions, including the lukewarm ones.' },
        { name: 'Send the twelve questions', text: 'By email, so the answers come back in writing and you can compare them later.' },
        { name: 'Line the answers up', text: 'Two columns, one row per question. Mark every gap and every vague reply.' },
        { name: 'Ask about the gaps', text: 'One short call, only about what was missing or unclear.' },
        { name: 'Start small', text: 'A trial or a first batch before anything long. Judge it on attention first, then on what people do over the following weeks.' },
      ],
    },

    `The checklist below holds all twelve questions. Tick them off for each agency as the written answers come in.`,

    {
      type: 'widget',
      widget: 'checklist',
      id: 'twelve-questions',
      props: {
        title: 'The 12 questions, answered in writing',
        intro: 'Run it once per agency. Your ticks are saved in this browser only.',
        items: [
          { id: 'real-people', text: 'Real strangers on camera, never actors or AI' },
          { id: 'who-plans', text: 'Questions planned with us; answers never scripted' },
          { id: 'message', text: 'A brief locked before every shoot', detail: 'And a clear answer on whether you can come to the shoot.' },
          { id: 'consent', text: 'Everyone on camera agrees to be filmed, ads included', detail: 'Ask how the agreement is recorded and which uses it covers.' },
          { id: 'price', text: `A written list of what's included and what isn't`, detail: 'Travel, gifts for participants, permits, props, raw footage, taxes and the video sizes.' },
          { id: 'trial', text: 'Trial scope and any use of trial videos agreed in writing' },
          { id: 'ideas', text: 'A different idea in each video' },
          { id: 'where-when', text: 'City, languages and typical delivery times confirmed' },
          { id: 'rights', text: 'Usage rights in writing, including ads, and when they apply', detail: 'And who runs the ads: the agency, or your own team.' },
          { id: 'revisions', text: 'A written revisions policy' },
          { id: 'after', text: 'What happens after the first batch, including minimums and refunds' },
          { id: 'no-promises', text: 'No promise of views, reach or sales' },
        ],
        done: 'All twelve in writing. You can compare like with like.',
      },
    },

    { type: 'cta', text: `Want to put us through the same twelve questions? Ask them in your first message.` },

    { type: 'divider' },

    `One thing to do this week: copy the twelve questions into an email and send it to every agency on your list, ours included. The replies will tell you more than any showreel.`,

    `We control the question, the setup, who we approach, the follow-up and the edit. We can't control how a stranger answers, and we'd rather say so before you sign. The [real street interviews in our video library](/video-library) show what that looks like in practice.`,
  ],

  faqs: [
    {
      q: 'How do I choose a vox pop agency in India?',
      a: `Watch their real work, then ask each agency the same twelve questions in writing: who is on camera, who plans the questions, how consent works, what the price leaves out, who owns the videos and what they will never promise. Compare the answers side by side, and start with a trial or a small first batch.`,
    },
    {
      q: 'What should a vox pop quote include?',
      a: `The number of videos, what each package includes and leaves out, taxes, payment terms, delivery timing, revisions and usage rights. A good quote also says who plans the questions and who does the interviews. Kreators.Army packages leave out travel, thank-you gifts for participants, permits, props and raw footage, and GST is extra where applicable.`,
    },
    {
      q: 'Is a trial normal for vox pop?',
      a: `It's common, and it's useful. A trial shows the format on your own product before you commit to a batch. Ask for the scope and the number of trial videos in writing, and ask whether you may use them. At Kreators.Army, most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope, and trial videos are for review only unless you buy a package.`,
    },
    {
      q: 'Who owns street interview footage?',
      a: `It depends on the contract, so get it in writing. Usually the agency delivers edited videos and the brand gets usage rights on agreed terms. Check whether those rights cover ads and when they start. At Kreators.Army, usage rights for the final videos are included on full payment, including ads, and raw footage isn't part of any package.`,
    },
    {
      q: 'Does a vox pop agency run the ads too?',
      a: `Ask, because making the videos and running the ads are two different jobs, with different costs. Get the answer in writing before you compare quotes. Kreators.Army only makes the videos: we deliver them, and your own team or agency runs the ads and pays for them. We don't buy media or run ad accounts. Usage rights, including ads, pass to you on full payment.`,
    },
    {
      q: 'Should the agency handle consent?',
      a: `Yes. The team on the street is the one asking people to appear, so it should get and record their agreement. Ask how that works before the shoot. Everyone who appears in a Kreators.Army video agrees to be filmed and to the video being used, including in ads. India's data protection rules are being phased in, so check current duties with a lawyer. This is general information, not legal advice.`,
    },
    {
      q: 'How much does a vox pop agency cost?',
      a: `Prices vary with the number of videos, who plans and conducts the interviews, the city, travel and what is included. Kreators.Army packages are 5, 10 or 20 videos, starting at ₹50,000 for 5, with GST extra where applicable. Our [guide to vox pop video costs in India](/blog/vox-pop-video-cost-india) compares prices line by line.`,
    },
    {
      q: 'What red flags should I watch for in a vox pop agency?',
      a: `Three should end the conversation: actors or AI faces presented as real strangers, no consent from the people on camera, and any promise of views, reach or sales. Others are worth a second email: a price with no list of exclusions, vague timing and rights that will be "sorted later". Ask for each answer in writing before you sign.`,
    },
    {
      q: 'Can a vox pop use actors and still be honest?',
      a: `Only if it says so. A video with cast people can be a fine ad, but it isn't a street interview, and presenting it as one misleads viewers. If anyone on camera is paid, cast or works for the brand, India's endorsement guidelines expect a clear label. Kreators.Army films real strangers, never AI or paid actors.`,
    },
    {
      q: 'How is a vox pop team different from a UGC agency?',
      a: `A user-generated content (UGC) agency usually supplies creators who film themselves using your product, often to a brief. A vox pop team takes one question to the street, films many strangers reacting and edits the contrast between them. Both put real people on screen, but the work is different. Our [vox pop vs UGC comparison](/blog/vox-pop-vs-ugc) goes deeper.`,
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
