import type { Post } from '../types';
import meta from './does-vox-pop-advertising-work.meta';

// (growth3 FMT-BN1, 2026-12-01) The evidence post: the competitor's "does it work?" structure (a short yes, why a stranger reads differently, a
// three-way comparison, an honest "where it doesn't work", how the sources were picked), built only from independent primary sources. None of
// their numbers, and none of ours.

const post: Post = {
  meta,

  answer: `Vox pop advertising can work because it leans on findings that keep turning up in research: people trust other people more than ads, a mobile feed gives a post under two seconds, and one vivid person sways opinion more than a statistic. It does some jobs well and others badly, and no study promises sales.`,

  takeaways: [
    `Vox pop leans on three findings that keep repeating: people trust people, the feed is fast, and one vivid person sways opinion more than a statistic.`,
    `A stranger reads differently from a paid creator. Nobody knows the answer before it's given, and the video doesn't look like an ad at first glance.`,
    `A stranger on camera isn't word of mouth. It borrows the ingredient, an ordinary person's reaction, never word of mouth's sales figures.`,
    `It works badly for step-by-step demos, for claims that need an expert and for anything that needs answers representative of everyone.`,
    `Judge a vox pop on attention first, then on what people do over the next few weeks, next to your other content.`,
    `No study promises sales from any format, and we never promise views or sales either.`,
  ],

  body: [
    `"Does this actually work?" It's the question under every brief we read, usually asked more politely. It deserves a straight answer, and a straight answer has to come from outside our own studio.`,

    `We should say where we stand. Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands, so we're not neutral, and we know it.`,

    `That's why this guide uses only independent research: trust surveys, attention studies, newsroom experiments and ad-industry data, each linked to its source. There are no client figures here and no numbers of our own.`,

    `You'll leave with the findings in one table and an honest list of where the format falls short. There's also a five-step test for your own account and a short quiz on the claims you'll hear.`,

    // ---------------------------------------------------------------- 1. The short answer
    { type: 'h2', id: 'does-it-work', text: 'Does vox pop advertising work?', toc: 'The short answer' },

    `Yes, for some jobs, and the research explains why. A vox pop is good at getting noticed, at being believed and at giving people a reason to look further. It's weak at teaching, at proving technical claims and at closing a sale on its own.`,

    `Think of it as a way in. A street answer meets people who have never heard of you and gives them a reason to care. Other content does the rest: demos, reviews, offers and the product page.`,

    {
      type: 'definition',
      id: 'vox-pop-advertising',
      term: 'Vox pop advertising',
      text: `Vox pop advertising is a short street interview used as an ad or a brand post. A host asks members of the public one question on camera, nobody is given lines, and the best real answers are edited into a short vertical video.`,
    },

    `The table below sorts the usual jobs of an ad into the ones a vox pop does well and the ones it doesn't. Read the last column as the reason, not as a result.`,

    {
      type: 'table',
      caption: 'What a vox pop does well, and what it does badly',
      head: ['Job', 'How a vox pop does', 'Why'],
      rows: [
        ['Getting noticed by new people', 'Well', 'A real reaction opens faster than a pitch'],
        ['Being believed', 'Well', 'Strangers have no stake in the product'],
        ['Giving people a reason to try', 'Well', 'Viewers watch someone like them try it first'],
        ['Teaching how a product works', 'Badly', `Strangers can react to a product, not teach it`],
        ['Proving a technical or health claim', 'Badly', 'That needs evidence and a qualified voice'],
        ['Closing the sale on its own', 'Badly', 'Sales come from many touches, not one video'],
      ],
      rowHeaders: true,
    },

    `None of the rows is a promise of views or sales, and our own [answer on results](/faq/do-you-guarantee-views) says the same thing in plainer words. The rest of this guide shows where each row comes from.`,

    // ---------------------------------------------------------------- 2. Stranger vs paid creator
    { type: 'h2', id: 'stranger-vs-creator', text: 'Why does a stranger read differently from a paid creator?', toc: 'Stranger vs paid creator' },

    `Because the viewer can tell that nobody planned the answer. Three things set a stranger's answer apart, and loose talk about trust explains the least of them.`,

    { type: 'h3', id: 'nobody-knows-the-answer', text: 'Nobody knows the answer yet' },

    `A creator talking to camera has read the brief. The viewer knows it, even when the creator is good at the job. A stranger stopped on a footpath hasn't read anything.`,

    `The host doesn't know what they'll say, and neither does the viewer. That small doubt is what keeps people watching to the end, waiting to hear which way the answer goes.`,

    { type: 'h3', id: 'not-an-ad-at-first', text: `It doesn't look like an ad at first` },

    `Most of us spot an ad in a moment: the studio light, the voiceover, the logo in the corner. Tests cited by Facebook IQ found people could recall content from a mobile feed after a quarter of a second of exposure[^fb-attention]. Viewers sort what they see fast.`,

    `A handheld shot of someone being asked a question on a busy road sits closer to the posts around it. It earns a second look before the viewer decides what it is, and by then the question has done its work.`,

    { type: 'h3', id: 'many-ideas-one-shoot', text: 'One shoot gives many different ideas' },

    `A scripted ad is one idea with a few versions. A street shoot can give you a guess, a blind test, a debate and a story on the same afternoon, because every person stopped is a fresh take on the question.`,

    `That matters because most ads never become big spenders. In Motion's 2026 benchmark of 578,750 Meta ads, only about 5% became "winners", meaning they spent at least ten times their account's median[^motion-winners]. Clearly different ideas give you more chances than versions of one. We set out that argument in [why variety beats one perfect ad](/blog/creative-testing-with-vox-pop).`,

    {
      type: 'comparison',
      title: 'A paid creator or a stranger',
      left: {
        label: 'Paid creator',
        items: ['Has read the brief', 'Knows the product before the camera rolls', 'Can do the take again', 'Viewers know someone paid them'],
      },
      right: {
        label: 'Stranger on the street',
        items: ['Hears the question for the first time', 'Meets the product on camera', 'Gives one first reaction', 'Gains nothing from a kind answer'],
      },
      verdict: 'Both have a place. A creator is better at showing use, and a stranger is better at a first reaction. [Vox pop vs UGC](/blog/vox-pop-vs-ugc) compares them in full.',
    },

    {
      type: 'video',
      brand: 'BreadBerry',
      title: 'Salt Vs Sweet',
      caption: 'BreadBerry, "Salt Vs Sweet". The question is in the title: salt or sweet?',
    },

    // ---------------------------------------------------------------- 3. Trust
    { type: 'h2', id: 'why-people-trust-strangers', text: 'Why do people trust a stranger on camera?', toc: 'Why people trust strangers' },

    `Because people trust people more than they trust ads, and a stranger on camera is the nearest an ad gets to a person. The research here is strong, with one caution about what it covers.`,

    `In [Nielsen's 2021 global survey](https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/) of more than 40,000 people, 88% said they trust recommendations from people they know more than any other channel[^nielsen-trust].`,

    `When Nielsen last split the figure out for India, from fieldwork in 2011, 91% of Indians online trusted recommendations from people they knew, against 48% for online video ads[^nielsen-india]. That figure is old. We include it because it's the only India split we could open, and the gap is wide.`,

    { type: 'h3', id: 'ordinary-voices', text: 'Ordinary voices move opinion' },

    `Newsroom research adds a twist. In a 2012 study of TV news, Lefevere, De Swert and Walgrave found that ordinary people in news items did more to shape what viewers thought the public believed than experts or politicians did[^lefevere].`,

    `A 2022 experiment went further. Viewers rated news items with vox pops as less trustworthy than items in which an expert presented poll figures. Yet the vox pops shifted their personal opinions more[^vox-pop-vs-expert].`,

    `People said they trusted the expert. The street moved them anyway.`,

    `Media researchers call the wider pattern [exemplification](https://doi.org/10.1177/009365094021001004): one vivid person on screen sways judgments more than a percentage does[^exemplification]. Our guide to the [psychology of vox pop](/blog/psychology-of-vox-pop) covers the effects behind it.`,

    {
      type: 'callout',
      tone: 'warning',
      title: `A stranger isn't word of mouth`,
      text: `Word of mouth is a friend telling you what they bought. A stranger on camera is someone you'll never meet giving a first reaction. Studies of word-of-mouth sales measure the first, so don't let anyone quote them about videos, us included.`,
    },

    `What a stranger borrows from word of mouth is the ingredient, not the result: an ordinary person's honest reaction, with nothing to sell you.`,

    // ---------------------------------------------------------------- 4. Attention
    { type: 'h2', id: 'the-first-second', text: 'Why does the first second matter so much?', toc: 'The first second' },

    `Because a feed gives each post very little time. Facebook's 2016 research found people spend about 1.7 seconds with a piece of content in a mobile feed, against 2.5 seconds on desktop[^fb-attention]. The opening has to earn the stop.`,

    `The same study looked at which video ads people remembered. Recall was strongest when the ads showed the product or service, included conversations and made their point without wasting time[^fb-attention]. The study also found feed viewing is fast and often silent, so ads need to make sense with the sound off, through captions or other visual cues.`,

    `A vox pop fits that list closely. The product sits in someone's hand, the whole video is a conversation, and a good one makes its point in a few answers. Captions carry it when the sound is off.`,

    { type: 'h3', id: 'what-platforms-reward', text: 'What the platforms reward now' },

    `Platforms say what they rank on. In January 2025, Instagram's head named watch time, likes and sends as the three signals that matter most[^instagram-signals]. YouTube shows Shorts creators how many viewers [stayed to watch](https://support.google.com/youtube/answer/12220281) rather than swiping away[^yt-stayed].`,

    `Both reward the same behaviour: people who stop, keep watching and pass it on. A real reaction to a real question gives them a reason to do all three, though nothing can force it. Four habits follow for the opening.`,

    {
      type: 'list',
      items: [
        'Open on the reaction or the question, never on a logo card.',
        `Put the product in shot early, in someone's hand, so the brand is there without a pitch.`,
        'Caption every answer, so the video works on mute.',
        'Cut the hello and the thank-you. The first frame is already the video.',
      ],
    },

    `Our guide to [opening lines for street interviews](/blog/street-interview-hooks) goes through the first seconds in detail.`,

    // ---------------------------------------------------------------- 5. Creative vs targeting
    { type: 'h2', id: 'creative-vs-targeting', text: 'Does the creative matter more than the targeting?', toc: 'Creative vs targeting' },

    `Often, yes. When the creative is strong, Nielsen's 2017 analysis found it was the overwhelming driver of an ad's success in market: up to 80% of the effect for TV and 89% for digital[^nielsen-creative].`,

    `An older Nielsen study, Project Apollo in 2006, put the creative's share of advertising's sales lift at 65%. Nielsen's 2017 follow-up found the media's share had grown over the years in between, from 15% to 36%[^nielsen-apollo].`,

    {
      type: 'stat',
      value: '88%',
      label: 'trust recommendations from people they know above any other channel',
      source: 'nielsen-trust',
      note: 'Nielsen, 2021, more than 40,000 people',
    },
    {
      type: 'stat',
      value: '1.7 s',
      label: 'average time spent with a post in a mobile feed',
      source: 'fb-attention',
      note: 'Facebook IQ, 2016',
    },
    {
      type: 'stat',
      value: '89%',
      label: `of a digital ad's effect came from strong creative, at most`,
      source: 'nielsen-creative',
      note: 'Nielsen, 2017',
    },

    `Two readings follow. First, the video itself is the part of an ad you control most, so it deserves the most care. Second, the media plan still matters, and in our view the creative now decides more of who stops, because platforms do more of the finding for you.`,

    `A vox pop is one way to make the creative carry more. It isn't the only way. A weak question sinks it as fast as a weak script sinks a studio ad.`,

    { type: 'h3', id: 'strong-creative-in-a-vox-pop', text: 'What strong creative looks like in a vox pop' },

    `In a street interview, the creative is mostly decided before anyone picks up a mic. It's the question, the way the product meets the person, and the follow-up the host has ready. The edit then decides which of the real answers open, which ones clash and where the product lands.`,

    `That's why we lock the goal, the products, the audience, the core message, the must-haves and the things to avoid before every shoot. The answers stay real. Everything around them is planned, and [how a vox pop shoot works](/blog/how-a-vox-pop-shoot-works) walks through it.`,

    // ---------------------------------------------------------------- 6. AI
    { type: 'h2', id: 'real-faces-vs-ai', text: 'Do real faces beat AI-made ads?', toc: 'Real faces vs AI' },

    `The early evidence says viewers notice, and they don't like what they notice. In a 2024 NielsenIQ study of more than 2,000 people, viewers spotted most of the AI-made ads they were shown[^nielseniq-ai].`,

    `They found those ads more annoying, boring and confusing than other ads. Brain scans of about 150 participants showed weaker memory activity, even for the better AI ads[^nielseniq-ai].`,

    `Stated preference points the same way. Canva's 2026 State of Marketing and AI report surveyed 3,547 consumers in seven countries. As reported by The Next Web, 78% said they'd prefer adverts that people had made, and 87% said the best advertising still needs a human touch[^canva-tnw].`,

    `That's what people say they want, which isn't always what they watch, so treat it as a signal rather than proof. Kreators.Army films real strangers, never AI or paid actors. We look at what viewers notice, and where AI does help a video team, in [AI-made ads vs real people](/blog/ai-ads-vs-real-people).`,

    // ---------------------------------------------------------------- 7. The research in one table
    { type: 'h2', id: 'research-in-one-table', text: 'What does the research say, in one table?', toc: 'The research in one table' },

    `Here is every finding in this guide on one screen, with its source and what it means for a street interview. The dates matter: some of these studies are old, and we say so.`,

    {
      type: 'table',
      caption: 'What the research says, and what it means for a vox pop',
      head: ['Finding', 'Source and year', 'What it means for a vox pop'],
      rows: [
        ['People trust people they know above any ad', 'Nielsen, 2021', 'A real person beats a pitch'],
        ['In India, 91% trusted people they knew; 48% trusted video ads', 'Nielsen India, 2011 fieldwork', 'The same gap, older data'],
        ['Ordinary people shape views of public opinion more than experts', 'Lefevere and others, 2012', 'Several strangers can feel like a crowd'],
        ['Vox pops moved opinions more, though trusted less', 'Communications, 2022', 'Belief and persuasion are different things'],
        ['One vivid case outweighs a statistic', 'Brosius and Bathelt, 1994', 'One clear reaction beats a claim'],
        ['About 1.7 seconds per post in a mobile feed', 'Facebook IQ, 2016', 'Open on the reaction'],
        ['Recall rose with products shown and conversations', 'Facebook IQ, 2016', 'Product in hand, captions on'],
        [`Strong creative drove up to 89% of a digital ad's effect`, 'Nielsen, 2017', 'The video deserves the most care'],
        ['Viewers spot most AI-made ads and remember them less', 'NielsenIQ, 2024', 'Real faces carry weight'],
        ['About 5% of Meta ads became winners', 'Motion, 2026', 'Test clearly different ideas'],
        ['TV vox pops rarely represent everyone', 'Beckers, 2017', `Answers aren't a survey`],
      ],
      rowHeaders: true,
    },

    `Read down the right-hand column and a pattern shows. Every finding is about attention or belief. None of them is about sales, which is why the honest claim for the format stops where it does.`,

    // ---------------------------------------------------------------- 7b. What it suits
    { type: 'h2', id: 'what-it-suits', text: 'Which products and brands does vox pop suit?', toc: 'What it suits' },

    `Products people can try in a minute, and questions people already have a view on. The research favours formats that win attention and belief, and a street interview does both best when a stranger can meet the product on the spot.`,

    `Food, drink, fragrance, clothing, home goods and gadgets all qualify, because people can taste, smell, hold or guess the price of them. So do launches, pop-ups and events, where people are already gathered and curious. Founder-led brands can work too, with the founder asking the questions.`,

    `It gets harder when the product takes weeks to show what it does, such as a mattress or a skincare routine, or when the choice is private. A street can still help with the question around the product, such as how people sleep or what they spend on, as long as nobody has to share more than they would with a stranger.`,

    `The picker below runs your next brief through the same three questions we ask.`,

    {
      type: 'widget',
      widget: 'picker',
      id: 'is-it-a-vox-pop-job',
      props: {
        title: 'Is your next brief a job for a vox pop?',
        intro: 'Answer for the one video you need most.',
        questions: [
          {
            q: 'Can a stranger try, taste, smell, hold or guess something about it in a minute?',
            options: [
              { text: 'Yes', outcomes: ['vox-pop'] },
              { text: 'Not really', outcomes: ['other-format', 'with-care'] },
            ],
          },
          {
            q: 'What does the video need to do?',
            options: [
              { text: `Get noticed by people who don't know us`, outcomes: ['vox-pop'] },
              { text: 'Explain how it works, step by step', outcomes: ['other-format'] },
              { text: 'Reassure people who are about to buy', outcomes: ['with-care'] },
            ],
          },
          {
            q: 'Does the message need exact, approved wording?',
            options: [
              { text: 'No, real reactions are fine', outcomes: ['vox-pop'] },
              { text: 'One or two lines must be exact', outcomes: ['with-care'] },
              { text: 'Every word needs sign-off', outcomes: ['other-format'] },
            ],
          },
        ],
        outcomes: [
          {
            id: 'vox-pop',
            title: 'A good job for a vox pop',
            text: 'Plan one question per video, with a follow-up, and let strangers react on camera.',
            reasons: ['Strangers can react in seconds', 'The question carries the video'],
          },
          {
            id: 'with-care',
            title: 'A vox pop can help, with care',
            text: 'Use the street for the reaction, and put the exact wording or the reassurance on screen or in a second video.',
            reasons: ['The answers stay real', 'The fixed lines live in the caption or the ad text'],
          },
          {
            id: 'other-format',
            title: 'Start with another format',
            text: 'A demo, a creator video or a testimonial will do this job better. A vox pop can come later, as the way in.',
            reasons: [`Strangers can't teach a product`, 'Approved scripts need a presenter'],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 8. Where it falls short
    { type: 'h2', id: 'where-it-falls-short', text: 'Where does vox pop fall short?', toc: 'Where it falls short' },

    `In more places than most agencies admit. These are the jobs we'd hand to another format, and the traps that make a vox pop look worse or better than it is.`,

    {
      type: 'list',
      items: [
        '**Step-by-step demos.** A stranger meeting your product for the first time can react to it, not teach it. Use a screen recording or a creator for the how-to.',
        `**A question nobody cares about.** The format runs on the question. If people on the street shrug, the video will too.`,
        `**Claims that need proof.** Health, safety and performance claims need evidence and a qualified voice. A street answer can't carry them.`,
        '**Lukewarm answers.** Some people are polite and flat. Real strangers mean real misses, which is why a shoot asks far more people than the edit uses.',
        `**A weak offer or a slow page.** A vox pop can bring people to look. It can't fix a price, a checkout or a product page that loses them.`,
        `**Topics too private for a footpath.** Health conditions, debt and relationships in trouble don't belong on a street. People either perform or walk away.`,
      ],
    },

    { type: 'h3', id: 'not-a-survey', text: `A vox pop is not a survey` },

    `Street answers aren't a sample of anyone. A study of 2,000 Flemish TV vox pops found journalists hardly ever told viewers the people interviewed might not represent everyone[^beckers]. A later study of the same sample found most vox pop news items showed only one point of view[^opinion-balance].`,

    `Treat answers as reactions, not data. Cast widely on purpose, and keep the answers that disagree, because a mixed edit reads as real and a row of identical praise reads as staged.`,

    { type: 'h3', id: 'last-click', text: 'Last-click reports undercount it' },

    `A vox pop usually meets people early, before they're ready to buy. Reports that credit only the last ad someone clicked before buying will hand most of the credit to whatever came later: a search ad, a retargeting ad or an email.`,

    `That doesn't make the vox pop useless, and it doesn't make it brilliant either. It means you need to judge a way-in format on the job it does. The next section shows how.`,

    // ---------------------------------------------------------------- 9. How to judge it
    { type: 'h2', id: 'how-to-judge', text: 'How should you judge a vox pop video?', toc: 'How to judge it' },

    `In three steps, in order: did people stop, did they keep watching, and did they do something over the next few weeks? Judge each one against your own other content, not against a number from someone else's account.`,

    {
      type: 'table',
      caption: 'Three questions for judging a vox pop, and the limits of each',
      head: ['Question', 'What to look at', `What it can't tell you`],
      rows: [
        ['Did people stop?', 'Views past the first few seconds, or 3-second plays in Meta', 'Whether they liked the brand'],
        ['Did they keep watching?', 'Average watch time and plays to the end', 'Whether they will buy'],
        ['Did they act?', 'Profile visits, clicks, searches for your name and sales over weeks', 'Which single video caused it'],
      ],
      rowHeaders: true,
    },

    `Reports use a handful of terms for these three questions. The cards below give each one in a sentence.`,

    {
      type: 'widget',
      widget: 'flipCards',
      id: 'report-terms',
      props: {
        title: `Four terms you'll meet in ad reports`,
        cards: [
          { front: 'Hook rate', back: 'The share of people shown a video who watched at least the first three seconds. A rough measure of whether the opening earned the stop.' },
          { front: 'Hold rate', back: 'The share who kept watching to the end, or past a set point such as 15 seconds. It shows whether the middle of the video held them.' },
          { front: 'Last-click attribution', back: 'A way of reporting that gives all the credit for a sale to the last ad someone clicked. It undercounts videos that introduced people earlier.' },
          { front: 'Learning phase', back: `Meta's name for the first stretch of a new ad set, while its delivery settles. Results in this period are less stable, so don't judge too early.` },
        ],
      },
    },

    `The right-hand column matters as much as the middle one. Attention numbers show interest. On their own they can't show that a video paid for itself, and no honest studio will claim otherwise. Our FAQ on [how to judge the videos](/faq/how-should-we-judge-the-videos) puts it in a paragraph.`,

    {
      type: 'steps',
      id: 'fair-test',
      title: 'How to run a fair test of a vox pop, in five steps',
      intro: 'Do this on your own account, with your own numbers.',
      howTo: true,
      steps: [
        { name: 'Pick one job', text: 'Decide what the video is for: new people noticing you, or people who know you taking a closer look. One test, one job.' },
        { name: 'Give it room of its own', text: 'Run vox pops against each other first, in a campaign or ad set of their own, rather than against ads with months of history behind them.' },
        { name: 'Hold the rest steady', text: `Use the same offer, the same landing page and a similar budget. In Meta's own A/B tests, each version goes to a separate group, so nobody sees both[^meta-ab].` },
        { name: 'Wait long enough', text: `Give it at least as long as people usually take to buy from you. Meta says results in a new ad set are less stable at first and aren't a reliable guide to later performance[^meta-learning].` },
        { name: 'Read attention first, then action', text: 'Compare stops and watch time with your other ads, then look at clicks, searches and sales over the following weeks.' },
      ],
    },

    { type: 'h3', id: 'what-a-good-number-looks-like', text: 'What does a good number look like?' },

    `There's no universal one. A share of people who watched past three seconds that looks strong for a snack brand may look weak for a phone case, and both depend on the audience, the placement and the account.`,

    `So compare a vox pop with your own other videos, shown to similar people, over the same weeks. If it opens better and holds longer than what you usually run, it's doing its job. Anyone who quotes a single benchmark for every brand is selling something.`,

    `If you run ads on Meta, [how to use vox pop videos in Meta ads](/blog/vox-pop-videos-in-meta-ads) turns these steps into a full test plan.`,

    { type: 'cta', text: 'Want to test the format on your own product before you spend on a batch? Most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope.' },

    // ---------------------------------------------------------------- 10. Sources
    { type: 'h2', id: 'how-we-picked-sources', text: 'How did we pick the sources?', toc: 'How we picked the sources' },

    `Every number in this guide comes from a page we opened and read, and each one is linked in the list at the end. We followed four rules.`,

    {
      type: 'list',
      ordered: true,
      items: [
        `**Primary sources only.** The publisher's own page or the paper itself, never a roundup that quotes it.`,
        '**Dates shown.** Some findings are old, such as the 2016 attention study and the 2011 India trust figures. We say so where they appear.',
        '**Weak ones labelled.** A vendor dataset or a survey of what people say they prefer is named as what it is.',
        `**No numbers of our own.** Client results belong to clients, and we don't use any here.`,
      ],
    },

    `We left out figures you'll see repeated online, including the claim that nearly half of a video's value sits in its first three seconds. We couldn't find a primary source for it. Test yourself on a few claims of this kind below.`,

    {
      type: 'widget',
      widget: 'quiz',
      id: 'finding-or-myth',
      props: {
        title: 'Finding or myth?',
        intro: 'Five claims you will hear about street interview ads. Pick one answer for each.',
        questions: [
          {
            q: 'People spend about 1.7 seconds with a post in a mobile feed.',
            options: [
              { text: 'A finding', points: 1 },
              { text: 'A myth', points: 0, why: 'It comes from Facebook IQ research published in 2016. Old, but measured.' },
            ],
            explain: 'Facebook IQ, 2016: 1.7 seconds on mobile against 2.5 on desktop.',
          },
          {
            q: `47% of a video's value is in its first three seconds.`,
            options: [
              { text: 'A finding', points: 0, why: 'We found no primary source for it, only pages that repeat it.' },
              { text: 'A myth', points: 1 },
            ],
            explain: 'Until someone shows the study, treat it as a myth.',
          },
          {
            q: 'In one experiment, vox pops shifted opinions more than an expert did, even though viewers trusted them less.',
            options: [
              { text: 'A finding', points: 1 },
              { text: 'A myth', points: 0, why: 'A 2022 experiment published in the journal Communications found exactly this.' },
            ],
          },
          {
            q: 'A street interview works like word of mouth, so word-of-mouth sales figures apply to it.',
            options: [
              { text: 'A finding', points: 0, why: `A stranger on camera isn't a friend's recommendation. Those studies measure something else.` },
              { text: 'A myth', points: 1 },
            ],
          },
          {
            q: 'Viewers spot most AI-made ads.',
            options: [
              { text: 'A finding', points: 1 },
              { text: 'A myth', points: 0, why: 'NielsenIQ found this in a 2024 study of more than 2,000 people.' },
            ],
          },
        ],
        results: [
          { min: 0, title: 'Worth a second look', text: 'Plenty of claims about video ads have no source. Ask for the study behind any number before you plan around it.' },
          { min: 3, title: 'Good instincts', text: 'You can tell a measured finding from a repeated one. Check the date on the ones you keep.' },
          { min: 5, title: 'Sharp', text: 'You read claims the way a researcher does. Bring that to the next agency pitch you sit through.' },
        ],
      },
    },

    { type: 'divider' },

    `One thing to do this week: pull your last ten ads and sort them by how many people watched past the first three seconds. Look at what the top three open on. If none of them opens on a person, you have your first test.`,

    `We control the question, the setup, who we approach, the follow-up and the edit. We can't control how a stranger answers. [Here's how we work with that](/how-we-work), and the [real street interviews in our video library](/video-library) show what it looks like.`,
  ],

  faqs: [
    {
      q: 'Do street interview ads work?',
      a: `They can, for specific jobs. A street interview is good at getting noticed by new people and at being believed, because the person answering has no stake in your product. It's weak at teaching how a product works or proving technical claims. Judge a street interview ad on attention first, then on what people do over the following weeks.`,
    },
    {
      q: 'Why do people watch vox pops to the end?',
      a: `Because nobody knows the answer yet, including the viewer. A vox pop sets up a question, and each answer is a small surprise, so people stay to hear the next one or the reveal. Contrast helps too: when two strangers disagree, viewers pick a side and wait to see who else agrees with them.`,
    },
    {
      q: 'Do people trust street interviews?',
      a: `Often more than they trust ads, though not always more than experts. Nielsen's 2021 survey found 88% of people trust recommendations from people they know above any other channel. A 2022 experiment found viewers trusted vox pops less than an expert with poll data, yet the vox pops moved their opinions more.`,
    },
    {
      q: 'Are vox pops good for sales?',
      a: `They can help, but no study shows a vox pop sells on its own, and no one should promise that. A vox pop usually meets people early, before they're ready to buy. Sales come from many touches, so look at what people do over several weeks, next to your other content, not at last-click reports alone.`,
    },
    {
      q: 'Can a vox pop make a brand look bad?',
      a: `It can, if the question invites mockery or the edit shows only one side. Plan the question so any honest answer is fine to post, lock the things to avoid in the brief, and keep some answers that disagree. A mixed edit reads as real. A row of identical praise reads as staged.`,
    },
    {
      q: 'How long before I know if a vox pop works?',
      a: `Attention shows up within days: whether people stopped and kept watching. What they do next takes longer, often weeks, depending on how long people usually take to buy from you. For ads, Meta says a new ad set needs time before its results settle, so don't judge a vox pop on its first few days.`,
    },
    {
      q: 'Is vox pop better than UGC?',
      a: `Neither is better in general. A vox pop shows many strangers reacting to one question, which suits getting noticed and earning belief. User-generated content (UGC) shows one person using the product, which suits showing it in a real day. Many brands use both. Our [vox pop vs UGC comparison](/blog/vox-pop-vs-ugc) sets them side by side.`,
    },
    {
      q: 'Is there research on vox pop ads specifically?',
      a: `Not much on ads as such. Most research on vox pops comes from TV news, where it has been studied for years: how ordinary voices shape opinion, and how rarely they represent everyone. Ad research covers the ingredients, such as trust in people, attention in feeds and the weight of the creative. We use both and keep them apart.`,
    },
    {
      q: 'Can you promise results from a vox pop?',
      a: `No. Results also depend on the platform, the audience, your account history, ad spend and the offer, none of which a studio controls. We build every video to earn attention and serve your goal, and we say plainly that we can't promise views or sales. Our [answer on results](/faq/do-you-guarantee-views) explains why.`,
    },
  ],

  sources: [
    {
      id: 'nielsen-trust',
      title: 'Beyond martech: building trust with consumers and engaging where sentiment is high',
      url: 'https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/',
      publisher: 'Nielsen',
      date: '2021-11',
      note: 'CLAIMS N01: 88% of global respondents trust recommendations from people they know more than any other channel; 40,000+ people, September 2021.',
    },
    {
      id: 'nielsen-india',
      title: 'In India, recommendations and online consumer reviews most trusted form of advertising',
      url: 'https://www.nielsen.com/news-center/2012/in-india-recommendations-and-online-consumer-reviews-most-truste/',
      publisher: 'Nielsen India',
      date: '2012',
      note: 'r1-stats N02 (weak, old): fieldwork 31 Aug to 16 Sep 2011; 91% trust recommendations from people they know, 48% trust online video ads.',
    },
    {
      id: 'lefevere',
      title: 'Effects of popular exemplars in television news',
      url: 'https://medialibrary.uantwerpen.be/oldcontent/container2608/files/Lefevere%2C%20De%20Swert%2C%20Walgrave%20-%20Effects%20of%20popular%20exemplars%20in%20television%20news.pdf',
      publisher: 'Communication Research 39(1) (author copy, University of Antwerp)',
      date: '2012',
      note: 'CLAIMS E05.',
    },
    {
      id: 'vox-pop-vs-expert',
      title: 'Power of the people or the expert? The influence of vox pop and expert statements on news-item evaluation, perceived public opinion, and personal opinion',
      url: 'https://www.degruyterbrill.com/document/doi/10.1515/commun-2019-0186/html',
      publisher: 'Communications 47(1), De Gruyter Brill',
      date: '2022',
      note: 'CLAIMS E04/R11.',
    },
    {
      id: 'exemplification',
      title: 'The utility of exemplars in persuasive communications',
      url: 'https://doi.org/10.1177/009365094021001004',
      publisher: 'Communication Research 21(1), Brosius and Bathelt',
      date: '1994',
      note: 'CLAIMS E06.',
    },
    {
      id: 'fb-attention',
      title: 'Capturing attention in feed: the science behind effective video creative',
      url: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative',
      publisher: 'Facebook IQ',
      date: '2016-04-20',
      note: 'CLAIMS N06, re-opened 2026-12-01: 1.7 s mobile vs 2.5 s desktop; Fors Marsh 0.25 s recall; recall strongest with products shown, conversations, brand links, succinct message; captions for sound-off.',
    },
    {
      id: 'instagram-signals',
      title: 'Instagram shares algorithm insights for 2025',
      url: 'https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/',
      publisher: 'Social Media Today',
      date: '2025-01',
      note: 'CLAIMS E22.',
    },
    {
      id: 'yt-stayed',
      title: 'Understand your YouTube content performance',
      url: 'https://support.google.com/youtube/answer/12220281',
      publisher: 'YouTube Help',
      note: 'CLAIMS E24: "stayed to watch" for Shorts.',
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
      id: 'nielsen-apollo',
      title: 'When it comes to advertising effectiveness, what is key?',
      url: 'https://www.nielsen.com/insights/2017/when-it-comes-to-advertising-effectiveness-what-is-key/',
      publisher: 'Nielsen',
      date: '2017-10',
      note: 'r1-stats N05: Project Apollo 2006, 65% from creative; media share 15% to 36%.',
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
      id: 'canva-tnw',
      title: '97% of marketers use AI daily, 78% of consumers wish they wouldn’t',
      url: 'https://thenextweb.com/news/canva-ai-marketing-consumer-trust-gap-report',
      publisher: `The Next Web, reporting Canva's State of Marketing and AI report 2026`,
      date: '2026-05-14',
      note: 'CLAIMS C01 (as reported; primary report blocks scripts): 3,547 consumers in seven countries; 78% prefer adverts made by people; 87% human touch.',
    },
    {
      id: 'motion-winners',
      title: 'Winning ads are rare',
      url: 'https://runneth.com/library/research/creative-benchmarks-2026/winners-are-rare',
      publisher: 'Motion, Creative Benchmarks 2026',
      date: '2026',
      note: 'C06, re-opened 2026-12-01: ~5% of 578,750 Meta creatives spend at least 10x their account median and $500; 6,015 accounts.',
    },
    {
      id: 'beckers',
      title: 'How ordinary is the ordinary (wo)man on the street? An analysis of vox pop characteristics in television news',
      url: 'https://doi.org/10.1080/17512786.2016.1223551',
      publisher: 'Journalism Practice 11(8) (Kathleen Beckers)',
      date: '2017',
      note: 'CLAIMS E07 (section 10 fix).',
    },
    {
      id: 'opinion-balance',
      title: 'Opinion balance in vox pop television news',
      url: 'https://researchdiscovery.drexel.edu/esploro/outputs/journalArticle/Opinion-Balance-in-Vox-Pop-Television/991021864984304721',
      publisher: 'Journalism Studies 19(2), Beckers, Walgrave and Van den Bulck',
      date: '2018',
      note: 'CLAIMS E08.',
    },
    {
      id: 'meta-ab',
      title: 'About A/B testing for Meta Ads',
      url: 'https://www.facebook.com/business/help/1738164643098669',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01: each version shown to a segment of the audience so nobody sees both; informal on/off testing not recommended.',
    },
    {
      id: 'meta-learning',
      title: 'About the learning phase for ad sets in Meta Ads Manager',
      url: 'https://www.facebook.com/business/help/112167992830700',
      publisher: 'Meta Business Help Center',
      note: 'Opened 2026-12-01: performance less stable during learning; results not necessarily indicative of future performance; exit after about 50 results in a week.',
    },
  ],

  related: ['what-is-vox-pop-content', 'psychology-of-vox-pop', 'vox-pop-vs-ugc', 'ai-ads-vs-real-people'],
};

export default post;
