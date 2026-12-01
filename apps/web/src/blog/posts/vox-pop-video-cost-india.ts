import type { Post } from '../types';
import meta from './vox-pop-video-cost-india.meta';

// How much does a vox pop video cost in India? (PLAN.md post 20; PDF p8-9, p16, p27-28, p33-34, p42-43). Claims follow .work/v2/blog/CLAIMS.md.
// Prices, inclusions, rules and payment steps are lib/content.ts (PACKAGES, ADD_ON, PACKAGE_INCLUDES, PRICING_RULES, PAYMENT_STEPS, LATE_PAYMENT, FAQS).
// No other supplier's prices and no market rates. The PDF's rupee figures, CPMs, ROI and CAC claims are left out. The DIY week and the minimum viable
// shoot are planning aids from the founder's playbook, never promises of speed. The package calculator reproduces shared quoteBatch(): a fee only for
// 5, 10, 20 or 20 plus whole blocks of 5; any other number shows a dash (0/0), because it is quoted in writing.

const post: Post = {
  meta,

  answer:
    "What a vox pop video costs in India depends mostly on people and time: who plans the questions, who stops strangers, the crew, locations, editing, revisions and usage rights. [Kreators.Army packages](/pricing) are ₹50,000 for 5 videos, ₹85,000 for 10 and ₹1,50,000 for 20, plus GST where it applies. Doing it yourself costs less cash and more hours.",

  takeaways: [
    "You're mostly paying for people and time. Someone plans the question, stops strangers, asks the follow-up and finds the few seconds worth keeping.",
    'Kreators.Army packages work out at ₹10,000 a video for 5, ₹8,500 for 10 and ₹7,500 for 20. GST is extra where it applies, and each package covers one brand.',
    "Doing it yourself needs a phone and a clip-on mic. The bigger cost is two people's hours, and the DIY calculator below puts a number on them.",
    "Compare options on cost per usable video, which counts only the videos you'd post. A batch you won't post is the most expensive kind.",
    'Before you sign, get the questions, revisions, rights, releases and payment terms written down. The checklist below covers 18 points.',
  ],

  body: [
    `"How much do the videos cost?" is on our FAQ page, and the answer fits on one line. It's ₹50,000 for 5 videos, ₹85,000 for 10 or ₹1,50,000 for 20, plus GST where it applies[^ka-pricing].`,

    "But one line rarely settles it. You probably have other options open already. There's an agency quote, a freelancer's day rate sent over WhatsApp, and a quiet suspicion that someone on your team could do this with a phone.",

    'This guide puts all of them on one scale. It covers what a vox pop price pays for, our packages in full and a fair sum for doing it yourself. Three calculators run on your own numbers, and an 18-point checklist compares quotes.',

    // ------------------------------------------------------------------
    { type: 'h2', id: 'the-short-answer', text: 'How much does a vox pop video cost in India?', toc: 'The short answer' },

    "With Kreators.Army, a vox pop video costs ₹10,000 in the 5 video package, ₹8,500 in the 10 and ₹7,500 in the 20, plus GST where it applies. Anyone else's price depends on what their quote includes.",

    "We won't quote other studios' or freelancers' rates, because we don't know them well enough to be fair. A bare rate card also rarely says what it leaves out. So we'll show you what goes into the work instead, and any quote you hold should start to make sense.",

    {
      type: 'definition',
      id: 'vox-pop-video',
      term: 'Vox pop video',
      text: 'A vox pop video is a short street interview. A host takes one question to the street and strangers answer on camera, without a script. The best reactions are edited into a video for Reels, Shorts or other short-form feeds, and brands use it to show how ordinary people talk about a product or idea.',
    },

    "If the format is new to you, start with [what vox pop content is](/blog/what-is-vox-pop-content).",

    "Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. So yes, we sell one of the options in this guide, and we've tried to treat the others fairly anyway, including the one where you hire nobody.",

    'There are three ways to get a street interview made, and each one bills you in a different currency.',

    {
      type: 'table',
      caption: 'Three ways to get a vox pop made, and what each asks of you',
      head: ['Route', 'What you pay with', 'Who plans and interviews', 'Suits you when'],
      rows: [
        ['Do it yourself', 'Team hours, plus a phone and a mic', 'Your own team', 'You want to learn the format and have the hours'],
        ['Hire freelancers', 'Fees you agree with each person', 'Usually you plan; they shoot or edit', 'You can direct a shoot and need extra hands'],
        ['Use a vox pop studio', 'A package fee, paid up front', 'The studio, from questions to final edit', 'You want batches without running them yourself'],
      ],
      rowHeaders: true,
    },

    'We think DIY suits a team with a founder who likes talking to strangers and someone who already edits. Without those two people, the hours land on whoever you can least spare.',

    // ------------------------------------------------------------------
    { type: 'h2', id: 'what-youre-paying-for', text: 'What are you paying for in a vox pop video?', toc: "What you're paying for" },

    "You're mostly paying for people and time, which means the question, the person who asks it, the conversations that never make the cut and the edit that finds the seconds that do. The camera is a small part of it.",

    "Each Kreators.Army package includes the same ten things[^ka-pricing]. The table shows the work behind each one, and what covering it in-house would cost you.",

    {
      type: 'table',
      caption: 'What each Kreators.Army package includes, and the work behind it',
      head: ['In each package', 'The work behind it', 'If you do it yourself'],
      rows: [
        ['Ideas, questions and moments planned around your goal', 'Writing and testing questions before anyone leaves the office', "Planning hours, usually the founder's"],
        ['Creative variety, with different questions across the batch', 'A different idea per video: a reveal, an A/B choice, a challenge', 'More questions to write and test'],
        ['An interviewer, the right people and direction on the street', 'Stopping strangers, keeping them talking, asking the follow-up', 'Someone on your team willing to do it'],
        ['A street shoot with pro framing and sound', 'Camera, mics and someone watching sound on a loud street', 'A phone, a clip-on mic and care'],
        ['Editing for short-form: strong openings, tight pacing, captions, clean endings', 'Finding the few seconds that work in a lot of footage', 'Your evenings, most likely'],
        ['Planning together before each shoot', 'Locking the objective, products, audience and must-haves', 'A brief you write for yourself'],
        ['Check-ins where useful', 'Chances to correct course before the final cut', 'Your own judgement'],
        ['Minor edit changes', 'Trims, text, sequencing and caption changes', 'More editing hours'],
        ['Vertical (9:16) videos ready for Reels, Shorts and other short-form feeds', 'Exports paced for short-form feeds', 'Export settings you learn once'],
        ['Usage rights on full payment, including ads', 'Clear terms for where the videos can run', 'Signed releases you collect yourself'],
      ],
      rowHeaders: true,
    },

    'Read the middle column again. Nearly every line is a person doing something, and the one row about kit still needs someone listening to the sound.',

    { type: 'h3', id: 'the-work-nobody-sees', text: 'The conversations you never see' },

    "A finished video might show four or five people. It doesn't show the people who walked past, said no, froze at the sight of the mic or gave the safe answer they'd give a survey.",

    "One planning rule we use, the [minimum viable shoot](/blog/vox-pop-strategy-for-indian-brands#minimum-viable-shoot), is to film at least fifteen people in a session and expect five to seven worth keeping. Treat that as a starting estimate, because the spot, the hour and the question all move it.",

    'You pay for each conversation, including the eight or ten that never reach the edit. So a quote that looks high may have budgeted for those conversations, while a quote that looks low may be planning to film six people and hope.',

    { type: 'h3', id: 'question-before-camera', text: 'Why the question matters more than the camera' },

    "A better camera won't rescue a weak question, because a stranger only gives you a few seconds. A question that's easy to start and leaves room for a story does more for the video than any lens.",

    {
      type: 'video',
      brand: 'BreadBerry',
      title: 'Blindfold Wheat',
      caption: 'BreadBerry, "Blindfold Wheat". The title gives away the whole setup, a blindfold and a product, and kit this small keeps the budget on the question and the edit.',
    },

    "A blindfold test needs a blindfold and a product. What it can't do without is a host who knows what to ask after the blindfold comes off.",

    // ------------------------------------------------------------------
    { type: 'h2', id: 'kreators-army-packages', text: 'What do Kreators.Army packages cost?', toc: 'Kreators.Army packages' },

    'Kreators.Army packages cost ₹50,000 for 5 videos, ₹85,000 for 10 and ₹1,50,000 for 20, and each package is for one brand. Beyond 20, add blocks of 5 at ₹35,000. GST is extra where it applies, and you prepay the full package fee.',

    {
      type: 'table',
      caption: 'Kreators.Army vox pop packages, before GST',
      head: ['Package', 'Fee', 'Per video'],
      rows: [
        ['5 video package', '₹50,000', '₹10,000'],
        ['10 video package', '₹85,000', '₹8,500'],
        ['20 video package', '₹1,50,000', '₹7,500'],
        ['Each block of 5 beyond 20', '₹35,000', '₹7,000'],
      ],
      rowHeaders: true,
    },

    'The table comes straight from our [pricing page](/pricing), and so do the six rules that go with each price we quote.',

    {
      type: 'list',
      items: [
        "**One brand per package.** Packages can't be combined, pooled or split across brands. That includes agencies working for several brands, so each brand needs its own package.",
        '**Beyond 20 videos,** add blocks of 5 at ₹35,000 a block (₹7,000 a video).',
        '**Quantities in between** the packages are quoted in writing before work begins.',
        '**Taxes** are extra, including GST where it applies.',
        '**Fully prepaid.** You pay the whole package fee in advance, before planning starts.',
        '**Usage rights** for the final videos pass to you on full payment.',
      ],
    },

    { type: 'h3', id: 'work-out-a-package', text: 'Work out a package' },

    'This calculator runs the same rule as the pricing page. Pick a number of videos and a number of brands.',

    {
      type: 'widget',
      widget: 'calculator',
      id: 'package-calculator',
      props: {
        title: 'Package calculator',
        intro: 'Videos move in steps of 5. A dash means the number falls between our packages, and we quote those separately before work begins.',
        inputs: [
          { key: 'videos', label: 'Videos for each brand', default: 10, min: 5, max: 60, step: 5, unit: 'videos' },
          { key: 'brands', label: 'Brands, each with its own package', default: 1, min: 1, max: 10, step: 1, unit: 'brands' },
        ],
        outputs: [
          {
            key: 'fee',
            label: 'Fee for each brand, before GST',
            formula:
              '50000 + 35000 * (floor(videos / 5) - 1) - 2500 * min(max(floor(videos / 5) - 2, 0), 2) + 0 / (1 - min(ceil(videos - 5 * floor(videos / 5)), 1)) + 0 / (floor(videos / 5) - 3)',
            format: 'inr',
          },
          { key: 'total', label: 'Total for all brands, before GST', formula: 'fee * round(brands)', format: 'inr' },
          { key: 'perVideo', label: 'Average per video, rounded', formula: 'fee / videos', format: 'inr' },
        ],
        disclaimer:
          'Package fees come from our pricing page, worked out with the same rule, before GST. Each package is for one brand and fully prepaid, and in-between quantities, such as 7 or 15 videos, get their own quote.',
      },
    },

    "The calculator won't do two things. It won't price 7 or 15 videos, because we quote in-between numbers separately and don't guess. And it won't split one package across two brands, even for an agency.",

    'A bigger batch costs less per video for a plain reason. We make a batch in one planned cycle, so the brief, the planning and the shoot set-up are largely shared, and each extra video carries less of them.',

    { type: 'cta', text: 'See the format on your own brand first, with a trial that’s usually 1 to 3 videos. It’s free, and we confirm the scope with you before we start.' },

    // ------------------------------------------------------------------
    { type: 'h2', id: 'what-moves-a-quote', text: 'What moves a vox pop quote up or down?', toc: 'What moves a quote' },

    "Scope moves a vox pop quote up or down. That covers how many videos, locations and shoot days, who is on camera, the crew, permissions, props, thank-yous for participants, revisions and how widely you'll use the videos. Each one changes the work, so each one changes the price.",

    `We won't put rupee figures on these. Rates vary by city, crew and season, and any number we gave for someone else's work would be a guess. But the table shows why two quotes for "a vox pop video" can sit far apart.`,

    {
      type: 'table',
      caption: 'What tends to move a vox pop quote',
      head: ['Factor', 'Tends to push cost up', 'Tends to keep it down'],
      rows: [
        ['Number of videos', 'One-off videos, each planned from scratch', 'A batch planned and shot in one cycle'],
        ['Locations and days', 'Several spots across a city, or several days', 'One or two spots close together'],
        ['Who asks the questions', 'A presenter hired for the day, or extra takes while a founder warms up', 'An interviewer already on the crew'],
        ['Crew and audio', 'Several cameras, a sound recordist, lights', 'One camera and a clip-on mic per speaker'],
        ['Permissions', 'Metro stations, malls and other private property', 'Spots cleared in advance, or used before'],
        ['Props and products', 'Large props, built sets, product shipping', 'A product the host can hold'],
        ['Participant thank-you', 'Costly gifts for everyone approached', 'Something small, agreed in advance'],
        ['Revisions', 'New concepts or reshoots after the shoot', 'Direction locked before filming'],
        ['Usage and rights', 'Rights priced separately for ads or long periods', 'Your uses agreed up front'],
        ['Timeline', 'A rushed date that squeezes the planning', 'Time to plan, shoot and edit properly'],
      ],
      rowHeaders: true,
    },

    'Most of those rows are decisions made before anyone films. Lock them early, and the quote has fewer surprises.',

    { type: 'h3', id: 'who-asks-the-questions', text: 'Who asks the questions' },

    "The interviewer is the line item people underrate. It takes skill to stop a stranger, keep them for a minute and ask the follow-up that turns a polite answer into a candid one.",

    "A phone can't do that part for you.",

    "With us, our interviewer asks the questions, or your founder does if you'd like them on camera with our team beside them[^ka-faq]. If the interviewer represents your brand, we agree the introduction and positioning before the shoot.",

    { type: 'h3', id: 'locations-and-permissions', text: 'Locations and permissions' },

    "Each extra spot adds travel, set-up and waiting for the right crowd, and some add paperwork too. Bengaluru's Namma Metro, for example, needs prior permission and charges a fee for shoots[^bmrcl-shoots]. Malls are private property, so ask management first.",

    'If a quote includes a metro platform or a mall atrium, it should say who gets the permission and who pays for it.',

    { type: 'h3', id: 'props-and-products', text: 'Props and products' },

    "The cheapest prop is your product. A host holding it at chest height gives people something to react to, and it's already in your warehouse. Special locations and large props are different. Because we shoot in batches, we agree those while planning and don't add them on the day[^ka-faq].",

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Dyson',
      caption: "A product-led cut from CircleStore's library, named after a single product. When the product is the prop, there's no set to build or hire.",
    },

    { type: 'h3', id: 'revisions-and-late-changes', text: 'Revisions and late changes' },

    'Revisions are where quotes quietly differ. Ours include minor changes in the edit, such as text, trims, sequencing and captions. A different concept, format or setup, new footage or a reshoot is discussed with you separately first[^ka-faq].',

    "The expensive revision is the one that needs footage nobody shot. A change of direction after the shoot can mean extra editing, revised deliverables or a reshoot. So we lock the direction, the branding and the must-haves before filming.",

    { type: 'h3', id: 'length-usage-and-rights', text: 'Length, usage and rights' },

    'Length moves the price less than people expect. YouTube Shorts and Instagram Reels both allow videos of up to three minutes[^shorts-three-minutes][^reels-three-minutes], but we cut each video as tight as its story allows. The editing time goes into finding the moment.',

    'Usage is the line to read twice. Ask each supplier where you can use the videos, for how long and when the rights pass to you, because a quote can cover organic posts and leave out ads.',

    'Ours include usage rights on full payment, for your own brand channels, Instagram, YouTube Shorts and other platforms, ads included, on the terms of your signed agreement.',

    // ------------------------------------------------------------------
    { type: 'h2', id: 'the-real-cost-of-diy', text: 'What does it really cost to do a vox pop yourself?', toc: 'What DIY costs' },

    "Doing a vox pop yourself costs less cash and more time. A phone and a clip-on mic will carry a first shoot, but the bigger bill is two people's hours, one on the street and one on the edit and everything after it.",

    'To be fair to it, doing it yourself is a sound option, and we think some brands should start that way.',

    "The format needs a good question, someone willing to ask it and someone patient enough to edit. A studio is optional.",

    { type: 'h3', id: 'the-kit', text: 'The kit' },

    'The list is short, and on a loud street the mic matters more than the camera.',

    {
      type: 'list',
      items: [
        '**A recent phone.** Shoot vertical, at the best quality your storage allows.',
        '**A wireless clip-on mic with a windshield.** Traffic and wind ruin more street footage than bad framing does.',
        "**A power bank.** A morning of filming drains a phone faster than you'd think.",
        '**A small tripod or gimbal.** It’s optional, but it steadies the wide shot.',
        "**Any phone editor that's available in India.** CapCut, popular elsewhere, has been blocked here since 2020[^capcut-ban].",
        '**Printed release forms.** You need one for each person you feature.',
      ],
    },

    'Small kit helps beyond price, too. We think someone facing a phone stays more relaxed than someone facing a rig and three crew members.',

    { type: 'h3', id: 'the-two-roles', text: 'The two roles' },

    'Running it in-house takes two people who own it: one runs the street, and the other runs everything after.',

    {
      type: 'comparison',
      title: 'Who does what on a DIY vox pop',
      left: {
        label: 'The street lead',
        items: [
          'Writes the question and the follow-up',
          'Picks the spot and the hour',
          'Asks an easy warm-up question first, then the main one',
          'Collects a signed release from everyone featured',
          'Keeps going after the fifth "no"',
        ],
      },
      right: {
        label: 'The output lead',
        items: [
          'Logs every clip and the exact phrases that landed',
          'Edits the opening, pacing, captions and ending',
          'Posts, then answers comments while people are still there',
          'Reads the numbers and suggests the next question',
        ],
      },
      verdict: 'If one person does both jobs, put both sets of hours against their name in the calculator below. The second set is the one that usually gets left out.',
    },

    { type: 'h3', id: 'costs-off-the-receipt', text: 'Costs that never show up on a receipt' },

    {
      type: 'list',
      items: [
        "**Releases and consent.** Get a signed release from everyone you feature, and tell them where the video will appear. India's data protection rules come into force in phases through 2027, so have a lawyer check your form[^dpdp-rules]. This isn't legal advice.",
        "**Under-18s.** Don't feature anyone under 18 without a parent's written consent.",
        "**Disclosure.** If anyone on camera is paid, works for you or was cast, India's endorsement guidelines expect you to say so clearly[^endorsement-guidelines].",
        "**The founder's hours.** If the founder hosts, each hour on the street is an hour away from the business.",
        "**The session that gives you nothing.** Some mornings don't work, so budget for one.",
      ],
    },

    'None of these should stop you, but each one belongs in the sum.',

    // ------------------------------------------------------------------
    { type: 'h2', id: 'diy-hours', text: 'How many hours does a DIY vox pop take?', toc: 'DIY hours' },

    'A DIY vox pop takes more hours than the shoot itself. Two hours on the street sit inside a week of planning, logging, editing, posting and reading replies. The sample week below shows where the rest goes, and the calculator after it prices your version.',

    {
      type: 'widget',
      widget: 'timeline',
      id: 'diy-week',
      props: {
        title: 'One DIY week, sketched',
        intro: 'A sample week for a two-person team, based on how we plan shoots. Treat it as a rough plan, because the first week usually runs long.',
        items: [
          {
            when: 'Monday',
            title: 'Pick one question',
            text: "Read your comments, DMs and reviews. Pick one question your buyers already argue about, and write the follow-up you'll ask after the first answer.",
            tasks: ["Write a warm-up question, something easy like which part of the city they're from", 'Choose the spot and the hour', 'Print the release forms'],
          },
          {
            when: 'Tuesday morning',
            title: 'Two hours on the street',
            text: "Take one question and one mic to one spot. Plan to talk to more people than you'll use, and keep going after the first few say no.",
          },
          {
            when: 'Tuesday afternoon',
            title: 'Log the clips',
            text: 'Put every clip in one folder. Write down the phrases that landed, word for word, and note who signed a release.',
          },
          {
            when: 'Wednesday',
            title: 'Cut the main video',
            text: 'Open on the strongest answer, keep the pacing tight, add captions and end clean. Turn the sharpest objection you heard into a carousel.',
          },
          {
            when: 'Thursday',
            title: 'Make a second piece',
            text: 'Script a slightly longer video that walks through the thinking behind the best answer.',
          },
          {
            when: 'Friday',
            title: 'Post and ask',
            text: 'Post, then ask viewers to agree or push back in the comments. Reply early, while people are still in the thread.',
          },
          {
            when: 'Saturday',
            title: 'Read the replies',
            text: 'Pick next week’s question from whatever people argued about.',
          },
          {
            when: 'Sunday',
            title: 'Rest',
            text: 'Rest. A tired host asks flat questions.',
          },
        ],
      },
    },

    'Look at where the hours go. The street takes one morning, and the rest of the week is desk work, most of it for the output lead.',

    { type: 'h3', id: 'put-a-number-on-diy', text: 'Put a number on DIY' },

    'Time is the cost people leave out of DIY sums. This calculator adds it back.',

    {
      type: 'widget',
      widget: 'calculator',
      id: 'diy-cost-calculator',
      props: {
        title: 'DIY cost calculator',
        intro: "Use your own hours and a fair value for an hour of your team's time. Count everyone on the street, host and helper alike.",
        inputs: [
          { key: 'videos', label: 'Videos you want from the batch', default: 5, min: 1, max: 40, step: 1, unit: 'videos' },
          { key: 'planHours', label: 'Planning hours: questions, spots, releases', default: 8, min: 0, max: 100, step: 1, unit: 'hours' },
          { key: 'streetHours', label: 'Street hours, added up for everyone there', default: 16, min: 0, max: 200, step: 1, unit: 'hours' },
          { key: 'editHours', label: 'Editing and caption hours for each video', default: 4, min: 0, max: 20, step: 0.5, unit: 'hours' },
          { key: 'hourValue', label: "What an hour of your team's time is worth", default: 600, min: 0, max: 10000, step: 50, unit: '₹' },
          { key: 'cash', label: 'Cash spent: kit, travel, any thank-you for participants', default: 8000, min: 0, max: 500000, step: 500, unit: '₹' },
        ],
        outputs: [
          { key: 'hours', label: 'Total hours', formula: 'planHours + streetHours + editHours * videos', format: 'number', decimals: 1, unit: 'hours' },
          { key: 'timeCost', label: 'What those hours are worth', formula: 'hours * hourValue', format: 'inr' },
          { key: 'totalCost', label: 'Time plus cash', formula: 'timeCost + cash', format: 'inr' },
          { key: 'perVideo', label: 'Time plus cash, per video', formula: 'totalCost / videos', format: 'inr' },
        ],
        disclaimer: 'Your own numbers, for planning only. The starting figures are placeholders, so don’t read them as typical costs, benchmarks or our prices.',
      },
    },

    "We'd look at the editing line first, because finding three good seconds in a long clip takes longer than people expect. We think it's also the skill that improves fastest with practice.",

    {
      type: 'comparison',
      title: 'Where each option earns its cost',
      left: {
        label: 'Doing it yourself',
        items: [
          'The lowest cash outlay',
          'You learn the format first-hand',
          'You hear every answer yourself, which is research in its own right',
          'Harder to keep up once you want more than a few videos',
        ],
      },
      right: {
        label: 'A vox pop studio like ours',
        items: [
          'Questions, interviewer, shoot and edit in one fee',
          'Variety planned across a whole batch',
          'Your team keeps its hours',
          'More cash up front, and our fee is prepaid',
        ],
      },
      verdict: 'Neither one wins for everyone. A sensible pattern is to learn the format with a small DIY shoot, then bring in help when you want batches.',
    },

    'If you go the DIY route, our [30-day system for small businesses](/blog/street-interviews-for-small-business) lays out a month of it, one theme at a time.',

    // ------------------------------------------------------------------
    { type: 'h2', id: 'cost-per-usable-video', text: 'What is the cost per usable video?', toc: 'Cost per usable video' },

    "Cost per usable video is what a batch cost you in cash and time, divided by the videos you'd post. It's fairer than price per video, because a video you won't post costs money and gives you nothing back.",

    {
      type: 'definition',
      id: 'cost-per-usable-video-term',
      term: 'Cost per usable video',
      text: 'The total cost of a batch of vox pop videos, cash and time together, divided by the number of videos from it you would publish as they are.',
    },

    "The idea comes from our own planning, which asks what each usable moment on the street costs you rather than what the production cost. We've narrowed it to whole videos, because that's what you post.",

    "Take two batches. The first costs less, but only a couple of its videos are good enough to post. The second costs more, and you'd post nearly all of it. Divide each bill by what you'd use, and the cheap batch can turn out to be the expensive one.",

    'Two rules keep the number fair.',

    {
      type: 'list',
      ordered: true,
      items: [
        `**Count only videos you'd post today, as they are.** "Fine after a reshoot" doesn't count.`,
        "**Count every cost.** Fees, kit, travel, thank-yous and your team's hours, including the hours spent reviewing.",
      ],
    },

    {
      type: 'widget',
      widget: 'calculator',
      id: 'cost-per-usable-video-calculator',
      props: {
        title: 'Cost per usable video',
        intro: "Use it on any batch, whether it's DIY, freelance or ours. Count only the videos you'd post as they are.",
        inputs: [
          { key: 'batchCost', label: 'What the batch cost you, cash plus time', default: 60000, min: 1000, max: 2000000, step: 1000, unit: '₹' },
          { key: 'finished', label: 'Finished videos in the batch', default: 10, min: 1, max: 100, step: 1, unit: 'videos' },
          { key: 'usable', label: 'Videos you would post as they are', default: 8, min: 1, max: 100, step: 1, unit: 'videos' },
          { key: 'extras', label: 'Other pieces you will make from the batch: ad cuts, stills, carousels', default: 4, min: 0, max: 200, step: 1, unit: 'pieces' },
        ],
        outputs: [
          { key: 'perFinished', label: 'Cost per finished video', formula: 'batchCost / finished', format: 'inr' },
          { key: 'perUsable', label: 'Cost per usable video', formula: 'batchCost / min(usable, finished)', format: 'inr' },
          { key: 'perPiece', label: 'Cost per piece you publish, extras included', formula: 'batchCost / (min(usable, finished) + extras)', format: 'inr' },
          { key: 'share', label: 'Share of the batch you would post', formula: 'round(min(usable, finished) / finished * 100)', format: 'percent' },
        ],
        disclaimer: 'Your own figures, for comparison only. The starting numbers are placeholders rather than benchmarks or our prices, and nothing here predicts how any video will perform.',
      },
    },

    "Leave views and sales out of this sum. They depend on your platform, audience, account history, media spend, offer and distribution, so we never promise them, and nobody quoting you should either.",

    'Extras are worth counting, though. A strong answer can also become an ad cut, a hook test or a quote on a carousel. Check your rights terms first for where and in what form you can use the footage.',

    "If you're weighing a vox pop batch against creator content, run the same sum on both. Our [vox pop vs UGC comparison](/blog/vox-pop-vs-ugc) covers the rest of that decision.",

    // ------------------------------------------------------------------
    { type: 'h2', id: 'why-the-first-shoot-costs-most', text: 'Why does the first shoot cost the most?', toc: 'Why the first shoot costs most' },

    "The first shoot costs the most because it carries all the set-up. You're writing questions from scratch, finding spots, settling an edit style and learning what your audience reacts to. Later batches reuse most of that.",

    'Our package fees stay the same from batch to batch. Only the batch size changes them.',

    'What changes from batch to batch is how much is already decided. Whoever runs the shoot, five things carry over:',

    {
      type: 'list',
      items: [
        '**The question bank.** You learn which questions get stories and which get shrugs.',
        '**The spot map.** You find which spots and hours bring the people you want, and which bring only people in a rush.',
        '**The edit style.** Caption style, opening pattern and pacing settle after a few videos.',
        '**The brief.** Your must-haves and things to avoid are written once, then tightened.',
        "**The review rhythm.** One main contact who gathers everyone's feedback makes each round quicker.",
      ],
    },

    'We work in a creative loop: hypothesis, interaction, production, edit, learn, improve. So the last step of each batch feeds the first step of the next.',

    "For DIY, the same logic applies even more. Your first week includes learning the kit, the edit and your own nerves, so don't judge the format on week one's cost per video.",

    "With a studio, that's the reason a trial exists: you see the format on your own brand before you commit to a batch.",

    // ------------------------------------------------------------------
    { type: 'h2', id: 'how-to-compare-quotes', text: 'How do you compare two vox pop quotes?', toc: 'How to compare quotes' },

    'Line two quotes up item by item, because two quotes for "10 vox pop videos" can describe very different jobs. The gap sits in who writes the questions, who interviews, how many people are approached, revisions, rights, releases and when the money is due.',

    'Use the checklist on each quote you hold, ours included, and tick only what the supplier has written down.',

    'Anything left unticked is a question for your next call. Before you compare prices at all, ask the [12 questions we\'d ask any vox pop agency](/blog/questions-to-ask-a-vox-pop-agency).',

    {
      type: 'widget',
      widget: 'checklist',
      id: 'quote-comparison-checklist',
      props: {
        title: 'Quote comparison checklist',
        intro: 'Run it once per quote. Your ticks are saved in this browser only.',
        items: [
          { id: 'who-writes', text: 'Who writes the questions and concepts?', detail: 'Ask how they would plan one video: the question, the follow-up and the idea, such as a reveal or an A/B choice.' },
          { id: 'who-interviews', text: 'Who interviews on camera, and who are they speaking for?', detail: 'Their interviewer, a freelancer or your founder. Agree the introduction before the shoot.' },
          { id: 'how-many-approached', text: 'How many people will they talk to for each video?', detail: 'More conversations than videos is normal. Ask how they choose who to approach.' },
          {
            id: 'real-or-cast',
            text: 'Are the people real passers-by, or cast?',
            detail: "Cast or paid people are a different product. If anyone has a material connection to the brand, India's endorsement guidelines expect clear disclosure[^asci-influencer].",
          },
          { id: 'variety', text: 'Does each video get its own idea, or is one question repeated?', detail: 'A batch of the same question in different places wears thin quickly.' },
          { id: 'crew-audio', text: 'What crew and kit come on the day?', detail: 'Ask about audio first. On a busy footpath, a clip-on mic per speaker matters more than a better camera.' },
          { id: 'locations', text: 'How many locations and shoot days are included?', detail: "Ask who arranges permission where it's needed, such as a metro station or a mall." },
          { id: 'thank-you', text: 'Is there a thank-you for participants, and who pays for it?', detail: 'A simple thank-you helps people stop. It should never decide what they say.' },
          { id: 'edit', text: 'What does the edit include?', detail: 'Strong openings, tight pacing, captions, clean endings and vertical exports for Reels and Shorts.' },
          { id: 'revisions', text: 'What counts as a revision, and what counts as a new concept?', detail: 'Get the line written down, with trims and captions on one side and new footage and reshoots on the other.' },
          { id: 'raw-footage', text: 'Is raw footage delivered, and on what terms?' },
          { id: 'rights', text: 'Where can you use the videos, for how long, and when do the rights pass to you?', detail: 'Organic posts and ads are different uses. Check that both are covered.' },
          { id: 'releases', text: 'Who collects signed releases from everyone featured?', detail: "Nobody under 18 on camera without a parent's written consent." },
          { id: 'timeline', text: 'When is the delivery timeline confirmed, and in which document?' },
          { id: 'payment', text: 'When is the money due, and what happens if a payment is late?' },
          { id: 'tax', text: 'Is the price before or after GST?' },
          { id: 'brands', text: 'Does the quote cover one brand or several?', detail: "Agencies: check whether a package can be shared. Ours can't." },
          { id: 'trial', text: 'Can you see the format on your own brand first, with the trial terms written down?' },
        ],
        done: 'That’s all 18. Now put each quote through the cost per usable video calculator above.',
      },
    },

    {
      type: 'callout',
      tone: 'warning',
      title: 'What makes a low quote expensive later',
      text: 'Watch for these three, because each one turns a saving into a second bill.',
      items: [
        'Revisions that cover trims but not a missing shot, so a late change becomes a reshoot.',
        'Rights that cover organic posts but not ads, or only for a short period.',
        'Cast people presented as strangers, which you would have to disclose.',
      ],
    },

    "And a higher quote can be cheaper than it looks when you'd post nearly every video in the batch.",

    // ------------------------------------------------------------------
    { type: 'h2', id: 'is-the-trial-paid', text: 'Is the trial paid?', toc: 'Is the trial paid?' },

    "No, the trial isn't paid. It's free unless we agree otherwise in writing before it starts, and it's usually 1 to 3 videos. We confirm the scope in writing too. Ask about a trial for your brand, and we'll set out the terms.",

    'Our [FAQ answer on trial terms](/faq/is-the-trial-free) has the short version, and two more things are worth knowing before you plan around it.',

    {
      type: 'list',
      items: [
        "**Trial videos are for review only.** They can't be posted or used in ads unless you buy a package.",
        '**Nothing in the trial commits either of us** to a package.',
      ],
    },

    'So use the trial to judge the format on your own product. Your first posts come from a paid package.',

    '[How the trial works](/trial) has the detail. The short brief asks for your objective, how prominent the brand should be, what each video must include, a simple brand guide and 3 to 5 reference videos.',

    // ------------------------------------------------------------------
    { type: 'h2', id: 'how-payment-works', text: 'How does payment work?', toc: 'How payment works' },

    'You pay the whole package fee in advance, and production begins when the payment arrives.',

    {
      type: 'steps',
      id: 'payment-steps',
      title: 'How payment works, in four steps',
      steps: [
        { name: 'Confirm and sign', text: 'Confirm the package and sign the pilot agreement.' },
        { name: 'Receive the invoice', text: 'Expect an invoice from us for the package fee, with GST added where it applies.' },
        { name: 'Pay in advance', text: 'Pay the full package fee in advance, before planning or filming begins.' },
        { name: 'Start production', text: 'Production begins when the payment arrives. A batch usually takes 14 to 21 days, and the exact delivery dates are confirmed in the pilot agreement once planning is done.' },
      ],
    },

    {
      type: 'callout',
      tone: 'note',
      title: 'If a payment is late or partial',
      text: 'The pilot agreement sets out what happens, along with the delivery terms. There are no refunds.',
      items: ['Work may be paused', 'We may hold back the edited videos', 'Usage rights stay on hold'],
    },

    "Plan your cash flow around that. A 10 video package means ₹85,000 plus GST where it applies, paid before planning starts.",

    "If we carry on after the pilot, it's on a retainer: 3 months minimum, paid monthly at the prices on our [pricing page](/pricing). Taxes are extra.",

    // ------------------------------------------------------------------
    { type: 'h2', id: 'before-you-ask-for-quotes', text: 'What should you do before asking for quotes?', toc: 'Before you ask for quotes' },

    "Before asking for quotes, run your own numbers. Put your team's hours into the DIY calculator, decide how many videos you'd post in a month, and write down one question you'd want strangers to answer.",

    `Don't skip the question. Try it on the next two people who walk into your office or shop, and if one of them starts with "Once, I…" rather than "It's fine", you have a street question. Send it with each quote request, so each supplier can price a specific shoot instead of a vague idea.`,

    'Each batch we make starts from a brief, and a question like that is a good first line for one. To see the format on your own brand first, [request a trial video](/contact).',
  ],

  faqs: [
    {
      q: 'How much does one vox pop video cost?',
      a: 'With Kreators.Army, one vox pop video works out at ₹10,000 in the 5 video package (₹50,000), ₹8,500 in the 10 (₹85,000) and ₹7,500 in the 20 (₹1,50,000). Add GST where it applies. Other suppliers price differently, and their per-video figure depends on what the quote leaves in or out. [Our pricing FAQ](/faq/how-much-does-it-cost) has the short version.',
    },
    {
      q: 'Is GST included in the price?',
      a: "No. Taxes are extra on Kreators.Army fees, including GST where it applies, so GST is added to the package fee on the invoice. When you compare suppliers, check whether each quote is before or after tax, because two quotes can look further apart than they are when only one includes GST.",
    },
    {
      q: 'Can I order 7 or 15 videos?',
      a: 'Yes, but not at a listed price. Quantities between the packages get a written quote before work begins. The listed packages are 5, 10 and 20 videos for one brand, and beyond 20 you add blocks of 5 at ₹35,000 a block (₹7,000 a video), plus GST where it applies.',
    },
    {
      q: 'Can an agency split a package across brands?',
      a: "No. Each Kreators.Army package is for one brand, and packages can't be combined, pooled or split across brands. That includes agencies working with several brands, so each brand needs its own package. The fee is set per brand because each one gets its own planning, questions and shoot.",
    },
    {
      q: 'Is it a monthly plan?',
      a: "After the pilot, yes. Kreators.Army starts with a pilot, which is one batch of videos for one brand, paid in full in advance. The pilot is a month to check we're a good fit, and it isn't a retainer. If we carry on after it, the retainer is 3 months minimum, paid monthly at the prices on our pricing page. Taxes are extra.",
    },
    {
      q: 'Do you charge for the trial?',
      a: "No. Most Kreators.Army trials are 1 to 3 videos. They're free unless we agree otherwise in writing before they start, and we confirm the scope with you first. You can review the trial videos, but they can't be posted or used in ads unless you buy a package. Treat the trial as a test of the format on your own product.",
    },
    {
      q: 'Do people get paid for street interviews?',
      a: 'Sometimes. On a Kreators.Army shoot, a simple incentive, ideally something physical or redeemable on the spot, can help people stop and spend a minute with the host. It never decides what they say, and we agree the exact incentive with you while planning. Thank-you gifts aren’t included in the package price. On a DIY shoot, put it in the cash line of the calculator, and give everyone the same thing whatever they answer.',
    },
    {
      q: "What's included in every package?",
      a: 'A Kreators.Army package always includes the same ten things. Before the shoot: ideas, questions and moments planned around your goal, variety across the batch, and planning together. On the street: the interviewer, the right people, direction, and pro framing and sound. After it: short-form editing with captions, check-ins where useful, minor edit changes, vertical videos and usage rights on full payment, including ads. Not included: travel, thank-you gifts for participants, permits, props and raw footage.',
    },
    {
      q: 'Who owns the videos?',
      a: "On full payment, usage rights for the final videos pass to you. Your signed agreement sets the exact terms, so read that clause before you sign. After that, the videos can run on your own brand channels and across Instagram, YouTube Shorts and other platforms, including ads. You don't need to post them on our channel. Trial videos are different, because they're for review only and can't be posted or used in ads unless you buy a package.",
    },
    {
      q: 'Is doing it yourself cheaper?',
      a: 'In cash, doing it yourself is usually cheaper. A phone, a clip-on mic and a power bank will carry a first shoot. In time, it costs more, because someone has to plan the questions, stop strangers, collect releases and edit. Put your hours into the DIY calculator in this guide, then compare the result with any quote on cost per usable video.',
    },
  ],

  sources: [
    {
      id: 'ka-pricing',
      title: 'Pricing',
      url: '/pricing',
      publisher: 'Kreators.Army',
      note: 'lib/content.ts PACKAGES, ADD_ON, PACKAGE_INCLUDES, PRICING_RULES and PAYMENT_STEPS: the fees, per-video rates, blocks of 5, GST, one brand per package, prepayment.',
    },
    {
      id: 'ka-faq',
      title: 'Frequently asked questions',
      url: '/faq',
      publisher: 'Kreators.Army',
      note: 'lib/content.ts FAQS: who asks the questions, participant incentives, revisions, changes after the shoot, special locations and props, where the videos can be used, the trial.',
    },
    {
      id: 'bmrcl-shoots',
      title: 'Bengaluru: After 4 years, BMRCL allows film shooting in metro trains and premises',
      url: 'https://www.thenewsminute.com/karnataka/bengaluru-after-4-years-bmrcl-allows-film-shooting-in-metro-trains-and-premises',
      publisher: 'The News Minute',
      date: '2023-11-25',
      note: 'CLAIMS P06: Namma Metro shoots need prior permission and a fee.',
    },
    {
      id: 'shorts-three-minutes',
      title: 'YouTube is letting Shorts be longer',
      url: 'https://www.tubefilter.com/2024/10/03/youtube-shorts-three-minutes-max-length-redesign-trends-templates/',
      publisher: 'Tubefilter',
      date: '2024-10-03',
      note: 'CLAIMS E20: vertical or square uploads of up to 3 minutes count as Shorts from 15 October 2024.',
    },
    {
      id: 'reels-three-minutes',
      title: 'Instagram expands Reels length to 3 minutes following creator feedback',
      url: 'https://lindseygamble.com/blog/instagram-three-minute-reels',
      publisher: 'Lindsey Gamble',
      date: '2025-01',
      note: 'CLAIMS E21: Instagram extended Reels to 3 minutes in January 2025 (Adam Mosseri).',
    },
    {
      id: 'capcut-ban',
      title: "Xiaomi Browser, ByteDance's CapCut among 47 Chinese apps banned by India last week",
      url: 'https://inc42.com/buzz/xiaomi-browser-bytedances-capcut-among-47-chinese-apps-banned-by-india-last-week',
      publisher: 'Inc42',
      date: '2020-08-05',
      note: 'CLAIMS P04: CapCut has been blocked in India since 2020.',
    },
    {
      id: 'dpdp-rules',
      title: 'Govt notifies DPDP Rules implementation planned in phases spread over 12-18 months',
      url: 'https://www.theweek.in/wire-updates/business/2025/11/14/del148-biz-dpdp-rules-ld-govt.html',
      publisher: 'PTI, via The Week',
      date: '2025-11-14',
      note: 'CLAIMS P07: DPDP Rules notified November 2025; consent and notice duties phase in through 2027.',
    },
    {
      id: 'endorsement-guidelines',
      title: 'Centre releases endorsement guidelines for Celebs and Social Media Influencers',
      url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1892527',
      publisher: 'Press Information Bureau, Government of India',
      date: '2023-01-20',
      note: 'CLAIMS E26: disclose any material connection with labels such as "advertisement", "sponsored" or "paid promotion".',
    },
    {
      id: 'asci-influencer',
      title: 'Guidelines for influencer advertising in digital media',
      url: 'https://www.ascionline.in/social/wp-content/uploads/2025/04/ASCI-Influencer-Guidelines.pdf',
      publisher: 'Advertising Standards Council of India',
      note: 'CLAIMS 5.7 and E26: material connections must be disclosed clearly.',
    },
  ],

  related: ['vox-pop-vs-ugc', 'street-interviews-for-small-business', 'what-goes-in-a-vox-pop-brief', 'how-a-vox-pop-shoot-works'],
};

export default post;
