import type { Post } from '../types';
import meta from './creative-testing-with-vox-pop.meta';

// (growth3 FMT-BN4, 2026-12-01) The creative-testing opinion post: the competitor's argument (creative is the input, most ads never scale, more
// distinct tests raise the odds, volume without a plan is noise), rebuilt on Motion's own benchmark page (opened 2026-12-01), Nielsen and Meta's help
// pages. Their slogan is never used in any form.

const post: Post = {
  meta,

  answer: `Most ads never become big spenders. In Motion's 2026 benchmark of 578,750 Meta ads, about 5% did. So one polished ad is a single bet. Testing several clearly different ideas at once gives you more chances to find one that works. A vox pop batch can help, because each video tries a different idea.`,

  takeaways: [
    'Most ads never take off. In one 2026 benchmark of Meta ads, about one in twenty became a big spender.',
    'One polished ad is one bet. Several clearly different ideas give you more chances to find one that works.',
    'Test ideas, not tweaks. A price guess against a blind test teaches you more than two caption colours.',
    'More creative only helps with a plan: one job per video, a question to answer, and a loop that feeds the next batch.',
    'When the offer, the price or the page is the problem, more creative is the wrong fix.',
  ],

  body: [
    `We think the most expensive ad is the one you were sure about. It took weeks, it cost the most, and it was one bet. If it missed, there was nothing else in the account to learn from.`,

    `Creative testing is the habit that fixes this: putting several clearly different ideas in front of people and letting what they do pick the winner. It isn't a new idea. Facebook's own 2016 research on feed video ended on the same advice: test, learn and iterate[^fb-attention].`,

    `Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands, and we plan every batch as a set of tests. This guide covers what the data says about how many ads take off, what counts as a different idea, how many to test at once, and when more creative is the wrong answer. There's a calculator for your own numbers.`,

    // ---------------------------------------------------------------- 0. What is it
    { type: 'h2', id: 'what-is-creative-testing', text: 'What is creative testing?', toc: 'What creative testing is' },

    `Creative testing means running several different ads against each other on purpose, to learn which idea people respond to, then making more of that idea. The point is the learning, not any one ad.`,

    {
      type: 'definition',
      id: 'creative-testing',
      term: 'Creative testing',
      text: 'Creative testing is the practice of showing several clearly different ads to similar people under the same conditions, comparing how each one does, and using the result to decide what to make next.',
    },

    `It sounds obvious. In practice most accounts test far less than they think, because a new ad usually goes into an ad set that already has a favourite, and the favourite keeps the budget. A real test needs its own space, its own budget and a question written down before it starts.`,

    `The deck below runs through one testing cycle, start to finish.`,

    {
      type: 'widget',
      widget: 'slides',
      id: 'testing-cycle',
      props: {
        title: 'One creative test, start to finish',
        slides: [
          { heading: 'Ask a question', text: 'Write down what you want to learn. "Which idea makes strangers stop for our product?" is a good start.' },
          { heading: 'Make different answers', text: 'Three to five ads, each built on a clearly different idea, not five versions of one.' },
          { heading: 'Run them fairly', text: 'Same offer, same page, a similar budget, in a campaign or ad set of their own.' },
          { heading: 'Wait', text: 'Long enough for results to settle, and at least your usual time from first view to purchase.' },
          { heading: 'Keep the idea', text: 'Make more of what worked, with new people and products, and plan the next question around it.' },
        ],
      },
    },

    // ---------------------------------------------------------------- 1. How many take off
    { type: 'h2', id: 'how-many-take-off', text: 'How many ads actually take off?', toc: 'How many ads take off' },

    `Very few. Motion's 2026 Creative Benchmarks looked at 578,750 Meta ads from 6,015 advertiser accounts, covering $1.29 billion in spend. About 5% of them became "winners"[^motion-winners].`,

    {
      type: 'definition',
      id: 'winner',
      term: 'A "winner", in this benchmark',
      text: `Motion counts an ad as a winner when it spends at least ten times its account's median ad, and at least $500 in total. It's a measure of where the budget went, not of sales or return.`,
      source: 'motion-winners',
    },

    `The share rises with the size of the account. Motion found hit rates of about 3.8% for the smallest spenders, under $10,000 a month, and about 8.2% for the largest, above $1 million a month[^motion-winners].`,

    { type: 'stat', value: '~5%', label: 'of Meta ads became winners', source: 'motion-winners', note: 'Motion, 2026, 578,750 ads' },
    { type: 'stat', value: '3.8% to 8.2%', label: 'winner rate, smallest to largest accounts', source: 'motion-winners', note: 'Motion, 2026' },
    { type: 'stat', value: '6,015', label: 'advertiser accounts in the sample', source: 'motion-winners', note: 'Motion, 2026' },

    `The same page adds a detail that matters more than the headline. About half of all ads got little or no spend at all, and a small share of ads in each account took most of its budget[^motion-winners].`,

    { type: 'h3', id: 'benchmark-limits', text: `What the benchmark can and can't tell you` },

    `Three cautions. It's research by an ad-analytics company, published with its method. It covers Meta ads only. And it measures spend, not sales or return on ad spend, as Motion's own method page says[^motion-winners].`,

    `So read it as a fact about how budget behaves on Meta, not as a forecast for your account. What it shows is the shape of the problem: most ads, including good ones, never get much of the budget, and you can't tell in advance which few will.`,

    `That last part is the whole case for testing. If you could pick the winner in a meeting, you'd only need one ad.`,

    { type: 'h3', id: 'why-meetings-pick-badly', text: `Why you can't pick the winner in a meeting` },

    `The people in the meeting know the product, the brief and the budget. The people in the feed know none of it, and they decide in a second or two. An idea that sounds clever to a room that wrote it can mean nothing to a stranger scrolling past.`,

    `So the meeting's job changes. It stops picking the one ad and starts picking the five ideas worth testing, and the question each one should answer.`,

    {
      type: 'widget',
      widget: 'flipCards',
      id: 'testing-terms',
      props: {
        title: 'Five testing terms, one line each',
        cards: [
          { front: 'Hit rate', back: 'The share of the ads you test that become winners. It only means something next to how many ads you tested.' },
          { front: 'Winner', back: 'An ad that takes far more of the budget than the others. In Motion\'s benchmark, at least ten times the account\'s median ad.' },
          { front: 'Concept', back: 'The idea behind an ad: the question, the mechanism and what the viewer should feel.' },
          { front: 'Variation', back: 'The same concept with one detail changed, such as the caption, the length or the first frame.' },
          { front: 'Creative fatigue', back: 'When the same people have seen an ad so often that they stop responding to it. The fix is a new idea, not a new caption.' },
        ],
      },
    },

    // ---------------------------------------------------------------- 2. Why creative matters
    { type: 'h2', id: 'why-creative-matters', text: 'Why does the creative matter so much now?', toc: 'Why creative matters' },

    `Because the creative is the part of an ad you control most, and research keeps putting it first. When the creative is strong, Nielsen's 2017 analysis found it was the overwhelming driver of an ad's success in market: up to 80% of the effect for TV and 89% for digital[^nielsen-creative].`,

    `An older Nielsen study, Project Apollo in 2006, put the creative's share of advertising's sales lift at 65%. By 2017, Nielsen found the media's share had grown from 15% to 36%[^nielsen-apollo]. Targeting matters more than it did. The creative still decides most of whether people stop.`,

    `Google's research on YouTube ads makes a similar point about what the creative should do: earn attention from the start, and put people in the story so viewers can relate to it[^google-abcd]. Both are things a street interview does by design.`,

    { type: 'h3', id: 'platforms-want-options', text: 'Platforms work best with options' },

    `Meta's A/B testing tool compares versions of an ad strategy, such as images, text, audience or placement, showing each version to a separate group so nobody sees both[^meta-ab]. The tool assumes you have more than one version worth testing.`,

    `In our view the shift is simple. The platform can find people, but it can't make them care. Each new idea is another chance to find the one that does, and the delivery system can only choose between the ideas you give it.`,

    // ---------------------------------------------------------------- 3. Different idea
    { type: 'h2', id: 'different-idea', text: 'What counts as a different idea?', toc: 'A new idea or a tweak' },

    `A different idea changes what the viewer is asked to think or feel. A tweak changes how the same idea looks. Test ideas first, then tweak the one that works.`,

    {
      type: 'definition',
      id: 'concept-and-variation',
      term: 'Concept and variation',
      text: 'A concept is the idea behind an ad: the question, the mechanism and what the viewer is meant to feel. A variation keeps the concept and changes a detail, such as the caption, the length or the first frame.',
    },

    `The table sorts some common changes into the two groups. If you're unsure which one a change belongs to, ask whether a viewer would describe the two ads differently to a friend.`,

    {
      type: 'table',
      caption: 'A new idea, or a tweak of the same one',
      head: ['Change', 'New idea or tweak', 'Why'],
      rows: [
        ['A price guess becomes a blind taste test', 'New idea', 'The viewer is asked something different'],
        ['A debate becomes a personal story', 'New idea', 'A different feeling carries the video'],
        ['A new question, asked of new people', 'New idea', 'New answers and new reactions'],
        ['The same blindfold test with a new product', 'New idea, same mechanism', 'A repeat that can become a series'],
        ['A new caption colour', 'Tweak', 'Same question, same reactions'],
        ['The same clip, one second shorter', 'Tweak', 'Same idea, slightly tighter'],
        ['A different first frame from the same answer', 'Tweak', 'Worth testing once an idea works'],
      ],
      rowHeaders: true,
    },

    `The eleven mechanisms we plan with are a ready list of different ideas. Each one asks the viewer something different, which is what turns a batch into a set of tests.`,

    { type: 'mechanisms', caption: 'The eleven mechanisms a vox pop batch can mix.' },

    `Our guide to [eleven ways to vary a vox pop batch](/blog/eleven-ways-to-vary-a-vox-pop-batch) takes each one in turn, with examples from our library.`,

    {
      type: 'video',
      brand: 'BreadBerry',
      title: 'Blindfold Milk',
      caption: 'BreadBerry, "Blindfold Milk". The same blindfold idea as "Blindfold Bun", with a new product: a repeated mechanism, not a tweak.',
    },

    `Try the distinction on a few changes of your own. The quiz below has five.`,

    {
      type: 'widget',
      widget: 'quiz',
      id: 'idea-or-tweak',
      props: {
        title: 'New idea or tweak?',
        intro: 'For each change, pick the one you think it is.',
        questions: [
          {
            q: 'Swapping a price guess for a blind taste test, same product.',
            options: [
              { text: 'New idea', points: 1 },
              { text: 'Tweak', points: 0, why: 'The viewer is asked something different, so it tests a different idea.' },
            ],
          },
          {
            q: 'Changing the caption font from white to yellow.',
            options: [
              { text: 'New idea', points: 0, why: 'Same question, same reactions. It can only tell you about the caption.' },
              { text: 'Tweak', points: 1 },
            ],
          },
          {
            q: 'Asking a new question about the same product to new people.',
            options: [
              { text: 'New idea', points: 1 },
              { text: 'Tweak', points: 0, why: 'New question, new answers. That is a new idea.' },
            ],
          },
          {
            q: 'Starting the same answer one second earlier.',
            options: [
              { text: 'New idea', points: 0, why: 'Same idea, slightly different opening. Worth testing once the idea works.' },
              { text: 'Tweak', points: 1 },
            ],
          },
          {
            q: 'Turning a debate between strangers into one person telling a story.',
            options: [
              { text: 'New idea', points: 1 },
              { text: 'Tweak', points: 0, why: 'A different feeling carries the video, so it is a different idea.' },
            ],
          },
        ],
        results: [
          { min: 0, title: 'Worth another look', text: 'Ask whether a viewer would describe the two ads differently to a friend. If not, it is a tweak.' },
          { min: 3, title: 'Mostly there', text: 'You can spot a new idea. Plan your next batch around three to five of them.' },
          { min: 5, title: 'Spot on', text: 'You can tell ideas from tweaks. Test the ideas first and keep the tweaks for later.' },
        ],
      },
    },

    // ---------------------------------------------------------------- 4. How many at once
    { type: 'h2', id: 'how-many-at-once', text: 'How many ideas should you test at once?', toc: 'How many to test' },

    `As many clearly different ideas as your budget can learn from. Fewer, properly tested, beats more, starved of spend.`,

    `Motion makes the arithmetic plain. At the same hit rate, an advertiser testing 4 ads a week turns up about 0.2 winners a week on average, and one testing 18 a week turns up about 0.9[^motion-winners]. The second account isn't better at making ads. It gives itself more chances.`,

    `That's an average, not a promise. Hit rates differ between accounts, and a small account can't fund eighteen tests a week. But the direction holds for everyone: more distinct ideas mean more chances to find one that works.`,

    `The calculator below runs the same sum on your own numbers.`,

    {
      type: 'widget',
      widget: 'calculator',
      id: 'ideas-per-month',
      props: {
        title: 'Ideas per month',
        intro: 'Put in how many clearly different ideas you test a month, and a hit rate. Change the hit rate once you know your own.',
        inputs: [
          { key: 'tested', label: 'Different ideas tested a month', default: 8, min: 1, max: 200, step: 1 },
          { key: 'hitRate', label: 'Hit rate', default: 5, min: 0.5, max: 50, step: 0.5, unit: '%' },
        ],
        outputs: [
          { key: 'expected', label: 'Winners to expect a month, on average', formula: 'round(tested * hitRate / 100, 1)', format: 'number', decimals: 1 },
          { key: 'months', label: 'Months, on average, before the first one', formula: 'round(1 / max(tested * hitRate / 100, 0.01), 1)', format: 'number', decimals: 1 },
        ],
        disclaimer: `The 5% default is Motion's 2026 average for Meta ads, not a forecast for your account. Use your own hit rate once you know it.`,
      },
    },

    { type: 'h3', id: 'where-a-batch-fits', text: 'Where a vox pop batch fits' },

    `A vox pop batch is built for this kind of testing. Each video in one of our packages is planned around a different idea, so a batch of five is five tests, not one ad cut five ways.`,

    {
      type: 'list',
      items: [
        '**5 videos:** a first batch, with a different idea in each video.',
        '**10 videos:** twice the ideas to test, at a lower rate per video.',
        '**20 videos:** the lowest rate per video of the three, and the most ideas.',
      ],
    },

    `Prices are on [our pricing page](/pricing), GST extra where applicable. No batch comes with a promise that any one video will win. It comes with more chances to find out which idea does.`,

    `If you're testing for the first time, start smaller than you think. Five clearly different ideas, run fairly, will teach you more about your audience than twenty that blur together.`,

    // ---------------------------------------------------------------- 4b. Budget
    { type: 'h2', id: 'budget-for-testing', text: 'How do you budget for creative testing?', toc: 'Budgeting for tests' },

    `Set a fixed slice of the budget aside for tests before the month starts, and spend it on fewer ideas rather than starving many. That way testing doesn't get cut the moment a good ad is running.`,

    `Each idea needs enough spend to say something. Meta's help page on the learning phase says a new ad set usually settles after about 50 results in the week after its last significant edit. It adds that early results aren't a reliable guide to later performance[^meta-learning].`,

    `That number depends on what you count as a result, and it's a guide to when delivery settles, not a target. But it tells you why ten ideas on a budget sized for two will mostly produce noise.`,

    {
      type: 'list',
      items: [
        '**Decide the test budget first.** Then work out how many ideas it can carry properly.',
        '**Protect it.** A test that is switched off early to feed a running ad teaches you nothing.',
        '**Keep the conditions equal.** Same offer, same page, a similar budget for every idea in the test.',
        '**Count the learning, not just the winners.** An idea that clearly failed saves you from making more of it.',
      ],
    },

    // ---------------------------------------------------------------- 4c. Example batch
    { type: 'h2', id: 'example-batch', text: 'What does a test batch look like for one product?', toc: 'An example batch' },

    `Five videos, five ideas, one product. Here's an imagined plan for a made-up snack brand, to show the shape. It isn't a real brief or a real result.`,

    {
      type: 'table',
      caption: 'An imagined five-video test batch for one snack',
      head: ['Video', 'Mechanism', 'Job', 'The question'],
      rows: [
        ['1', 'Guessing and reveals', 'Create curiosity', '"What do you think this costs?"'],
        ['2', 'Product reactions', 'Generate product interest', '"Taste this. What is it?"'],
        ['3', 'A/B comparisons', 'Drive consideration', '"This one or your usual, and why?"'],
        ['4', 'Personal experiences', 'Address a specific problem', '"What do you eat at 4 pm?"'],
        ['5', 'Debates and opposing opinions', 'Build social proof', '"Sweet or salty: settle it."'],
      ],
      rowHeaders: true,
    },

    `Each row asks the viewer something different and gives the video one job. Run all five fairly, and the result tells you which kind of moment your audience stops for, not just which video did best.`,

    `The next batch then starts from that answer. If the price guess won, the following plan might hold two more guesses with new products and new people, plus three fresh ideas to test against them.`,

    // ---------------------------------------------------------------- 4d. Reading a test
    { type: 'h2', id: 'reading-a-test', text: 'How do you read the results of a creative test?', toc: 'Reading the results' },

    `Attention first, then action, and always against the other ideas in the same test. Ask whether people stopped, whether they kept watching, and what they did over the following weeks.`,

    `The pattern between the first two numbers tells you what to fix. The table below gives the four common patterns and the next step for each.`,

    {
      type: 'table',
      caption: 'Four patterns in a creative test, and what to do next',
      head: ['What you see', 'What it usually means', 'Next step'],
      rows: [
        ['Many stop, many keep watching', 'The idea works', 'Make more of it with new people and products'],
        ['Many stop, few keep watching', 'The opening works, the middle sags', 'Tighten the middle or try a different verdict'],
        ['Few stop, most of them keep watching', 'The idea is good, the opening is weak', 'Test a sharper first moment from the same footage'],
        ['Few stop, few keep watching', 'The idea missed for this audience', 'Drop it, and note why in the test log'],
      ],
      rowHeaders: true,
    },

    `Then look at clicks, searches for your brand and sales over several weeks, next to your other content. Last-click reports credit the final ad before a purchase, so an idea that introduced people early will look weaker there than it is.`,

    // ---------------------------------------------------------------- 4e. Why vox pop suits testing
    { type: 'h2', id: 'why-vox-pop-suits-testing', text: 'Why does a vox pop batch suit creative testing?', toc: 'Why vox pop suits testing' },

    `Because a new idea costs little once the crew is on the street. A studio ad needs a new script, set and cast for each idea. A street interview needs a new question and the next person walking past.`,

    `It also starts from people. A stranger's reaction is the kind of opening a feed rewards: a post in a mobile feed gets about 1.7 seconds on average, according to Facebook's 2016 research[^fb-attention]. And because every person answers differently, even one question gives the edit several different openings to choose from.`,

    {
      type: 'table',
      caption: 'A studio shoot and a vox pop batch, as material for testing',
      head: ['What matters for testing', 'A studio shoot', 'A vox pop batch'],
      rows: [
        ['Ideas from one shoot', 'Usually one, with versions', 'One per video, planned in advance'],
        ['Cost of one more idea', 'A new script, set or cast', 'A new question'],
        ['What changes between videos', 'Mostly the edit', 'The question, the people and the place'],
        ['What it does badly', 'Feels like an ad at first glance', 'Step-by-step demos and exact claims'],
      ],
      rowHeaders: true,
    },

    `None of that makes a vox pop the right test for every brand. It makes it a cheap source of different ideas for products a stranger can try, taste, smell or guess the price of. For the rest, [does vox pop advertising work?](/blog/does-vox-pop-advertising-work) sets out where the format falls short.`,

    // ---------------------------------------------------------------- 5. Noise
    { type: 'h2', id: 'more-noise', text: `Isn't more ads just more noise?`, toc: 'Volume with a plan' },

    `It is, without a plan. Volume helps only when each ad tests something you want to know, and when what you learn feeds the next batch.`,

    `Three habits keep it from turning into noise.`,

    {
      type: 'list',
      items: [
        '**One main job per video.** Create curiosity, address a specific problem, generate product interest, demonstrate a benefit, build social proof or drive consideration. One, not all six.',
        '**One question per test.** Write down what you expect before it runs, so the result means something either way.',
        '**A loop, not a pile.** Read what happened, keep the idea that worked, and plan the next batch around it.',
      ],
    },

    {
      type: 'framework',
      id: 'creative-loop',
      name: 'The creative loop',
      tagline: 'Six steps, and the last one leads back to the first.',
      acronym: false,
      parts: [
        { key: '1', name: 'Hypothesis', text: 'Say what you expect an idea to do, and for whom.' },
        { key: '2', name: 'Interaction', text: 'Pick the mechanism and the question that will test it.' },
        { key: '3', name: 'Production', text: 'Shoot it on the street, with the product in hand.' },
        { key: '4', name: 'Edit', text: 'Cut it so the idea is clear in the first seconds.' },
        { key: '5', name: 'Learn', text: 'Compare it with the other ideas in the batch and your usual ads.' },
        { key: '6', name: 'Improve', text: 'Keep what worked and plan the next questions around it.' },
      ],
    },

    `This is the loop we run on our own batches, and our [how we work](/how-we-work) page shows where each step sits.`,

    { type: 'h3', id: 'write-the-hypothesis', text: 'Write the hypothesis down' },

    `A test with no expectation can't surprise you. Before a batch runs, write one line per video. For example: "A blind test will hold people longer than a price guess, because the reveal comes later." After it runs, put the result next to the line.`,

    `Three batches later, those lines are worth more than any single winning ad. They tell you what your audience responds to, and why.`,

    {
      type: 'widget',
      widget: 'checklist',
      id: 'test-log',
      props: {
        title: 'A test log, one line per video',
        intro: 'Keep these for every idea you test. Your ticks stay in this browser only.',
        items: [
          { id: 'idea', text: 'The idea in five words', detail: 'For example: "blind test, healthy snack, surprise".' },
          { id: 'job', text: 'The one job the video was meant to do' },
          { id: 'expectation', text: 'What you expected to happen, written before it ran' },
          { id: 'result', text: 'What happened to stops, watch time and actions' },
          { id: 'context', text: 'Anything unusual in the period, such as a sale or a festival' },
          { id: 'next', text: 'What the next batch will try because of it' },
        ],
        done: 'Logged. That line will save you a meeting three batches from now.',
      },
    },

    // ---------------------------------------------------------------- 6. One shoot, many ideas
    { type: 'h2', id: 'one-shoot-many-ideas', text: 'How does one shoot give you many different ideas?', toc: 'One shoot, many ideas' },

    `By planning the variety before the shoot. A street gives you new people every minute; the plan decides what each of them is asked.`,

    `On one shoot day the crew can run a price guess, a blind test, an A/B choice and a story question, each with its own follow-up. The setup barely changes: a host, a mic, the product and a busy footpath. The look changes as well, with new people, backdrops, framing and places.`,

    `What one shoot can't do is change the product or the city on the day. We shoot in batches, so any special place or big prop is agreed before the shoot. Our answer on [whether every video will look different](/faq/will-every-video-look-different) says the same.`,

    {
      type: 'comparison',
      title: 'One shoot, planned two ways',
      left: { label: 'One idea, many cuts', items: ['Ten people asked the same question', 'Ten edits of similar answers', 'One test, run ten times'] },
      right: { label: 'Many ideas, one shoot', items: ['Five mechanisms, each with its own question', 'Different people for each one', 'Five tests in one batch'] },
      verdict: 'Same day, same crew. The plan makes the difference.',
    },

    { type: 'h3', id: 'repeat-on-purpose', text: 'When to repeat an idea on purpose' },

    `Once an idea works, repeat it with something new each time: a new product, new people or a new place. Our own library shows the pattern, with three BreadBerry blindfold videos and seven CircleStore cuts titled "Guess The Price".`,

    `A repeated mechanism with fresh people is still a test, because the people and the product are new. A repeated clip with a new caption isn't.`,

    // ---------------------------------------------------------------- 7. Wrong answer
    { type: 'h2', id: 'wrong-answer', text: 'When is more creative the wrong answer?', toc: 'When more is wrong' },

    `When the problem isn't the ads. More creative can't fix an offer people don't want, a price that's out of line, or a page that loses them.`,

    {
      type: 'list',
      items: [
        '**The offer or the price is the problem.** If people click and don\'t buy, look at the page, the price and the offer first.',
        `**You can't spend enough to learn.** Ten ideas on a budget that can test two properly tell you nothing. Test fewer.`,
        '**Every video repeats one idea.** That\'s volume without variety, and it tests the edit, not the idea.',
        '**Nobody reads the results.** A batch that nobody learns from is just content.',
        `**The product is still changing.** Tests on a moving target don't hold. Wait until it settles.`,
      ],
    },

    { type: 'h3', id: 'check-what-broke', text: 'Check what broke before you add more' },

    `If the same people keep seeing your ads and your reach has stopped growing, new ideas in front of new people will help. If reach is fine but sales dropped, more videos won't. Look at the page, the price and the offer first.`,

    `It's the cheapest check in marketing, and the most often skipped.`,

    `And when a test says none of the ideas worked, that's an answer too. It may mean the question didn't matter to this audience, or that the people seeing the ads were the wrong people. Change one of those before you shoot more of the same.`,

    // ---------------------------------------------------------------- 8. What to test first
    { type: 'h2', id: 'test-first', text: 'What should you test first?', toc: 'What to test first' },

    `The idea. Start with three to five clearly different mechanisms for the same product, tested fairly against each other. Once one wins, test its openings, then its ending and its ask.`,

    {
      type: 'steps',
      id: 'plan-a-test-batch',
      title: 'Plan a test batch in five steps',
      intro: 'Do this before the brief is locked, so the shoot covers every idea.',
      howTo: true,
      steps: [
        { name: 'Write the question you want answered', text: 'For example: do strangers react more to a price guess or a blind test for our product?' },
        { name: 'Pick distinct ideas', text: 'Choose three to five mechanisms that each ask the viewer something different.' },
        { name: 'Give each video one job', text: 'Match each idea to one of the six jobs, such as creating curiosity or building social proof.' },
        { name: 'Test them fairly', text: 'Same offer, same page and a similar budget, in a campaign of their own, for at least your usual buying cycle.' },
        { name: 'Keep the idea, then tweak it', text: 'Once an idea wins, test its openings and its ask, and plan the next batch around it.' },
      ],
    },

    `Keep the order. Ideas first, then openings, then the ask. Swap the order and you'll spend weeks polishing an idea nobody wanted.`,

    `For the ad set-up itself, [how to use vox pop videos in Meta ads](/blog/vox-pop-videos-in-meta-ads) covers the test in detail.`,

    { type: 'cta', text: 'Want to see which ideas strangers react to for your own product? Most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope.' },

    { type: 'divider' },

    `One thing to do this week: list the last ten ads you ran and write the idea behind each in five words. If fewer than four are different, your next test is variety, not polish.`,

    `We can't promise that any one video will take off, and nobody honestly can; our [answer on results](/faq/do-you-guarantee-views) explains why. What a batch of different ideas gives you is more chances, and a clearer picture of what to try next. The [real street interviews in our video library](/video-library) show the range.`,
  ],

  faqs: [
    {
      q: 'What is creative testing?',
      a: `Creative testing is running several clearly different ads against each other on purpose, under the same conditions, to learn which idea people respond to. You then make more of the idea that worked. The aim is the learning, not any single ad, because you can't tell in advance which ad an audience will pick.`,
    },
    {
      q: 'How long should a creative test run?',
      a: `Long enough for results to settle and at least as long as people usually take to buy from you. Meta says a new ad set usually settles after about 50 results in a week, and that early results aren't a reliable guide. Set an end date before you start, and don't edit the ads while the test runs.`,
    },
    {
      q: 'Is creative testing worth it for a small brand?',
      a: `Yes, on a smaller scale. A small account can't test many ideas a week, so it should test fewer, clearly different ones with enough spend to learn something. Motion's benchmark found the smallest accounts still had winners, at a lower rate of about 3.8%. Two ideas tested properly teach more than six tested badly.`,
    },
    {
      q: 'What share of ads become winners?',
      a: `In Motion's 2026 benchmark of 578,750 Meta ads, about 5% became winners, meaning they spent at least ten times their account's median ad and at least $500. Larger accounts had higher rates, about 8.2%, and the smallest about 3.8%. It's a measure of where budget went, not of sales or return.`,
    },
    {
      q: 'How many ad creatives should a D2C brand test a month?',
      a: `As many clearly different ideas as your budget can test properly. For a small account that may be a handful a month; for a large one, many more. Fewer ideas with enough spend to learn beat many ideas with too little. Start with three to five distinct ideas, and add more once you know what each test costs.`,
    },
    {
      q: 'What is the difference between a concept and a variation?',
      a: `A concept is the idea behind an ad: the question, the mechanism and what the viewer should feel. A variation keeps the concept and changes a detail, such as the caption, the length or the first frame. Test concepts first to find an idea that works, then test variations of that idea.`,
    },
    {
      q: 'Does more creative mean better results?',
      a: `Not by itself. More clearly different ideas give you more chances to find one that works, but volume without a plan is just noise. More creative also can't fix a weak offer, a high price or a slow page. Nobody can promise that any one ad will work, and we don't.`,
    },
    {
      q: 'How often should we refresh ad creative?',
      a: `When your numbers say so, not on a fixed calendar. If the same people keep seeing an ad and its attention numbers fall, it's time for a new idea. Keep a steady flow of new tests running so you always have something ready when an ad tires.`,
    },
    {
      q: 'Can one shoot give enough variety?',
      a: `Yes, if the variety is planned. One street shoot can cover several mechanisms, such as a price guess, a blind test and a debate, each with its own question and different people. What one shoot can't change is the product or the city, so plan those before the day.`,
    },
    {
      q: 'What should we test first?',
      a: `The idea. Start with three to five clearly different mechanisms for the same product, tested fairly against each other. Once one wins, test its openings, then its ending and its ask. Testing caption colours before you have an idea that works tells you very little.`,
    },
  ],

  sources: [
    {
      id: 'motion-winners',
      title: 'Winning ads are rare',
      url: 'https://runneth.com/library/research/creative-benchmarks-2026/winners-are-rare',
      publisher: 'Motion, Creative Benchmarks 2026',
      date: '2026',
      note: 'C06, re-opened 2026-12-01: ~5% winners (>=10x account median spend, >=$500); 578,750 creatives, 6,015 accounts, $1.29B; tiers 3.8% to 8.2%; about half of ads get little or no spend; 4 vs 18 ads a week = 0.2 vs 0.9 winners; spend, not ROAS, is the metric.',
    },
    {
      id: 'nielsen-creative',
      title: 'Perspectives: want a successful ad? Get creative',
      url: 'https://www.nielsen.com/insights/2017/perspectives-want-a-successful-ad-get-creative/',
      publisher: 'Nielsen',
      date: '2017-10',
      note: 'CLAIMS N04.',
    },
    {
      id: 'nielsen-apollo',
      title: 'When it comes to advertising effectiveness, what is key?',
      url: 'https://www.nielsen.com/insights/2017/when-it-comes-to-advertising-effectiveness-what-is-key/',
      publisher: 'Nielsen',
      date: '2017-10',
      note: 'r1-stats N05.',
    },
    {
      id: 'google-abcd',
      title: 'Understanding the ABCDs of effective creative on YouTube',
      url: 'https://business.google.com/in/think/future-of-marketing/youtube-video-ad-creative/',
      publisher: 'Think with Google India',
      date: '2022-04',
      note: 'r1-stats N07 (weak): used only for the qualitative points, attention early and a human story; its modelled sales figures are not used.',
    },
    {
      id: 'meta-learning',
      title: 'About the learning phase for ad sets in Meta Ads Manager',
      url: 'https://www.facebook.com/business/help/112167992830700',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01: about 50 results in the week after the last significant edit; early results not necessarily indicative.',
    },
    {
      id: 'meta-ab',
      title: 'About A/B testing for Meta Ads',
      url: 'https://www.facebook.com/business/help/1738164643098669',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01.',
    },
    {
      id: 'fb-attention',
      title: 'Capturing attention in feed: the science behind effective video creative',
      url: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative',
      publisher: 'Facebook IQ',
      date: '2016-04-20',
      note: 'Re-opened 2026-12-01: "Get creative, test, learn, iterate".',
    },
  ],

  related: ['eleven-ways-to-vary-a-vox-pop-batch', 'vox-pop-videos-in-meta-ads', 'vox-pop-strategy-for-indian-brands'],
};

export default post;
