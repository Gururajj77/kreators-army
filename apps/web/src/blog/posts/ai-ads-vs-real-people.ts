import type { Post } from '../types';
import meta from './ai-ads-vs-real-people.meta';

// (growth3 FMT-BN5, 2026-12-01) AI-made ads vs real people: the competitor's opinion post on AI-made ads (polish reads fake, strangers are
// unpredictable, detail a generator can't invent) plus the Canva "ads made by people" figure that wave 2 removed (put back here on the founder's
// 2026-12-01 instruction, as reported by The Next Web and in our own words). Their coined terms and slogans are never used. India's AI-labelling
// rules are not cited because their primary text was not opened; the post says they are changing and points to the endorsement guidelines.

const post: Post = {
  meta,

  answer: `Viewers often spot AI-generated ads. In a 2024 NielsenIQ study they found them more annoying, boring and confusing than other ads, and brain scans showed weaker memory activity. Someone real, on a real street, gives the feed something AI can't easily fake: a reaction that happened. Kreators.Army films real strangers, never AI or paid actors.`,

  takeaways: [
    `Viewers often spot AI-made ads. In NielsenIQ's 2024 study, they found them more annoying, boring and confusing, and remembered them less.`,
    `In a 2026 survey reported by The Next Web, about four in five people said they'd prefer ads made by people. Treat it as stated preference, not proof.`,
    'A real reaction shows things a generated one struggles to: an answer nobody planned, an odd exact detail, people who disagree.',
    `AI can help a video team with subtitles, translation drafts and rough cuts. It shouldn't make the faces or voices of people who weren't there.`,
    `If a person in an ad is paid, cast or not who they appear to be, say so. India's endorsement guidelines expect clear disclosure.`,
  ],

  body: [
    `Picture two ads for the same candle. In the first, a flawless face in perfect light says it smells like a summer evening. In the second, a stranger on a footpath sniffs the jar, frowns, and says it reminds them of their grandmother's cupboard.`,

    `The first could come out of a generator in minutes. The second couldn't, because nobody knew that answer was coming, including the person who gave it.`,

    `AI tools can now make faces, voices and whole ads on demand. This guide looks at what the research says viewers notice and what a real reaction shows that a generated one can't. It also covers where AI does help a video team, and what India's rules say about honesty in ads.`,

    `Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands, so we have a side in this. We'll say where the evidence ends and our view begins.`,

    // ---------------------------------------------------------------- 0. What is it
    { type: 'h2', id: 'what-is-an-ai-ad', text: 'What counts as an AI-generated ad?', toc: 'What counts as AI-made' },

    `Any ad where a tool made something a viewer would assume a camera filmed: a face, a voice, a person, a place or an answer. Using AI to tidy real footage is a different thing, and the line between the two matters.`,

    {
      type: 'definition',
      id: 'ai-generated-ad',
      term: 'AI-generated ad',
      text: 'An AI-generated ad is an ad in which people, voices, scenes or words were produced by software rather than recorded from life. It ranges from a fully generated presenter to a real clip with a synthetic voice laid over it.',
    },

    `The table sorts the common kinds by what a viewer would assume, which is the question that decides whether a label is needed.`,

    {
      type: 'table',
      caption: 'Kinds of AI use in video ads, and what a viewer assumes',
      head: ['Kind', 'What the tool makes', 'What a viewer assumes'],
      rows: [
        ['AI avatar or presenter', 'A whole person, face and voice', 'A real presenter, unless told'],
        ['AI "UGC"', 'A generated creator reading a script', 'A real customer'],
        ['Generated scene', 'The place, the product shot or a crowd', 'A real place and real people'],
        ['Changed real footage', 'New words, a new voice or new lip movement', 'That the person said it'],
        ['Assisted editing', 'Subtitles, clean-up, rough cuts', 'Nothing different, if checked'],
      ],
      rowHeaders: true,
    },

    `The first four put something in front of the viewer that never happened. The last one helps handle something that did. Most of this guide is about the gap between them.`,

    {
      type: 'widget',
      widget: 'flipCards',
      id: 'ai-terms',
      props: {
        title: 'Five terms, one line each',
        cards: [
          { front: 'Synthetic media', back: 'Images, video or audio produced or changed by software so that it looks or sounds recorded from life.' },
          { front: 'AI avatar', back: 'A generated person who presents or speaks in a video, often from a typed script.' },
          { front: 'AI UGC', back: 'Generated videos made to look like a customer or creator filmed them on a phone.' },
          { front: 'Material connection', back: 'Any link between an endorser and the brand, such as payment, gifts, a job or family. India\'s guidelines expect endorsers to disclose it.' },
          { front: 'Disclosure', back: 'A clear label, such as "advertisement" or "paid promotion", placed where viewers will see it.' },
        ],
      },
    },

    // ---------------------------------------------------------------- 1. Can people tell
    { type: 'h2', id: 'can-people-tell', text: 'Can people tell when an ad is AI-made?', toc: 'Can people tell?' },

    `Often, yes. In a 2024 NielsenIQ study of more than 2,000 people, viewers identified most of the AI-generated ads they were shown, from low-quality to high-quality examples[^nielseniq-ai].`,

    `The study went further than spotting. Viewers found the AI-made ads less engaging, and more annoying, boring and confusing than traditional ads. Brain activity was measured for about 150 of the participants, and the AI-made ads showed weaker memory activation, even the better ones[^nielseniq-ai].`,

    {
      type: 'quote',
      text: 'Consumers intuitively identified most of the AI-generated ads',
      attribution: 'NielsenIQ, December 2024',
      source: 'nielseniq-ai',
    },

    `Two cautions. The study tested ads of mixed quality, and the tools have improved since. And spotting an AI ad isn't the same as refusing to buy from it.`,

    `What the research does show is a cost. An ad people find annoying and then forget is an ad that has to work harder for every result.`,

    { type: 'h3', id: 'what-the-study-did-not-test', text: `What the study didn't test` },

    `It didn't compare AI-made ads with street interviews, or with creator videos, so it can't tell you which of those does better. It compared AI-made ads with traditional ones and measured how people reacted.`,

    `That's still useful. It suggests that the tells are noticed, that noticing them costs attention and memory, and that better tools haven't removed the problem yet. It doesn't tell you any one format will sell.`,

    { type: 'h3', id: 'tells-in-a-feed', text: 'Why small tells matter in a feed' },

    `A feed gives each post very little time. Facebook's 2016 research found people spend about 1.7 seconds with a piece of content in a mobile feed[^fb-attention]. In that time, anything that feels slightly off gives the viewer a reason to move on.`,

    `The tells are small: skin that is too smooth, hands that don't quite hold the product, a voice with no breath in it, a crowd where nobody looks at the camera. Nobody stops to list them. They just scroll.`,

    // ---------------------------------------------------------------- 2. Prefer people
    { type: 'h2', id: 'prefer-people', text: 'Do people prefer ads made by people?', toc: 'Do people prefer people?' },

    `They say they do. Canva's 2026 State of Marketing and AI report surveyed 3,547 consumers in seven countries. As reported by The Next Web, about four in five, 78%, said they'd prefer adverts made by people, and 87% said the best advertising still needs a human touch[^canva-tnw].`,

    `The same coverage reports that 70% of consumers think it will one day be impossible to tell whether an advert was AI-made without a label[^canva-tnw]. People expect the line to blur, and they want to be told.`,

    {
      type: 'callout',
      tone: 'note',
      title: 'Read this as stated preference',
      text: 'A survey records what people say they want. What they watch and buy can differ. Treat the Canva figures as a sign of mood, and the NielsenIQ study, which measured reactions, as the stronger evidence.',
    },

    `Older trust research points the same way. In Nielsen's 2021 global survey of more than 40,000 people, 88% trusted recommendations from people they know more than any other channel[^nielsen-trust].`,

    `People have always trusted people more than ads. A generated person presented as a real one is an ad pretending to be a person, which is exactly the thing that trust was never meant to cover.`,

    { type: 'h3', id: 'why-preference-matters', text: 'Why stated preference still matters' },

    `A preference that people state out loud shapes how they react when they find out. An ad that turns out to be AI-made after the viewer believed it was real can feel like a trick, and a trick is remembered for the wrong reasons.`,

    `That risk grows with the claim. A generated mascot nobody mistakes for a person carries little of it. A generated "customer" giving a testimonial carries a lot.`,

    {
      type: 'stat',
      value: '78%',
      label: 'said they would prefer adverts made by people',
      source: 'canva-tnw',
      note: 'Canva, 2026, as reported by The Next Web',
    },
    {
      type: 'stat',
      value: '88%',
      label: 'trust recommendations from people they know above any other channel',
      source: 'nielsen-trust',
      note: 'Nielsen, 2021',
    },

    // ---------------------------------------------------------------- 3. What a real reaction shows
    { type: 'h2', id: 'what-real-shows', text: `What does a real reaction show that a generated one can't?`, toc: 'What a real reaction shows' },

    `Things nobody planned. A real stranger brings an answer that surprises everyone, details too odd to invent, and disagreement with people they have never met. A generator can imitate the look of all three, but it can't make them have happened.`,

    {
      type: 'list',
      items: [
        `**An answer nobody planned.** The host doesn't know what's coming, and the viewer can tell. That doubt is what keeps people watching.`,
        `**Odd, exact detail.** An answer like "it reminds me of my grandmother's cupboard" is too specific to script. Real memories come out sideways.`,
        '**People who disagree.** Two strangers arguing over salt or sweet makes a question feel real. A generated crowd tends to agree with the brief.',
        '**Hesitation.** A pause before the answer, a laugh, a change of mind. A good edit cuts the dead air and keeps the moments where someone is thinking.',
        '**A place you could find.** A real street, real weather and real people walking past who are not performing.',
      ],
    },

    `Media researchers have a name for why this lands. Exemplification research finds one vivid person on screen sways judgments more than a statistic does[^exemplification]. In our view, a vivid person who visibly exists does it better still.`,

    {
      type: 'video',
      brand: 'Waxys',
      title: 'Smell On A Date',
      caption: 'Waxys, "Smell On A Date". The question is in the title: what should you smell like on a date?',
    },

    { type: 'h3', id: 'three-ways', text: 'Three ways to put a person in an ad' },

    `An AI-made presenter, a scripted creator and a real stranger can all appear in the same kind of ad. They can't all show the same things, and the table below sets out where each one is strong.`,

    {
      type: 'table',
      caption: 'AI-made, scripted creator, real stranger: what each can and cannot show',
      head: ['What it can show', 'AI-made person', 'Scripted creator', 'Real stranger'],
      rows: [
        ['A first reaction nobody planned', 'No', 'Rarely', 'Yes'],
        ['A product used in a real day', 'An imitation of one', 'Yes', 'Only a first try'],
        ['Exact, approved wording', 'Yes', 'Yes', 'No'],
        ['Several people disagreeing', 'An imitation of it', 'Hard to arrange', 'Yes'],
        ['A person who exists and agreed to appear', 'No', 'Yes', 'Yes'],
        ['One more version, quickly', 'Fast and cheap', 'A reshoot', 'A new question on the street'],
      ],
      rowHeaders: true,
    },

    `Read across the rows, not down the columns. Each format wins some rows. The AI-made column only wins the rows where nobody needs to believe that something happened.`,

    // ---------------------------------------------------------------- 3b. Polish
    { type: 'h2', id: 'why-polish-reads-fake', text: 'Why does perfect polish read as fake now?', toc: 'Why polish reads as fake' },

    `Because viewers have learned what ads look like, and generators learned from ads. Flawless light, perfect skin and a confident script all signal "this was made", and AI makes that look cheaper than ever.`,

    `A rough edge does the opposite. Handheld framing, street noise and someone searching for a word all signal "this happened". None of them is hard to fake on its own. Together, with real people who disagree, they're hard to fake well.`,

    `Research on vox pops in the news adds a twist worth knowing. In a 2022 experiment, viewers rated news items with vox pops as less trustworthy than items where an expert presented poll figures, yet the vox pops shifted their personal opinions more[^vox-pop-vs-expert]. Looking less polished didn't stop ordinary voices from moving people.`,

    {
      type: 'widget',
      widget: 'beforeAfter',
      id: 'two-openings',
      props: {
        title: 'Same candle, two openings (an imagined example)',
        before: {
          label: 'Polished and generated',
          text: 'A flawless presenter in soft light: "This candle fills your home with the warmth of a summer evening."',
          points: ['Could be any candle', 'Reads as an ad in the first second'],
        },
        after: {
          label: 'Real and unplanned',
          text: 'A stranger on a footpath sniffs the jar, pauses, and laughs: "Why does this smell like my school bus?"',
          points: ['Too odd to script', 'The viewer wants to know what it smells like'],
        },
        note: 'Both lines are made up for this example. Only the second kind can happen on a real street.',
      },
    },

    // ---------------------------------------------------------------- 4. Where AI helps
    { type: 'h2', id: 'where-ai-helps', text: 'Where does AI help a vox pop team?', toc: 'Where AI helps' },

    `Behind the camera, not in front of it. AI tools are useful for the slow, repetitive parts of making a video, as long as a person checks the output and nothing is presented as something it isn't.`,

    {
      type: 'comparison',
      title: 'AI in a vox pop workflow',
      left: {
        label: 'Fine, with a human check',
        items: ['Drafting subtitles from the audio', 'First drafts of Hindi or Hinglish translations', 'Finding answers in hours of footage', 'Long lists of question ideas to argue over'],
      },
      right: {
        label: 'Not acceptable',
        items: ['Generated faces presented as strangers', 'Cloned voices of people who were never there', 'Changing what someone said', 'Adding people to a crowd who were not in it'],
      },
      verdict: 'The line is simple: AI can help a team handle what people said. It should never invent the people or change what they said.',
    },

    `Subtitles are the clearest case. Answers that mix Hindi and English are hard for automatic tools, so a draft saves time, and someone who speaks both still needs to check every line. Our guide to [editing vox pop videos](/blog/how-to-edit-vox-pop-videos) covers mixed-language subtitles in detail.`,

    `Question ideas are another. A tool can list fifty questions in seconds. Most will be bland, and the good ones still need to be tested on real people, which is the part no tool can do.`,

    { type: 'h3', id: 'where-the-line-blurs', text: 'Where the line gets blurry' },

    `Some uses sit in between. Cleaning street noise from a real answer is editing. Translating that answer into subtitles is editing too, as long as the subtitles say what the person said.`,

    `Making the same person appear to speak Tamil when they spoke English is different. The words on screen are now words they never said, so it needs their agreement and a clear label, or it shouldn't be done at all.`,

    {
      type: 'callout',
      tone: 'tip',
      title: 'Our position',
      text: `Kreators.Army films real strangers, never AI or paid actors. If a person on screen didn't exist, didn't say it or was told what to say, the video isn't a street interview, and it shouldn't be presented as one.`,
    },

    // ---------------------------------------------------------------- 4b. Brief
    { type: 'h2', id: 'brief-ai-cant-copy', text: `How do you plan a street interview that AI can't copy?`, toc: `Plan what AI can't copy` },

    `Plan for moments that only happen with a real product in real hands. The more the video depends on a sense, a surprise or a disagreement, the less a generator can imitate it convincingly.`,

    {
      type: 'list',
      items: [
        '**Use the senses.** Taste, smell and touch give answers that are specific and hard to predict. A blind test or a sniff-and-guess works well.',
        '**Ask about their life first.** A question about a habit or a memory gets detail no script would think of.',
        '**Plan for disagreement.** An A/B choice or a debate puts different people on different sides.',
        '**Keep the product in hand.** A real object in a real hand, label to camera, is the plainest proof the shoot happened.',
        '**Show the place.** A recognisable street, a market or a metro exit sets the video somewhere real.',
      ],
    },

    `These are the same choices we make when we plan any batch. Our guide to [eleven ways to vary a vox pop batch](/blog/eleven-ways-to-vary-a-vox-pop-batch) has a mechanism for each of them.`,

    {
      type: 'widget',
      widget: 'picker',
      id: 'film-or-generate',
      props: {
        title: 'Film it, or use a tool?',
        intro: 'Answer for one video you need. It points to the honest way to make it.',
        questions: [
          {
            q: 'Does the video need the viewer to believe something really happened?',
            options: [
              { text: 'Yes, a real reaction is the point', outcomes: ['film-it'] },
              { text: 'No, it explains or shows a product', outcomes: ['tool-labelled', 'film-it'] },
            ],
          },
          {
            q: 'Will a person appear to give their own opinion?',
            options: [
              { text: 'Yes', outcomes: ['film-it'] },
              { text: 'No people, or an obvious presenter', outcomes: ['tool-labelled'] },
            ],
          },
          {
            q: 'What do you need help with most?',
            options: [
              { text: 'The reaction itself', outcomes: ['film-it'] },
              { text: 'Subtitles, translation drafts or resizing', outcomes: ['tool-behind'] },
              { text: 'A product explainer', outcomes: ['tool-labelled'] },
            ],
          },
        ],
        outcomes: [
          { id: 'film-it', title: 'Film it with real people', text: 'Real strangers, a real product and a planned question. Nothing a generator makes will carry the same weight.', reasons: ['The reaction is the proof', 'Viewers spot fakes more often than you would hope'] },
          { id: 'tool-labelled', title: 'A tool can make it, with a clear label', text: 'Explainers and obvious presenters can be made with AI, as long as nobody could take them for a real person giving a real opinion.', reasons: ['Label anything a viewer might mistake for real'] },
          { id: 'tool-behind', title: 'Use AI behind the camera', text: 'Let tools draft subtitles, translations and rough cuts, and have a person check every line against what was said.', reasons: ['It saves time', 'It changes nothing the viewer sees as real'] },
        ],
      },
    },

    // ---------------------------------------------------------------- 4c. Mix
    { type: 'h2', id: 'mixing-ai-and-real', text: 'How should a brand mix AI and real people?', toc: 'Mixing AI and real people' },

    `By job. Use real people wherever the viewer needs to believe a reaction or an opinion, and use tools where nobody is being asked to believe anything about a person.`,

    {
      type: 'table',
      caption: 'Which jobs suit real people, and which suit AI tools',
      head: ['Job', 'Real people', 'AI tools'],
      rows: [
        ['First reactions to a product', 'Yes: strangers on the street', 'No'],
        ['Customer reviews and testimonials', 'Yes: real buyers, connections disclosed', 'No'],
        ['A product explainer', 'Optional', 'Yes, if clearly not a real person'],
        ['Subtitles and translation drafts', 'A person checks every line', 'Yes, as a first draft'],
        ['Resizing and reformatting', 'Not needed', 'Yes'],
        ['A brand mascot or character', 'Optional', 'Yes, nobody mistakes it for a person'],
      ],
      rowHeaders: true,
    },

    `The pattern is the same in every row. AI is fine wherever it can't mislead anyone about a person. Once a video asks the viewer to trust what someone said, that someone has to be real.`,

    `For the part that needs real people, [vox pop vs UGC](/blog/vox-pop-vs-ugc) compares strangers, creators and customers as ways to put them on screen.`,

    // ---------------------------------------------------------------- 5. India's rules
    { type: 'h2', id: 'india-rules', text: `What do India's rules say about honesty in ads?`, toc: `India's rules` },

    `They ask endorsers to disclose any connection with the brand. India's 2023 endorsement guidelines, written for celebrities, influencers and virtual influencers, expect terms such as "advertisement", "sponsored" or "paid promotion" whenever there is a material connection[^pib-endorsement].`,

    `For those endorsers, the guidelines define that connection widely. Money, free products, trips, discounts, gifts, and family, personal or employment ties all count[^pib-endorsement]. A cast actor playing a "customer" has a connection to the brand. So does a member of staff posing as a passer-by. A small thank-you given to everyone who stops is a greyer area, and a question for a lawyer.`,

    `The Advertising Standards Council of India's code is built on the same idea: ads should be honest and shouldn't mislead[^asci-code]. For AI-made people the honest test is the same as for actors. Would a viewer be misled about who is speaking, or whether it happened? If yes, label it clearly or don't run it.`,

    `Rules on labelling AI-made media are changing, in law and on the platforms, so check the current text before you publish. This is general information, not legal advice. Our [consent guide for street interviews](/blog/street-interview-consent-india) covers filming people and releases.`,

    {
      type: 'widget',
      widget: 'decisionTree',
      id: 'label-it',
      props: {
        title: 'Does this ad need a label?',
        intro: 'A planning aid, not legal advice.',
        start: 'connection',
        nodes: [
          {
            id: 'connection',
            q: 'Is anyone on screen paid, cast, staff or otherwise connected to the brand?',
            options: [
              { text: 'Yes', next: 'label' },
              { text: 'No', next: 'generated' },
            ],
          },
          {
            id: 'generated',
            q: 'Is any person, voice or answer in the ad generated or changed by AI?',
            options: [
              { text: 'Yes', next: 'presented-as-real' },
              { text: 'No', next: 'clear' },
            ],
          },
          {
            id: 'presented-as-real',
            q: 'Could a viewer think it is a real person saying what they really think?',
            options: [
              { text: 'Yes', next: 'do-not-run' },
              { text: 'No, it is obviously made up', next: 'label-ai' },
            ],
          },
        ],
        ends: [
          { id: 'label', title: 'Label the connection', text: 'Use a clear term such as "advertisement" or "paid promotion", where viewers will see it.', tone: 'caution' },
          { id: 'label-ai', title: 'Label it as AI-made', text: 'Say clearly that it was made with AI, and check the platform and legal rules that apply.', tone: 'caution' },
          { id: 'do-not-run', title: 'Do not run it as it is', text: 'A generated person presented as real misleads viewers. Change it or label it so nobody is misled.', tone: 'stop' },
          { id: 'clear', title: 'No label needed for this', text: 'Real people with no connection to the brand. Keep a record that everyone on camera agreed to be filmed.', tone: 'go' },
        ],
        note: 'A small thank-you given to everyone who stops is a grey area: ask a lawyer. Rules also differ by platform and change over time.',
      },
    },

    // ---------------------------------------------------------------- 6. Will AI replace
    { type: 'h2', id: 'will-ai-replace', text: 'Will AI make street interviews pointless?', toc: 'Will AI replace street interviews?' },

    `We don't think so, and we'll say plainly that this is our view, not a finding. The more generated video fills the feed, the more a real street stands out, because it's the one thing a generator can only imitate.`,

    `The survey above found most people expect AI ads to become impossible to spot without a label[^canva-tnw]. If that happens, proof that something really happened becomes worth more, not less: a real place, a real person, an answer that surprised the person who gave it.`,

    `That isn't a promise of views or sales for anyone. It's a bet about what people will keep paying attention to, and we'd rather make it in the open.`,

    {
      type: 'widget',
      widget: 'poll',
      id: 'trust-in-two-years',
      props: {
        question: 'In two years, which will you trust more in an ad?',
        options: ['A real stranger on a real street', 'A polished AI-made presenter', 'It depends on the product'],
        after: 'There is no wrong pick. Our bet is on the first, for the reasons above, and we may be wrong about how fast things change.',
      },
    },

    { type: 'h3', id: 'what-we-would-watch', text: `What we'd watch for` },

    `Three things would change our view. Tools that can't be told apart from real footage, even by careful viewers. Platforms that stop showing labels on AI-made ads. Or research showing people trust generated presenters as much as real ones once they know.`,

    `None of those is true today, as far as the evidence we've read goes. If they become true, we'll say so and update this guide.`,

    { type: 'h3', id: 'what-changes-for-brands', text: 'What changes for brands' },

    `If generated ads get cheaper and better, a brand's own proof gets more valuable: real customers, real places, real reactions. The work moves from making the ad to showing that the ad shows something true.`,

    `For a street interview, that means the basics matter more: real strangers, consent from everyone on camera, questions planned and answers left alone, and an edit that doesn't put words in anyone's mouth.`,

    // ---------------------------------------------------------------- 7. Check a claim
    { type: 'h2', id: 'check-real-people', text: 'How do you check a "real people" claim before you pay?', toc: 'Check a real-people claim' },

    `Ask for the process, not the promise. A team that films real strangers can tell you where, how people are approached and how consent is recorded.`,

    {
      type: 'steps',
      id: 'check-a-claim',
      title: 'Check a real-people claim in five steps',
      intro: 'Do this with any team that sells street interviews or customer videos, us included.',
      howTo: true,
      steps: [
        { name: 'Ask where and when it was filmed', text: 'A real shoot has a place, a date and a crew. Vague answers are a warning.' },
        { name: 'Ask how people are approached', text: 'Real strangers are stopped on the day. Ask what they are told about the brand before filming.' },
        { name: 'Ask how consent is recorded', text: 'Everyone on camera should agree to be filmed. Ask how that agreement is noted.' },
        { name: 'Watch several videos in a row', text: 'Real strangers vary a lot in how they look, talk and react. Cast or generated people tend to look alike.' },
        { name: 'Get it in writing', text: 'Ask for "real members of the public, never actors or AI" in the agreement itself.' },
      ],
    },

    `The checklist below holds the signs to look for while you watch. None of them proves anything alone. Together they tell you a lot.`,

    {
      type: 'widget',
      widget: 'checklist',
      id: 'signs-it-is-real',
      props: {
        title: 'Signs a street interview is real',
        intro: 'Tick what you can see across three or four of their videos. Your ticks stay in this browser.',
        items: [
          { id: 'variety', text: 'People of different ages, styles and ways of speaking' },
          { id: 'disagree', text: 'Answers that disagree with each other' },
          { id: 'pauses', text: 'Pauses, laughs and changed minds' },
          { id: 'place', text: 'A real place you could find on a map' },
          { id: 'background', text: 'People in the background who are not performing' },
          { id: 'team', text: 'A team that can say where and when each video was shot' },
        ],
        done: 'Plenty of signs of real people. Now ask for it in writing.',
      },
    },

    `Test your eye on the quiz below. Each line describes something you might notice in a street interview.`,

    {
      type: 'widget',
      widget: 'quiz',
      id: 'real-or-warning',
      props: {
        title: 'A sign of real people, or a warning sign?',
        intro: 'Pick one for each. None of these proves anything alone.',
        questions: [
          {
            q: 'Every person in the video agrees, in almost the same words.',
            options: [
              { text: 'A sign of real people', points: 0, why: 'Real strangers rarely agree that neatly. Identical praise suggests a script or a heavy edit.' },
              { text: 'A warning sign', points: 1 },
            ],
          },
          {
            q: 'Someone pauses, laughs, then changes their answer.',
            options: [
              { text: 'A sign of real people', points: 1 },
              { text: 'A warning sign', points: 0, why: 'Changed minds are hard to script and easy to recognise. It points to a real moment.' },
            ],
          },
          {
            q: 'Nobody in the background ever looks at the camera.',
            options: [
              { text: 'A sign of real people', points: 0, why: 'On a real street, passers-by often glance at a camera. A frozen or empty background is worth a second look.' },
              { text: 'A warning sign', points: 1 },
            ],
          },
          {
            q: 'An answer includes an odd, very specific memory.',
            options: [
              { text: 'A sign of real people', points: 1 },
              { text: 'A warning sign', points: 0, why: 'Specific, slightly strange detail is what real memories sound like.' },
            ],
          },
          {
            q: 'The team cannot say where or when the video was filmed.',
            options: [
              { text: 'A sign of real people', points: 0, why: 'A real shoot has a place and a date. Not knowing them is a red flag.' },
              { text: 'A warning sign', points: 1 },
            ],
          },
        ],
        results: [
          { min: 0, title: 'Look again', text: 'Real people disagree, hesitate and remember odd things. Scripts and generators tend to smooth those away.' },
          { min: 3, title: 'Good eye', text: 'You know the signs. Back them up by asking the team for the place, the date and how consent was recorded.' },
          { min: 5, title: 'Sharp eye', text: 'You read a street interview the way an editor does. Ask for it in writing all the same.' },
        ],
      },
    },

    `Our [12 questions to ask before you hire a vox pop agency](/blog/questions-to-ask-a-vox-pop-agency) puts this check alongside eleven others, and [does vox pop advertising work?](/blog/does-vox-pop-advertising-work) covers the wider research on the format.`,

    { type: 'cta', text: 'Want to see real strangers react to your own product? Most trials are 1 to 3 videos, usually ready 7 to 14 days after we confirm the scope.' },

    { type: 'divider' },

    `One thing to do this week: watch the last five ads in your own account with the sound off. For each one, ask whether a stranger would believe that something real happened in it. The ones where the answer is no are your first candidates to replace.`,

    `We control the question, the setup, who we approach, the follow-up and the edit. We can't control how a stranger answers, and we wouldn't want to. The [real street interviews in our video library](/video-library) show what that looks like, and [why vox pop](/why-voxpop) explains why we think it matters.`,
  ],

  faqs: [
    {
      q: 'Do AI-generated ads work?',
      a: `Sometimes, for some jobs, but the evidence so far is mixed at best. In NielsenIQ's 2024 study, viewers spotted most AI-made ads and found them more annoying, boring and confusing, with weaker memory activity in brain scans. AI can make ads quickly and cheaply. Whether people trust and remember AI-generated ads is a separate question.`,
    },
    {
      q: 'Can viewers tell an ad is AI-made?',
      a: `Often. NielsenIQ's 2024 study of more than 2,000 people found viewers identified most of the AI-generated ads they were shown, across low- and high-quality examples. The tools keep improving, though, and a 2026 survey reported by The Next Web found 70% of people expect AI ads to become impossible to spot without a label.`,
    },
    {
      q: 'Is AI UGC allowed in India?',
      a: `The rules we know of focus on honesty, not on the tool. India's endorsement guidelines ask for clear disclosure of any material connection, and ASCI's code asks that ads not mislead. A generated person presented as a real customer fails that test. Rules on labelling AI-made media are changing, so check the current text before you publish. This is general information, not legal advice.`,
    },
    {
      q: 'Do I need to label AI in ads in India?',
      a: `If a viewer could be misled about who is speaking or whether something really happened, label it. India's endorsement guidelines already expect clear disclosure of paid, gifted or employed endorsers, and rules on AI-made media are changing on the platforms and in law. Check the current rules before you publish. This is general information, not legal advice.`,
    },
    {
      q: 'Are AI avatars cheaper than a vox pop?',
      a: `Usually, per video, because a generated presenter needs no crew or street time. But the cost that matters is what the video does. In NielsenIQ's 2024 study, viewers spotted most AI-made ads and remembered them less. A cheaper video that people find annoying and forget can cost more in wasted spend than a real one.`,
    },
    {
      q: 'Do AI-made ads hurt brand trust?',
      a: `They can, when viewers feel misled. A generated person presented as a real customer can feel like a trick once people notice, and in a 2026 survey reported by The Next Web, about half (52%) said disclosure of AI use would make them more comfortable with AI in ads. Clearly labelled AI, used for explainers or obvious characters, carries far less of that risk.`,
    },
    {
      q: 'Does Kreators.Army use AI actors?',
      a: `No. Kreators.Army films real strangers, never AI or paid actors. Everyone on camera agrees to be filmed and to the video being used, including in ads. The answers are never scripted. We plan the question, the setup and the edit, but the people and what they say are real. You can watch the results in our video library.`,
    },
    {
      q: 'Can AI make a street interview?',
      a: `AI can make something that looks like one, with generated hosts and generated strangers. It can't make a real person's real answer. Presented as spontaneous, a generated street interview misleads viewers about what they're watching. If you use AI-made people in an ad, don't call it a street interview, and label it clearly.`,
    },
    {
      q: 'Can I use AI to translate a vox pop?',
      a: `For subtitles, yes, as a first draft that a fluent person checks against what was said. Making the person appear to speak another language with a cloned voice or new lip movement is different: they never said those words. That needs their agreement and a clear label, or it shouldn't be done.`,
    },
    {
      q: 'Will AI replace UGC creators?',
      a: `Some cheap, scripted creator work may move to AI, because a generator can read a script too. Work that depends on a real person, such as a creator's own routine or a stranger's first reaction, is harder to replace. In our view, the more generated video there is, the more real people stand out, but that's a view, not a forecast.`,
    },
  ],

  sources: [
    {
      id: 'nielseniq-ai',
      title: 'NIQ research uncovers hidden consumer attitudes toward AI-generated ads',
      url: 'https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/',
      publisher: 'NielsenIQ',
      date: '2024-12-12',
      note: 'CLAIMS N03: identified most AI ads; annoying, boring, confusing; weaker memory activation; 2,000+ participants, EEG for about 150.',
    },
    {
      id: 'canva-tnw',
      title: '97% of marketers use AI daily, 78% of consumers wish they wouldn’t',
      url: 'https://thenextweb.com/news/canva-ai-marketing-consumer-trust-gap-report',
      publisher: `The Next Web, reporting Canva's State of Marketing and AI report 2026`,
      date: '2026-05-14',
      note: 'CLAIMS C01, put back on the founder 2026-12-01 instruction (as reported; the primary report blocks scripts): 3,547 consumers, seven countries; 78% prefer adverts made by people; 87% human touch; 70% expect AI ads to become impossible to tell without disclosure; 52% cited disclosure of AI use when asked what would make them more comfortable with AI in advertising.',
    },
    {
      id: 'nielsen-trust',
      title: 'Beyond martech: building trust with consumers and engaging where sentiment is high',
      url: 'https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/',
      publisher: 'Nielsen',
      date: '2021-11',
      note: 'CLAIMS N01.',
    },
    {
      id: 'fb-attention',
      title: 'Capturing attention in feed: the science behind effective video creative',
      url: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative',
      publisher: 'Facebook IQ',
      date: '2016-04-20',
      note: 'CLAIMS N06.',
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
      id: 'vox-pop-vs-expert',
      title: 'Power of the people or the expert? The influence of vox pop and expert statements on news-item evaluation, perceived public opinion, and personal opinion',
      url: 'https://www.degruyterbrill.com/document/doi/10.1515/commun-2019-0186/html',
      publisher: 'Communications 47(1), De Gruyter Brill',
      date: '2022',
      note: 'CLAIMS E04/R11.',
    },
    {
      id: 'pib-endorsement',
      title: 'Centre releases endorsement guidelines for Celebs and Social Media Influencers',
      url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1892527',
      publisher: 'Press Information Bureau, Government of India',
      date: '2023-01-20',
      note: 'CLAIMS E26 (section 10 URL): disclosure terms; material connection includes money, free products, trips, discounts, gifts, family, personal or employment relationships.',
    },
    {
      id: 'asci-code',
      title: 'The ASCI Code and guidelines',
      url: 'https://www.ascionline.in/the-asci-code-guidelines/',
      publisher: 'Advertising Standards Council of India',
      note: 'The code is built on ads being honest and not misleading; used in the existing posts.',
    },
  ],

  related: ['vox-pop-vs-ugc', 'does-vox-pop-advertising-work', 'street-interview-consent-india'],
};

export default post;
