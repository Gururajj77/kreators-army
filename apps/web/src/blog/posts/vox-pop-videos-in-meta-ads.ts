import type { Post } from '../types';
import meta from './vox-pop-videos-in-meta-ads.meta';

// (growth3 FMT-BN2, 2026-12-01) Paid deployment and the ad cut: the competitor's two Meta posts (the job each format does, a test of its own, time
// tied to the buying cycle, measuring the way the platform works, scaling ideas not ads; and the four-beat anatomy of a reaction ad), in our own
// words and with Meta's own help pages. Written for "whoever runs your Meta account". (growth3b, 2026-12-01) The founder confirmed "only videos":
// Kreators.Army makes and delivers the videos and the brand's own team or agency runs the ads, so the post now says so near the top and under
// Permissions. Also confirmed: consent covers use in ads, and vertical is the main format (other sizes only "ask when we confirm the scope").

const post: Post = {
  meta,

  answer: `To use vox pop videos in Meta ads, cut each one to open on the reaction, test the different ideas against each other in a campaign of their own, give the test as long as your usual buying cycle, judge first whether people stopped and kept watching, then make more of the idea that worked.`,

  takeaways: [
    `A vox pop is a way in: it earns attention and belief from people who don't know you. Let other ads do the closing.`,
    'Cut the ad version in four beats: the opening reaction, the product arriving, the verdict from more than one voice, and one clear ask.',
    'Test vox pops against each other in a campaign of their own, not against ads with months of history.',
    'Judge stop rate and hold rate first, then clicks, then sales over weeks. Last-click reports undercount an ad that introduced people.',
    'When one works, make more of the idea with new people and products, not more copies of the same ad.',
    'You need usage rights that cover ads, consent from everyone on camera and a clear label if anyone was paid or cast.',
  ],

  body: [
    `Your ad account wants new creative every week, and you've got a batch of street interviews sitting in a folder. Some did well on your feed. Now someone has asked the obvious question: can these run as ads?`,

    `They can. But an ad asks more of a video than a feed post does. It has to stop people who have never heard of you, make sense with the sound off and end on something to do.`,

    `This guide is written for whoever runs your Meta account, in-house or at an agency. It covers the job a vox pop does in an account, how to cut the ad version, how to test it fairly, what to measure and what to do when one works.`,

    `Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. We make and deliver the videos, and your own team or agency runs them as ads. We don't buy media or run ad accounts. Everything below comes from Meta's own help pages and independent research, plus what we plan into every shoot. There's a calculator for your own stop and hold rates near the middle.`,

    // ---------------------------------------------------------------- 1. The job
    { type: 'h2', id: 'the-job', text: 'What job should a vox pop do in your ad account?', toc: 'The job it does' },

    `A vox pop is a way in. It earns attention and belief from people who don't know you yet, and gives them a reason to look closer. Other ads do the explaining and the closing.`,

    `Each format in an account has its own job. Mix them up and you'll judge a video on work it was never built for.`,

    `The creative is worth the care. In Nielsen's 2017 analysis, strong creative was the overwhelming driver of an ad's success in market, accounting for up to 89% of the effect for digital ads[^nielsen-creative]. The video is the part of an ad you control most.`,

    {
      type: 'table',
      caption: 'Common ad formats and the job each usually does',
      head: ['Format', 'Its usual job', 'Who it suits'],
      rows: [
        ['Vox pop', 'Gets strangers to stop and watch people like them react', 'People who have never heard of you'],
        ['Creator video (UGC)', 'Shows the product inside a real day', 'People weighing it up'],
        ['Product demo', 'Shows how it works, step by step', 'People who need to understand it first'],
        ['Founder video', 'Shows who is behind the brand', 'People deciding whether to trust a new name'],
        ['Testimonial', 'A buyer vouching for it', 'People close to deciding'],
        ['Offer or catalogue ad', 'Turns interest into an order', 'People who already want it'],
      ],
      rowHeaders: true,
    },

    `Read the last column as the audience, not the outcome. A vox pop shown only to people who left your cart last week is being asked to do a catalogue ad's job, and it will look worse for it.`,

    `The reverse is true too. A catalogue ad shown to strangers rarely earns a second look, because they have no reason yet to care about the price.`,

    { type: 'h3', id: 'where-it-sits', text: 'Where a vox pop sits next to your other ads' },

    `Think of the account as a set of conversations with people at different distances from you. The deck below walks through one vox pop's place in it.`,

    {
      type: 'widget',
      widget: 'slides',
      id: 'account-deck',
      props: {
        title: 'One vox pop in a full ad account',
        slides: [
          { heading: 'First meeting', text: `A stranger sees people like them react to your product on a street. They don't know you yet. The vox pop's only job is to make them stop and care.` },
          { heading: 'A closer look', text: 'Some of them visit your profile or your page. Now a creator video or a demo shows the product inside a real day.' },
          { heading: 'Reassurance', text: 'People close to buying see a testimonial or reviews, from someone who already bought.' },
          { heading: 'The order', text: 'An offer or catalogue ad meets people who already want it, with a price and a button.' },
          {
            heading: 'What to judge where',
            points: ['**Vox pop:** stops and watch time', '**Creator video and demo:** clicks and time on the page', '**Offer ad:** orders and their cost'],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 2. The ad cut
    { type: 'h2', id: 'reaction-into-an-ad', text: 'How do you turn a street reaction into an ad?', toc: 'The ad cut' },

    `Keep the reaction, tighten everything around it, and add one ask at the end. An ad cut has four beats: the opening, the product, the verdict and the ask.`,

    {
      type: 'steps',
      id: 'ad-cut-steps',
      title: 'Cut an ad from a street reaction, in four beats',
      intro: 'Start from the organic cut if you have one. Every beat uses footage you already shot.',
      howTo: true,
      supplies: ['The organic cut or the logged footage', 'Your caption style', 'The one action you want people to take'],
      steps: [
        {
          name: 'Open on the reaction',
          text: 'Start on a face the moment the answer lands, or on the question itself, never on a logo card. A post in a mobile feed gets about 1.7 seconds on average, so the first frame has to be the video[^fb-attention].',
        },
        {
          name: 'Bring the product in',
          text: `Show it in someone's hand: tasted, smelt, held or guessed at. In Facebook's 2016 study, recall was strongest when ads showed the product and included conversations[^fb-attention].`,
        },
        {
          name: 'Let the verdict build',
          text: 'Give the first person their verdict in their own words, then add a second voice and a third. One answer is an opinion. Several start to feel like proof.',
        },
        {
          name: 'Make one ask',
          text: `End on one next step, such as where to get it, in words on screen and on the ad's button. One ask per video.`,
        },
      ],
    },

    `Caption every word. Feed viewing is fast and often silent, and the same Facebook study said feed video has to make sense without sound, through captions or other visual cues[^fb-attention].`,

    `Here's how the four beats sound in an imagined example for a bakery. Nothing in it happened on a real shoot.`,

    {
      type: 'script',
      id: 'ad-cut-script',
      title: 'An ad cut, beat by beat (an imagined example)',
      context: 'A blind taste test on a footpath. The host holds two buns; the viewer sees the question as a caption from the first frame.',
      lines: [
        { direction: 'Beat 1, the opening: a close shot of the first person mid-bite, eyes covered.' },
        { speaker: 'Participant 1', text: 'Wait. Is this the healthy one?' },
        { direction: 'Beat 2, the product: the blindfold comes off; the bun is in their hand, label to camera.' },
        { speaker: 'Host', text: 'Which one would you buy again?' },
        { direction: 'Beat 3, the verdict: three quick answers from three different people.' },
        { speaker: 'Participant 2', text: 'This one. No question.' },
        { speaker: 'Participant 3', text: 'I picked the other one, but this was close.' },
        { direction: 'Beat 4, the ask: one caption and the button.' },
        { direction: 'Caption: "Try it this week. Link below."' },
      ],
    },

    { type: 'h3', id: 'product-test-opening', text: 'Why a product test makes a strong opening' },

    `In our view, a product test makes the easiest ad opening: a guess, a blind taste, a sniff. The viewer gets the question and the product in the same second, and the answer is still to come.`,

    `Any of the [eleven mechanisms](/blog/eleven-ways-to-vary-a-vox-pop-batch) can open an ad. Guesses and blind tests are the easiest to follow with the sound off, because the action explains itself.`,

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Guess The Price',
      nth: 1,
      caption: 'CircleStore, "Guess The Price". The question is in the title: what do you think it costs?',
    },

    { type: 'cta', text: 'Want to see how your own product does on the street first? Most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope.' },

    // ---------------------------------------------------------------- 3. Organic vs ad cut
    { type: 'h2', id: 'organic-vs-ad-cut', text: 'What changes between an organic cut and an ad cut?', toc: 'Organic cut vs ad cut' },

    `Mostly the two ends. The middle, where the real reactions sit, stays the same. The opening gets sharper, and the ending gets an ask.`,

    {
      type: 'table',
      caption: 'The organic cut and the ad cut of the same vox pop',
      head: ['Part', 'Organic cut', 'Ad cut'],
      rows: [
        ['Opening', 'The question or a reaction', 'The strongest reaction, with the product in shot'],
        ['Length', 'As long as the story needs', 'Shorter: one idea, no detours'],
        ['Brand', 'Can wait for the end or the caption', `Visible early, in someone's hand`],
        ['Ending', 'The surprise, or a loop back to the start', 'One clear next step'],
        ['On-screen text', 'The question and captions', 'The question, captions and the ask'],
        ['Audience', 'Your followers and whoever the feed finds', 'People you pay to reach'],
      ],
      rowHeaders: true,
    },

    `If a video may run as an ad, say so in the brief, so the crew films a clean product moment and an ending that suits an ask. [How to edit vox pop videos](/blog/how-to-edit-vox-pop-videos) covers the organic edit in detail.`,

    {
      type: 'widget',
      widget: 'beforeAfter',
      id: 'two-endings',
      props: {
        title: 'One reaction, two endings',
        before: { label: 'Organic ending', text: `"I'd never have guessed that. It's actually good."`, points: ['Ends on the surprise', 'Leaves the viewer to look you up'] },
        after: { label: 'Ad ending', text: 'The same line, then one caption: "Find it at the link below."', points: ['Keeps the surprise', 'Adds one place to go'] },
        note: 'Same footage. Only the last two seconds changed.',
      },
    },

    // ---------------------------------------------------------------- 3b. Placements
    { type: 'h2', id: 'placements', text: 'Which placements suit a vox pop?', toc: 'Placements' },

    `Full-screen vertical placements suit it best, because a street interview is shot vertical and fills the phone. Vertical (9:16) is our main format: our packages deliver vertical videos ready for Reels, Shorts and other short-form feeds. If you need another size, ask when we confirm the scope.`,

    `Each placement catches people in a different mood, so check the same video against each one before it goes out.`,

    {
      type: 'table',
      caption: 'Where a vox pop ad runs, and what to check for each',
      head: ['Placement', 'What viewers are doing', 'What to check'],
      rows: [
        ['Reels', 'Swiping through full-screen video', 'The first frame, and captions clear of the buttons'],
        ['Stories', 'Tapping through in seconds', 'The ask is visible before the tap'],
        ['Feed', 'Scrolling past posts from friends', 'Faces and captions near the centre, in case of a crop'],
      ],
      rowHeaders: true,
    },

    `If you let Meta choose placements for you, preview the ad in each one before it runs. A caption that sits nicely in a Reel can hide behind a button in Stories.`,

    { type: 'h3', id: 'safe-zones', text: 'Keep faces and words in the safe middle' },

    `Buttons, the account name and the ad text sit over the top and bottom of a full-screen ad. Keep the faces, the product and the captions in the middle of the frame, and the edit survives every placement.`,

    `This is easier to plan on the street than to fix in the edit, which is why it's worth saying in the brief whether the videos will run as ads.`,

    // ---------------------------------------------------------------- 3c. Ad text
    { type: 'h2', id: 'ad-text', text: 'What should the ad text around a vox pop say?', toc: 'The ad text' },

    `Very little. The video does the talking. The text above it repeats the question, the headline names the product, and the button makes the one ask.`,

    {
      type: 'list',
      items: [
        '**Primary text:** the question that was asked on the street, so people reading before watching know what they are about to see.',
        '**Headline:** the product name, and one plain fact about it.',
        '**Button:** one action that matches the ask at the end of the video.',
      ],
    },

    `Two rules keep it honest. Never put words in a participant's mouth: a caption may quote them, not improve on them. And never present a claim in the text as if a stranger said it when they didn't.`,

    `The builder below turns your street question into a few lines of ad text you can edit.`,

    {
      type: 'widget',
      widget: 'questionBuilder',
      id: 'ad-text-builder',
      props: {
        title: 'Ad text from your street question',
        intro: 'Type the question you asked and your product. The lines fill in as you type.',
        fields: [
          { id: 'question', label: 'The question asked on the street', placeholder: 'e.g. Salt or sweet?', example: 'Salt or sweet?' },
          { id: 'product', label: 'Your product', placeholder: 'e.g. our sourdough bun', example: 'our sourdough bun' },
        ],
        templates: [
          { text: '{question} We asked people on the street, then handed them {product}.', group: 'Primary text' },
          { text: 'We asked strangers one thing: {question}', group: 'Primary text' },
          { text: '{question} Watch what happened when they tried {product}.', group: 'Primary text' },
          { text: 'Try {product}', group: 'Headline' },
          { text: '{product}, tried by strangers', group: 'Headline' },
        ],
        note: 'Keep the participants’ words exactly as they said them. Edit the text, never the answers.',
      },
    },

    // ---------------------------------------------------------------- 4. A test of their own
    { type: 'h2', id: 'a-test-of-their-own', text: 'Should vox pops get a test of their own?', toc: 'A test of their own' },

    `Yes. Give vox pops their own campaign or ad set first, and test them against each other before you put them up against your proven ads.`,

    `The reason is how budget moves. In Motion's 2026 benchmark of 578,750 Meta ads, only about 5% became "winners" that spent at least ten times their account's median[^motion-winners]. Budget piles up behind a few ads. A new video placed beside ads with months of history may barely be shown before anyone can judge it.`,

    { type: 'h3', id: 'ideas-not-tweaks', text: 'Test ideas, not tweaks' },

    `A useful test compares ideas that are clearly different: a price guess against a blind test against a debate. Two caption colours on the same video tell you almost nothing. With so few ads taking most of the budget, the odds favour more distinct ideas over more versions of one.`,

    {
      type: 'comparison',
      title: 'A new idea or a tweak',
      left: { label: 'A new idea', items: ['A price guess against a blind taste test', 'A debate against a personal story', 'A different question, asked of new people'] },
      right: { label: 'A tweak', items: ['A new caption colour', 'A different font for the question', 'The same clip, trimmed by a second'] },
      verdict: 'Test ideas first. Tweak the one that works later.',
    },

    { type: 'h3', id: 'proper-ab-test', text: 'Use a proper A/B test' },

    `When you compare two versions head to head, use Meta's own A/B test rather than switching ads on and off by hand. Meta's help page says each version goes to a separate part of the audience, so nobody sees both[^meta-ab].`,

    `The same page warns that informal testing, such as turning ad sets on and off manually, can give unreliable results, and it asks for the same budget on both sides for a fair comparison[^meta-ab].`,

    {
      type: 'widget',
      widget: 'checklist',
      id: 'test-setup',
      props: {
        title: 'Before the test goes live',
        intro: 'Tick each one off. Your ticks stay in this browser only.',
        items: [
          { id: 'one-job', text: 'The test has one job, written down', detail: 'New people noticing you, or people who know you taking a closer look. Not both.' },
          { id: 'own-campaign', text: 'The vox pops sit in a campaign or ad set of their own' },
          { id: 'distinct-ideas', text: 'Each video is a different idea, not a tweak of another' },
          { id: 'same-offer', text: 'Every version has the same offer, landing page and budget' },
          { id: 'end-date', text: 'The end date is set before the start' },
          { id: 'rights', text: 'Usage rights cover ads, and anyone paid or cast is labelled' },
        ],
        done: 'Ready. Now leave it alone until the end date.',
      },
    },

    // ---------------------------------------------------------------- 5. How long
    { type: 'h2', id: 'how-long', text: 'How long should a vox pop ad test run?', toc: 'How long to test' },

    `At least as long as people usually take to go from first seeing you to buying, and long enough to get past the first unsettled days.`,

    `Meta calls the early period of a new ad set the learning phase. Its help page says performance is less stable then, and that early results aren't necessarily a guide to later performance. An ad set usually leaves the phase after about 50 results in the week after its last significant edit[^meta-learning].`,

    `Editing during that time restarts the learning. So the rules are simple, if not easy to follow.`,

    {
      type: 'list',
      items: [
        `**Set the length before you start.** Write down the end date and keep to it, so one good or bad day doesn't decide.`,
        '**Leave it alone.** A significant edit resets the learning, so change nothing in the middle of a test.',
        '**Match your buying cycle.** A snack bought on impulse shows its effect sooner than a sofa people think about for a month.',
        '**Spend enough to learn.** A test that never reaches a meaningful number of results tells you more about luck than about the video.',
      ],
    },

    `If your budget can't get every idea to that point, test fewer ideas at a time rather than starving all of them. Two ideas tested properly beat six tested badly.`,

    { type: 'h3', id: 'when-the-test-ends', text: 'What to do when the test ends' },

    `Write down what you learned before you change anything. Note which idea won, what it opened on, how it compared with your usual ads and anything odd about the period, such as a sale or a festival.`,

    `Then move the winner into your main campaigns and start the next test. The notes matter more than they seem, because three tests from now they're the only record of why you made the next video.`,

    // ---------------------------------------------------------------- 6. What to measure
    { type: 'h2', id: 'what-to-measure', text: 'What should you measure first?', toc: 'What to measure' },

    `Attention first, then action. Ask whether people stopped, then whether they kept watching, then what they did over the following weeks.`,

    {
      type: 'definition',
      id: 'stop-rate',
      term: 'Stop rate (hook rate)',
      text: `Stop rate, often called hook rate, is the share of impressions in which the video played for at least three seconds. Meta reports the plays as "3-second video plays".`,
      source: 'meta-metrics',
    },

    {
      type: 'definition',
      id: 'hold-rate',
      term: 'Hold rate',
      text: 'Hold rate is the share of impressions that became ThruPlays. Meta counts a ThruPlay when a video plays to the end, or for at least 15 seconds.',
      source: 'meta-metrics',
    },

    `Both names are industry shorthand, not Meta's own labels, so define them the same way every time you compare. The calculator below works them out from three numbers in Ads Manager.`,

    {
      type: 'widget',
      widget: 'calculator',
      id: 'stop-and-hold',
      props: {
        title: 'Your stop rate and hold rate',
        intro: 'Copy three numbers for one ad from Ads Manager. Everything stays in your browser.',
        inputs: [
          { key: 'impressions', label: 'Impressions', default: 10000, min: 1, max: 10000000, step: 1 },
          { key: 'plays', label: '3-second video plays', default: 2500, min: 0, max: 10000000, step: 1 },
          { key: 'thruplays', label: 'ThruPlays', default: 600, min: 0, max: 10000000, step: 1 },
        ],
        outputs: [
          { key: 'stopRate', label: 'Stop rate', formula: 'round(plays / impressions * 100, 1)', format: 'percent', decimals: 1 },
          { key: 'holdRate', label: 'Hold rate', formula: 'round(thruplays / impressions * 100, 1)', format: 'percent', decimals: 1 },
          { key: 'keptWatching', label: 'Kept watching, of those who stopped', formula: 'round(thruplays / max(plays, 1) * 100, 1)', format: 'percent', decimals: 1 },
        ],
        disclaimer: 'Your own numbers, for comparison only. There is no universal good rate: compare each ad with your other ads shown to similar people.',
      },
    },

    `A high stop rate with a low hold rate usually means the opening worked and the middle didn't. A low stop rate with a high hold rate means the people who stopped liked it, so try a sharper opening on the same footage.`,

    { type: 'h3', id: 'read-the-drop-off', text: 'Read the drop-off, not just the totals' },

    `Ads Manager also shows how many plays reached 25%, 50%, 75% and 95% of the video[^meta-metrics]. Put those next to each other and you can see where people left.`,

    `A sharp fall straight after the opening means the first reaction didn't carry. A fall in the middle usually means one answer ran long. A steady line to the end means the verdict held them, and the ask is the next thing to test.`,

    { type: 'h3', id: 'then-clicks-then-sales', text: 'Then clicks, then sales over weeks' },

    `Once you know a vox pop earns attention, look at what people did: link clicks, profile visits, searches for your brand name and, over several weeks, sales. Look at them next to your other content, not one video at a time.`,

    `Be careful with last-click reports. They credit the last ad someone clicked before buying, so a video that introduced people earlier gets little credit. Before you switch a vox pop off, notice where the money is going and what happens to your other ads when it stops.`,

    `None of these numbers is a promise of anything. They're how you tell whether a video is doing its job, and our [answer on results](/faq/do-you-guarantee-views) explains why no studio can promise more.`,

    // ---------------------------------------------------------------- 7. How many
    { type: 'h2', id: 'how-many-at-once', text: 'How many vox pops should you run at once?', toc: 'How many at once' },

    `Enough clearly different ideas to give the test a chance, and no more than your budget can learn from. For many accounts that means a handful at a time, each with its own idea.`,

    `Variety is the reason to shoot vox pop in batches. Each video in one of our packages is planned around a different idea, so a batch is a set of tests, not one ad cut five ways.`,

    {
      type: 'list',
      items: [
        '**5 videos:** a first batch, with a different idea in each video.',
        '**10 videos:** twice the ideas to test, at a lower rate per video.',
        '**20 videos:** the lowest rate per video of the three, and the most ideas to test.',
      ],
    },

    `Prices for each size are on [our pricing page](/pricing), GST extra where applicable. Whatever the size, no batch comes with a promise that any one video will win. Our case for testing many ideas is in [why variety beats one perfect ad](/blog/creative-testing-with-vox-pop).`,

    // ---------------------------------------------------------------- 8. When one works
    { type: 'h2', id: 'when-one-works', text: 'What do you do when one works?', toc: 'When one works' },

    `Make more of the idea, not more copies of the ad. If a blind taste test does better than everything else, shoot more blind taste tests, with new people, new products and new places.`,

    `Copies of the same ad wear out with the same audience. A new take on a proven idea gives the account something fresh while keeping what worked.`,

    { type: 'h3', id: 'same-idea-new-people', text: 'Same idea, new people' },

    `A mechanism that comes back with a new product starts to feel like a series. Our own library shows it: BreadBerry has three blindfold videos, "Blindfold Bun", "Blindfold Milk" and "Blindfold Wheat". Each one is the same idea with a different product and different people.`,

    `When you brief the next batch, say which idea worked and ask for it again in new hands, alongside a few new ideas to test against it.`,

    {
      type: 'framework',
      id: 'creative-loop',
      name: 'The creative loop',
      tagline: 'How each batch feeds the next.',
      acronym: false,
      parts: [
        { key: '1', name: 'Hypothesis', text: 'Say what you expect the idea to do, and for whom.' },
        { key: '2', name: 'Interaction', text: 'Pick the mechanism and the question that will test it.' },
        { key: '3', name: 'Production', text: 'Shoot it on the street, with the product in hand.' },
        { key: '4', name: 'Edit', text: 'Open on the reaction, and leave room for the ask.' },
        { key: '5', name: 'Learn', text: 'Read stops, holds and actions against your other ads.' },
        { key: '6', name: 'Improve', text: 'Feed what you learned into the next question.' },
      ],
    },

    `Tell whoever makes your videos what worked and why. In our process, every batch shows us what to try next, and [how we work](/how-we-work) shows where that feeds in.`,

    // ---------------------------------------------------------------- 9. Mistakes
    { type: 'h2', id: 'mistakes', text: 'Which mistakes waste a vox pop ad budget?', toc: 'Mistakes to avoid' },

    `Most of them come from treating a vox pop like a different kind of ad. These are the ones we'd check for first.`,

    {
      type: 'list',
      ordered: true,
      items: [
        `**Judging it on last-click sales in week one.** A way-in ad rarely gets the last click. Judge attention first, then action over weeks.`,
        `**Dropping it into a proven ad set.** The budget follows the ads with history, and the new video may hardly run.`,
        '**Running the organic cut unchanged.** A slow opening and an ending with no ask waste paid impressions.',
        '**Five versions of one idea.** They test the edit, not the idea. Use different mechanisms.',
        '**Editing in the middle of the test.** Every significant edit restarts the learning.',
        '**Showing it only to warm audiences.** People who already know you need an offer, not an introduction.',
      ],
    },

    `Each of these is cheap to fix before the money goes out. Run the checklist above before every test.`,

    // ---------------------------------------------------------------- 9b. Brief
    { type: 'h2', id: 'brief-for-ads', text: 'How do you brief a shoot with ads in mind?', toc: 'Briefing for ads' },

    `Say so in the brief, before anyone films. An ad needs a few shots that an organic post can live without, and they're easy to get on the day and hard to invent afterwards.`,

    `Before every shoot we lock nine points in the brief, including the main goal, the products, the audience, the must-haves and the things to avoid. For ads, add four requests to that list.`,

    {
      type: 'list',
      items: [
        `**A clean product moment.** The product in someone's hand, label to camera, for long enough to read.`,
        '**Different openings across the batch.** Each video in a batch tries a different idea, so you can test the openings against each other.',
        '**An ending that leaves room for an ask.** A last answer that lands, with a beat after it for the caption.',
        '**Faces and the product near the middle.** So the shot survives every placement.',
      ],
    },

    `None of this scripts the answers. The people on the street stay real strangers, never AI or paid actors, and the questions and the edit follow the brief. [What goes in a vox pop brief](/blog/what-goes-in-a-vox-pop-brief) covers the rest of it.`,

    // ---------------------------------------------------------------- 10. Permissions
    { type: 'h2', id: 'permissions', text: 'What permissions do you need?', toc: 'Permissions' },

    `Three things: usage rights that cover ads, consent from everyone on camera, and a clear label if anyone in the video was paid, cast or works for you.`,

    {
      type: 'list',
      items: [
        '**Usage rights.** With Kreators.Army, usage rights are included on full payment, including ads. We make the videos, and your team or agency runs the ads. We don\'t buy media or run ad accounts.',
        `**Trial videos.** Trial videos are for review only. They can't be posted or used in ads unless you buy a package.`,
        '**Consent.** Everyone on camera in our videos agrees to be filmed and to the video being used, including in ads. For footage from anyone else, check that the consent covers ads as well as posts.',
        `**Disclosure.** If anyone in your vox pop is paid, works for you or was cast, [India's endorsement guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=1892527) expect you to say so clearly[^pib-endorsement].`,
      ],
    },

    `Meta's own advertising rules apply on top of these, so check an ad meets them before you spend. This is general information, not legal advice, and our [consent guide](/blog/street-interview-consent-india) goes further.`,

    { type: 'divider' },

    `One thing to do this week: pick the vox pop that held people longest on your feed. Cut an ad version with the four beats, and put it in a test of its own against one other idea.`,

    `We can't control how a stranger answers, and nobody controls what an auction does. You can control the idea, the cut and the test. The [real street interviews in our video library](/video-library) are a good place to find your first idea.`,
  ],

  faqs: [
    {
      q: 'Can vox pop videos run as Facebook and Instagram ads?',
      a: `Yes. A vox pop is a short vertical video, which suits Reels, Stories and the feed. Cut an ad version that opens on the reaction, shows the product early and ends on one clear ask. You need usage rights that cover ads, and anyone in the vox pop who was paid or cast should be disclosed. Kreators.Army makes the videos; your own team or agency runs the ads.`,
    },
    {
      q: 'What is a good hook rate for vox pop ads?',
      a: `There is no universal number. Hook rate, the share of impressions with at least three seconds of play, depends on the audience, the placement, the product and the account. Compare each vox pop with your own other ads shown to similar people over the same weeks. If it stops more people than what you usually run, the opening is doing its job.`,
    },
    {
      q: 'How long should a vox pop ad test run?',
      a: `At least as long as people usually take to buy from you, and past the first unsettled days. Meta says a new ad set's early results are less stable, and that it usually settles after about 50 results in a week. Set an end date before you start, and don't edit the ads while the test runs.`,
    },
    {
      q: 'Should I boost a vox pop or use Ads Manager?',
      a: `Boosting from the app is quick and fine for a first try. Ads Manager gives you more control over placements, audiences and testing, which matters once you compare several vox pops against each other. Our guide on [where to post vox pop videos](/blog/where-to-post-vox-pop-videos) compares the two routes in more detail.`,
    },
    {
      q: 'How many vox pop ads should I test at once?',
      a: `As many clearly different ideas as your budget can learn from, often a handful at a time. Five versions of one video teach you little. Five different ideas, such as a guess, a blind test and a debate, give the test more chances to find one that works. Add more ideas once your spend can support them.`,
    },
    {
      q: 'Can I use a trial video in ads?',
      a: `No. Trial videos are for review only. They can't be posted or used in ads unless you buy a package. The trial is there to show how the format works on your own product. Once a package is paid in full, usage rights for its final videos are included, including for ads.`,
    },
    {
      q: 'Do the people in a vox pop ad need to agree?',
      a: `Yes. Everyone on camera should agree to be filmed, and the consent you hold should cover ads as well as posts. Everyone in a Kreators.Army video agrees to be filmed and to the video being used, including in ads. If anyone in the video is paid, works for you or was cast, India's endorsement guidelines expect a clear label such as "advertisement". This is general information, not legal advice.`,
    },
    {
      q: 'What should the ad text say on a vox pop ad?',
      a: `Keep it short and let the video talk. Repeat the question that was asked on the street in the primary text, name the product in the headline and make one ask on the button. Never put words in a participant's mouth, and never present a claim in the ad text as if a stranger said it.`,
    },
    {
      q: 'Do vox pop ads need captions?',
      a: `Yes. Much feed viewing happens with the sound off, and Facebook's research says feed video has to make sense without sound, through captions or other visual cues. Caption every answer, show the question on screen from the first frame, and keep the words near the middle of the frame so buttons don't cover them.`,
    },
    {
      q: 'Should vox pops replace our UGC ads?',
      a: `No. Run them alongside. A vox pop is a way in for people who don't know you, while creator videos show the product in use and offer ads turn interest into orders. Replacing one with the other usually leaves a gap. Add vox pops as a new idea in the account and judge each format on its own job.`,
    },
  ],

  sources: [
    {
      id: 'fb-attention',
      title: 'Capturing attention in feed: the science behind effective video creative',
      url: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative',
      publisher: 'Facebook IQ',
      date: '2016-04-20',
      note: 'CLAIMS N06, re-opened 2026-12-01: 1.7 s on mobile; recall strongest with products shown and conversations; captions for sound-off viewing.',
    },
    {
      id: 'motion-winners',
      title: 'Winning ads are rare',
      url: 'https://runneth.com/library/research/creative-benchmarks-2026/winners-are-rare',
      publisher: 'Motion, Creative Benchmarks 2026',
      date: '2026',
      note: 'C06, re-opened 2026-12-01: ~5% of 578,750 creatives spend at least 10x their account median and $500.',
    },
    {
      id: 'meta-ab',
      title: 'About A/B testing for Meta Ads',
      url: 'https://www.facebook.com/business/help/1738164643098669',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01: nobody sees both versions; informal on/off testing not recommended; same budget for a fair comparison.',
    },
    {
      id: 'meta-learning',
      title: 'About the learning phase for ad sets in Meta Ads Manager',
      url: 'https://www.facebook.com/business/help/112167992830700',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01: less stable performance; about 50 results in the week after the last significant edit; edits reset learning.',
    },
    {
      id: 'meta-metrics',
      title: 'About video ad metrics',
      url: 'https://www.facebook.com/business/help/1792720544284355',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01: 3-second video plays; ThruPlays = played to completion or for at least 15 seconds.',
    },
    {
      id: 'nielsen-creative',
      title: 'Perspectives: want a successful ad? Get creative',
      url: 'https://www.nielsen.com/insights/2017/perspectives-want-a-successful-ad-get-creative/',
      publisher: 'Nielsen',
      date: '2017-10',
      note: 'CLAIMS N04: up to 80% for TV and 89% for digital, when creative is strong.',
    },
    {
      id: 'pib-endorsement',
      title: 'Centre releases endorsement guidelines for Celebs and Social Media Influencers',
      url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1892527',
      publisher: 'Press Information Bureau, Government of India',
      date: '2023-01-20',
      note: 'CLAIMS E26 (section 10 URL).',
    },
  ],

  related: ['how-to-edit-vox-pop-videos', 'where-to-post-vox-pop-videos', 'street-interview-hooks', 'creative-testing-with-vox-pop'],
};

export default post;
