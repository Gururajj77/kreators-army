import type { Post } from '../types';
import meta from './vox-pop-videos-in-meta-ads.meta';

// (growth3 FMT-BN2, 2026-12-01) Paid deployment and the ad cut: the competitor's two Meta posts (the job each format does, a test of its own, time
// tied to the buying cycle, measuring the way the platform works, scaling ideas not ads; and the four-beat anatomy of a reaction ad), in our own
// words and with Meta's own help pages. Written for "whoever runs your Meta account". (growth3b, 2026-12-01) The founder confirmed "only videos":
// Kreators.Army makes and delivers the videos and the brand's own team or agency runs the ads, so the post now says so near the top and under
// Permissions. Also confirmed: consent covers use in ads, and vertical is the main format (other sizes only "ask when we confirm the scope").

const post: Post = {
  meta,

  answer: `To use vox pop videos in Meta ads, cut each one so it opens on the reaction. Test the different ideas against each other in a campaign of their own, for as long as your usual buying cycle. Judge first whether people stopped and kept watching. Then make more of the idea that worked.`,

  takeaways: [
    `A vox pop is a way in. It earns attention and belief from people who don't know you yet, and your other ads do the closing.`,
    'Cut the ad version in four beats: open on a reaction, bring the product in, let more than one voice give the verdict and end on one clear ask.',
    'Test vox pops against each other in a campaign of their own first. Mixed in with ads that have months of history, they may barely get shown.',
    'Judge stop rate and hold rate first, then clicks, then sales over weeks. Last-click reports give too little credit to the ad that introduced people.',
    'When one works, shoot the idea again with new people and new products. Repeating one ad wears it out with the same audience.',
    'Before any ad runs, you need usage rights that cover ads, consent from everyone on camera and a clear label if anyone was paid or cast.',
  ],

  body: [
    `Your ad account needs new creative every week, and a batch of street interviews is sitting in a shared folder. A few did well on your feed. Now someone on the team wants to know if they can run as ads.`,

    `They can. But an ad asks more of a video than a feed post does. It has to stop people who have never heard of you, make sense with the sound off and end on one thing to do.`,

    `This guide is for whoever runs your Meta account, in-house or at an agency. It covers the job a vox pop does there, how to cut and test the ad version, what to measure and what to do when one works.`,

    `Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. We make and deliver the videos. Your team or agency runs any ads; we don't buy media or run ad accounts. The advice below comes from Meta's own help pages, independent research and how we plan our shoots.`,

    // ---------------------------------------------------------------- 1. The job
    { type: 'h2', id: 'the-job', text: 'What job should a vox pop do in your ad account?', toc: 'The job it does' },

    `In your ad account, a vox pop is the way in. It earns attention and belief from people who don't know you yet, and it gives them a reason to look closer. Your other ads do the explaining and the closing.`,

    `Each format in an account has its own job. If you mix them up, you'll judge a video on work it wasn't built for.`,

    `So the creative deserves care. In Nielsen's 2017 analysis, strong creative was the overwhelming driver of an ad's success in market, accounting for up to 89% of the effect for digital ads[^nielsen-creative]. The video is the part of an ad you control most.`,

    {
      type: 'table',
      caption: 'Common ad formats and the job each usually does',
      head: ['Format', 'Its usual job', 'Who it suits'],
      rows: [
        ['Vox pop', 'Gets strangers to stop and watch people like them react', 'People who have never heard of you'],
        ['Creator video (UGC)', 'Shows the product in an ordinary day', 'People weighing it up'],
        ['Product demo', 'Shows how it works, step by step', 'People who need to understand it first'],
        ['Founder video', 'Shows who is behind the brand', 'People deciding whether to trust a new name'],
        ['Testimonial', 'A buyer vouching for it', 'People close to deciding'],
        ['Offer or catalogue ad', 'Turns interest into an order', 'People who already want it'],
      ],
      rowHeaders: true,
    },

    `The last column is about who sees each ad, and it doesn't predict a result. Show a vox pop only to people who left your cart last week and it's doing a catalogue ad's job, so it will look worse.`,

    `And it works the other way. A catalogue ad shown to strangers rarely earns a second look, because they have no reason yet to care about the price.`,

    { type: 'h3', id: 'where-it-sits', text: 'Where a vox pop sits next to your other ads' },

    `Think of your account as a set of conversations with people at different distances from you. The slides below show where one vox pop fits.`,

    {
      type: 'widget',
      widget: 'slides',
      id: 'account-deck',
      props: {
        title: 'One vox pop in a full ad account',
        slides: [
          { heading: 'First meeting', text: `A stranger sees people like them react to your product on a street. They don't know you yet, and the vox pop has one job: make them stop and care.` },
          { heading: 'A closer look', text: 'Some of them visit your profile or your page. Now a creator video or a demo shows the product in everyday use.' },
          { heading: 'Reassurance', text: 'People close to buying see a testimonial or reviews from someone who already bought.' },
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

    `Keep the reaction, tighten everything around it and add one ask at the end. The ad cut has four beats: the opening, the product, the verdict and the ask.`,

    {
      type: 'steps',
      id: 'ad-cut-steps',
      title: 'Cut an ad from a street reaction, in four beats',
      intro: `Start from the organic cut if you have one. Each beat uses footage you've already shot.`,
      howTo: true,
      supplies: ['The organic cut or the logged footage', 'Your caption style', 'The one action you want people to take'],
      steps: [
        {
          name: 'Open on the reaction',
          text: 'Start on a face at the moment the answer lands, or on the question itself. Keep the logo card out of the opening. A post in a mobile feed gets about 1.7 seconds on average, so the first frame has to be the video[^fb-attention].',
        },
        {
          name: 'Bring the product in',
          text: `Show it in someone's hand: tasted, smelt, held or guessed at. In Facebook's 2016 study, recall was strongest when ads showed the product and included conversations[^fb-attention].`,
        },
        {
          name: 'Let the verdict build',
          text: 'Let the first person give their verdict in their own words, then add a second voice and a third. A single answer reads as one opinion, and several start to feel like proof.',
        },
        {
          name: 'Make one ask',
          text: `End on one next step, such as where to buy it, in words on screen and on the ad's button. Keep it to one ask per video.`,
        },
      ],
    },

    `Caption every word. People watch the feed fast and often with the sound off. The same Facebook study said feed video has to make sense without sound, through captions or other visual cues[^fb-attention].`,

    `The script below is an imagined bakery example of the four beats. Nothing in it happened on a shoot.`,

    {
      type: 'script',
      id: 'ad-cut-script',
      title: 'An ad cut, beat by beat (an imagined example)',
      context: 'A blind taste test on a footpath. The host holds two buns, and the viewer sees the question as a caption from the first frame.',
      lines: [
        { direction: 'Beat 1 opens on a close shot of the first person mid-bite, eyes covered.' },
        { speaker: 'Participant 1', text: 'Wait. Is this the healthy one?' },
        { direction: 'Beat 2 brings in the product. The blindfold comes off, and the bun is in their hand, label to camera.' },
        { speaker: 'Host', text: 'Which one would you buy again?' },
        { direction: 'Beat 3 is the verdict, with three quick answers from three different people.' },
        { speaker: 'Participant 2', text: 'This one, easily.' },
        { speaker: 'Participant 3', text: 'The other one, but it was close.' },
        { direction: 'Beat 4 is the ask, with one caption and the button.' },
        { direction: 'The caption reads "Try it this week. Link below."' },
      ],
    },

    { type: 'h3', id: 'product-test-opening', text: 'Why a product test makes a strong opening' },

    `A product test makes a strong opening because the viewer gets the question and the product in the same second, with the answer still to come. We think a guess, a blind taste or a sniff is the easiest ad opening there is.`,

    `Any of the [eleven mechanisms](/blog/eleven-ways-to-vary-a-vox-pop-batch) can open an ad. Guesses and blind tests are the easiest to follow with the sound off, because the action explains itself.`,

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Guess The Price',
      nth: 1,
      caption: 'CircleStore, "Guess The Price". The title is the question: what do you think it costs?',
    },

    { type: 'cta', text: 'See how your own product does on the street first. Most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope.' },

    // ---------------------------------------------------------------- 3. Organic vs ad cut
    { type: 'h2', id: 'organic-vs-ad-cut', text: 'What changes between an organic cut and an ad cut?', toc: 'Organic cut vs ad cut' },

    `Between an organic cut and an ad cut, mostly the two ends change. The opening gets sharper and the ending gets an ask. The middle, where the reactions sit, stays the same.`,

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

    `If a video might run as an ad, say so in the brief, so the crew films a clean product moment and an ending that suits an ask. [How to edit vox pop videos](/blog/how-to-edit-vox-pop-videos) covers the organic edit in detail.`,

    {
      type: 'widget',
      widget: 'beforeAfter',
      id: 'two-endings',
      props: {
        title: 'One reaction, two endings',
        before: { label: 'Organic ending', text: `"I'd never have guessed that. Tastes good, too."`, points: ['Ends on the surprise', 'Leaves the viewer to look you up'] },
        after: { label: 'Ad ending', text: 'The same line, then one caption: "Find it at the link below."', points: ['Keeps the surprise', 'Adds one place to go'] },
        note: 'The footage is the same. Only the last two seconds changed.',
      },
    },

    // ---------------------------------------------------------------- 3b. Placements
    { type: 'h2', id: 'placements', text: 'Which placements suit a vox pop?', toc: 'Placements' },

    `Full-screen vertical placements suit a vox pop best, because it's shot vertical and fills the phone. Vertical (9:16) is our main format, and our packages deliver vertical videos ready for Reels, Shorts and other short-form feeds. Need another size? Ask when we confirm the scope.`,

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

    `Buttons, the account name and the ad text sit over the top and bottom of a full-screen ad. Keep the faces, the product and the captions in the middle of the frame, and the edit works in each placement.`,

    `It's easier to frame this on the street than to fix it in the edit.`,

    // ---------------------------------------------------------------- 3c. Ad text
    { type: 'h2', id: 'ad-text', text: 'What should the ad text around a vox pop say?', toc: 'The ad text' },

    `The ad text around a vox pop should say very little, because the video does the talking. The text above it repeats the question, the headline names the product and the button makes the one ask.`,

    {
      type: 'list',
      items: [
        `**Primary text.** Repeat the question you asked on the street, so people who read before they watch know what's coming.`,
        '**Headline.** Name the product and give one plain fact about it.',
        '**Button.** Pick one action that matches the ask at the end of the video.',
      ],
    },

    `Two rules keep the text fair to the people in it. A caption can quote a participant, but it shouldn't improve on what they said. And a claim in the ad text should never look like a stranger said it when they didn't.`,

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
        note: 'Edit the ad text as much as you like. Keep the participants’ words exactly as they said them.',
      },
    },

    // ---------------------------------------------------------------- 4. A test of their own
    { type: 'h2', id: 'a-test-of-their-own', text: 'Should vox pops get a test of their own?', toc: 'A test of their own' },

    `Yes. Give vox pops their own campaign or ad set first, and test them against each other before you put them up against your proven ads.`,

    `It comes down to how budget moves. In Motion's 2026 benchmark of 578,750 Meta ads, only about 5% became "winners" that spent at least ten times their account's median[^motion-winners]. So budget piles up behind a few ads, and a new video placed beside ads with months of history may barely be shown before anyone can judge it.`,

    { type: 'h3', id: 'ideas-not-tweaks', text: 'Test different ideas first' },

    `A useful test compares ideas that are clearly different, like a price guess against a blind test against a debate. Two caption colours on the same video tell you almost nothing. With so few ads taking most of the budget, the odds favour more distinct ideas over more versions of one.`,

    {
      type: 'comparison',
      title: 'A new idea or a tweak',
      left: { label: 'A new idea', items: ['A price guess against a blind taste test', 'A debate against a personal story', 'A different question, asked of new people'] },
      right: { label: 'A tweak', items: ['A new caption colour', 'A different font for the question', 'The same clip, trimmed by a second'] },
      verdict: 'Test ideas first, and tweak the one that works later.',
    },

    { type: 'h3', id: 'proper-ab-test', text: 'Use a proper A/B test' },

    `To compare two versions head to head, use Meta's own A/B test. Its help page says each version goes to a separate part of the audience, so nobody sees both[^meta-ab].`,

    `The same page warns that informal testing, such as turning ad sets on and off by hand, can give unreliable results. It also asks for the same budget on both sides, so the comparison is fair[^meta-ab].`,

    {
      type: 'widget',
      widget: 'checklist',
      id: 'test-setup',
      props: {
        title: 'Before the test goes live',
        intro: 'Tick each one off. Your ticks stay in this browser only.',
        items: [
          { id: 'one-job', text: 'The test has one job, written down', detail: 'Either new people noticing you, or people who know you taking a closer look. Pick one.' },
          { id: 'own-campaign', text: 'The vox pops sit in a campaign or ad set of their own' },
          { id: 'distinct-ideas', text: 'Each video tries a different idea' },
          { id: 'same-offer', text: 'Every version has the same offer, landing page and budget' },
          { id: 'end-date', text: 'The end date is set before the start' },
          { id: 'rights', text: 'Usage rights cover ads, and anyone paid or cast is labelled' },
        ],
        done: `You're ready. Leave the test alone until the end date.`,
      },
    },

    // ---------------------------------------------------------------- 5. How long
    { type: 'h2', id: 'how-long', text: 'How long should a vox pop ad test run?', toc: 'How long to test' },

    `Run it at least as long as people usually take to go from first seeing you to buying, and past the first unsettled days.`,

    `Meta calls the early period of a new ad set the learning phase. Its help page says performance is less stable then, and that early results aren't necessarily a guide to later performance. An ad set usually leaves the phase after about 50 results in the week after its last significant edit[^meta-learning].`,

    `An edit during that time restarts the learning. So set these four rules before the test starts:`,

    {
      type: 'list',
      items: [
        `**Set the length before you start.** Write down the end date and keep to it, so one good or bad day doesn't decide.`,
        '**Leave it alone.** A significant edit resets the learning, so change nothing in the middle of a test.',
        '**Match your buying cycle.** A snack bought on impulse shows its effect sooner than a sofa people think about for a month.',
        '**Spend enough to learn.** A test that never gets enough results tells you more about luck than about the video.',
      ],
    },

    `But if your budget can't get each idea to that point, test fewer ideas at a time. Two ideas tested properly teach you more than six tested badly.`,

    { type: 'h3', id: 'when-the-test-ends', text: 'What to do when the test ends' },

    `Write down what you learned before you change anything. Note which idea won, what it opened on, how it compared with your usual ads and anything odd about the period, such as a sale or a festival.`,

    `Then move the winner into your main campaigns and start the next test. The notes matter more than they seem, because three tests from now they're the only record of why you made the next video.`,

    // ---------------------------------------------------------------- 6. What to measure
    { type: 'h2', id: 'what-to-measure', text: 'What should you measure first?', toc: 'What to measure' },

    `Measure attention first and action second. Ask whether people stopped, then whether they kept watching, then what they did over the following weeks.`,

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

    `Both names are industry shorthand that Meta doesn't use itself, so define them the same way each time you compare. The calculator below works them out from three numbers in Ads Manager.`,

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
        disclaimer: `These are your own numbers, for comparison only. There's no universal good rate, so compare each ad with your other ads shown to similar people.`,
      },
    },

    `A high stop rate with a low hold rate usually means the opening worked and the middle didn't. A low stop rate with a high hold rate means the people who stopped liked it, so try a sharper opening on the same footage.`,

    { type: 'h3', id: 'read-the-drop-off', text: 'Read where people drop off' },

    `Ads Manager also shows how many plays reached 25%, 50%, 75% and 95% of the video[^meta-metrics]. Put those next to each other and you can see where people left.`,

    `A sharp fall right after the opening means the first reaction didn't carry. If the line falls in the middle, one answer usually ran long. A steady line to the end means the verdict held them, so the ask is the next thing to test.`,

    { type: 'h3', id: 'then-clicks-then-sales', text: 'Look at clicks next, then sales over weeks' },

    `Once you know a vox pop earns attention, look at what people did: link clicks, profile visits, searches for your brand name and, over several weeks, sales. Compare them across your content, since one video on its own tells you little.`,

    `Be careful with last-click reports. They credit the last ad someone clicked before buying. So a video that introduced people earlier gets little credit. Before you switch a vox pop off, notice where the money is going and what happens to your other ads when it stops.`,

    `But none of these numbers promises anything. They tell you whether a video is doing its job, and our [answer on results](/faq/do-you-guarantee-views) explains why we never promise views or sales.`,

    // ---------------------------------------------------------------- 7. How many
    { type: 'h2', id: 'how-many-at-once', text: 'How many vox pops should you run at once?', toc: 'How many at once' },

    `Run enough clearly different vox pops to give the test a chance, and no more than your budget can learn from. For many accounts, that's a handful at a time, each with its own idea.`,

    `Variety is the reason to shoot vox pop in batches. We plan each video in a package around a different idea, so one batch gives you several tests at once.`,

    {
      type: 'list',
      items: [
        '**5 videos:** a first batch, with a different idea in each video.',
        '**10 videos:** twice the ideas to test, at a lower rate per video.',
        '**20 videos:** the lowest rate per video of the three, and the most ideas to test.',
      ],
    },

    `Prices for each size are on [our pricing page](/pricing), and GST is extra where it applies. Whatever the size, we can't promise that any one video will win. Our case for testing many ideas is in [why variety beats one perfect ad](/blog/creative-testing-with-vox-pop).`,

    // ---------------------------------------------------------------- 8. When one works
    { type: 'h2', id: 'when-one-works', text: 'What do you do when one works?', toc: 'When one works' },

    `When one works, make more of the idea. If a blind taste test does better than everything else, shoot more blind taste tests with new people, new products and new places.`,

    `Copies of the same ad wear out with the same audience. But a new take on a proven idea gives the account something fresh while keeping what worked.`,

    { type: 'h3', id: 'same-idea-new-people', text: 'Same idea, new people' },

    `A mechanism that comes back with a new product starts to feel like a series. You can see it in our library, where BreadBerry has three blindfold videos, "Blindfold Bun", "Blindfold Milk" and "Blindfold Wheat". Each one is the same idea with a different product and different people.`,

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
        { key: '5', name: 'Learn', text: 'Compare stops, holds and actions with your other ads.' },
        { key: '6', name: 'Improve', text: 'Feed what you learned into the next question.' },
      ],
    },

    `Tell whoever makes your videos what worked and why. In our process, each batch shows us what to try next, and [how we work](/how-we-work) shows where that feeds in.`,

    // ---------------------------------------------------------------- 9. Mistakes
    { type: 'h2', id: 'mistakes', text: 'Which mistakes waste a vox pop ad budget?', toc: 'Mistakes to avoid' },

    `Most of them come from treating a vox pop like a different kind of ad. We'd check for these six first:`,

    {
      type: 'list',
      ordered: true,
      items: [
        `**Judging it on last-click sales in week one.** A way-in ad rarely gets the last click. Judge attention first, then action over weeks.`,
        `**Dropping it into a proven ad set.** The budget follows the ads with history, and the new video may hardly run.`,
        '**Running the organic cut unchanged.** A slow opening and an ending with no ask waste paid impressions.',
        '**Testing five versions of one idea.** That tests the edit and tells you nothing new about the idea. Use different mechanisms.',
        '**Editing in the middle of the test.** A significant edit restarts the learning.',
        '**Showing it only to warm audiences.** People who already know you need an offer more than an introduction.',
      ],
    },

    `Each of these is cheap to fix before the money goes out, so run [the checklist above](#test-setup) before each test.`,

    // ---------------------------------------------------------------- 9b. Brief
    { type: 'h2', id: 'brief-for-ads', text: 'How do you brief a shoot with ads in mind?', toc: 'Briefing for ads' },

    `To brief a shoot with ads in mind, say so in the brief before anyone films. An ad needs a few shots that an organic post can live without. They're easy to get on the day and hard to invent afterwards.`,

    `Before each shoot, we lock nine points in the brief, including the main goal, the products, the audience, the must-haves and the things to avoid. For ads, add these four requests to that list:`,

    {
      type: 'list',
      items: [
        `**A clean product moment.** Ask for the product in someone's hand, label to camera, long enough to read.`,
        '**Different openings across the batch.** Each video in a batch tries a different idea, so you can test the openings against each other.',
        '**An ending that leaves room for an ask.** Ask for a last answer that lands, with a beat after it for the caption.',
        '**Faces and the product near the middle.** Framed like that, the shot works in each placement.',
      ],
    },

    `None of this scripts the answers. The people on camera are still real strangers, never AI or paid actors, and the brief shapes the questions and the edit. [What goes in a vox pop brief](/blog/what-goes-in-a-vox-pop-brief) covers the rest.`,

    // ---------------------------------------------------------------- 10. Permissions
    { type: 'h2', id: 'permissions', text: 'What permissions do you need?', toc: 'Permissions' },

    `You need three permissions: usage rights that cover ads, consent from everyone on camera, and a clear label if anyone in the video was paid, cast or works for you.`,

    {
      type: 'list',
      items: [
        '**Usage rights.** With Kreators.Army, usage rights pass to you on full payment, including ads. Your team or agency then runs the ads.',
        `**Trial videos.** These are for review only. They can't be posted or used in ads unless you buy a package.`,
        '**Consent.** Everyone on camera in our videos agrees to be filmed and to the video being used, including in ads. For footage from anyone else, check that the consent covers ads as well as posts.',
        `**Disclosure.** If anyone in your vox pop is paid, works for you or was cast, [India's endorsement guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=1892527) expect you to say so clearly[^pib-endorsement].`,
      ],
    },

    `Meta's own advertising rules apply on top of these, so check that an ad meets them before you spend. This isn't legal advice, and our [consent guide](/blog/street-interview-consent-india) goes further.`,

    { type: 'divider' },

    `This week, pick the vox pop that held people longest on your feed. Cut an ad version in four beats, then test it against one other idea in a campaign of their own.`,

    `Nobody controls how a stranger answers or what an ad auction does. You do control the idea, the cut and the test. For a first idea, browse the [street interviews in our video library](/video-library).`,
  ],

  faqs: [
    {
      q: 'Can vox pop videos run as Facebook and Instagram ads?',
      a: `Yes. A vox pop is a short vertical video, which suits Reels, Stories and the feed. Cut an ad version that opens on the reaction, shows the product early and ends on one clear ask. You'll need usage rights that cover ads, and a clear label for anyone in it who was paid or cast. Kreators.Army makes the videos, and your own team or agency runs the ads.`,
    },
    {
      q: 'What is a good hook rate for vox pop ads?',
      a: `There's no universal good number. It's the share of impressions with at least three seconds of play, and it depends on the audience, the placement, the product and the account. So compare each vox pop with your other ads shown to similar people over the same weeks. If it stops more people than what you usually run, the opening is doing its job.`,
    },
    {
      q: 'How long should a vox pop ad test run?',
      a: `At least as long as people usually take to buy from you, and past the first unsettled days. Meta says a new ad set's early results are less stable, and that it usually settles after about 50 results in a week. Set an end date before you start, and don't edit the ads while the test runs.`,
    },
    {
      q: 'Should I boost a vox pop or use Ads Manager?',
      a: `Boosting from the app is quick and fine for a first try. Ads Manager gives you more control over placements, audiences and testing, which matters when you compare several vox pops against each other. Our guide on [where to post vox pop videos](/blog/where-to-post-vox-pop-videos) compares the two routes in more detail.`,
    },
    {
      q: 'How many vox pop ads should I test at once?',
      a: `As many clearly different ideas as your budget can learn from, often a handful at a time. Five versions of one video teach you little. Five different ideas, such as a guess, a blind test and a debate, give the test more chances to find one that works. Add more ideas once your spend can support them.`,
    },
    {
      q: 'Can I use a trial video in ads?',
      a: `No. Trial videos are for review only. They can't be posted or used in ads unless you buy a package. The trial is there to show you how the format works on your own product. Once a package is paid in full, usage rights for its final videos pass to you, including ads.`,
    },
    {
      q: 'Do the people in a vox pop ad need to agree?',
      a: `Yes. Everyone on camera should agree to be filmed, and the consent you hold should cover ads as well as posts. Everyone in a Kreators.Army video agrees to be filmed and to the video being used, including in ads. If anyone in the video is paid, works for you or was cast, India's endorsement guidelines expect a clear label such as "advertisement".`,
    },
    {
      q: 'What should the ad text say on a vox pop ad?',
      a: `Keep the ad text short, because the video does the talking. Repeat the street question in the primary text, name the product in the headline and make one ask on the button. Never put words in a participant's mouth, and never present a claim in the ad text as if a stranger said it.`,
    },
    {
      q: 'Do vox pop ads need captions?',
      a: `Yes. A lot of people watch the feed with the sound off, and Facebook's research says feed video has to make sense without sound, through captions or other visual cues. Caption every answer and show the question on screen from the first frame. Keep the words near the middle of the frame, where buttons won't cover them.`,
    },
    {
      q: 'Should vox pops replace our UGC ads?',
      a: `No. Run vox pops alongside your user-generated content (UGC) ads. A vox pop is a way in for people who don't know you, while creator videos show the product in use and offer ads turn interest into orders. Replacing one with the other usually leaves a gap, so add vox pops as a new idea and judge each format on its own job.`,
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
