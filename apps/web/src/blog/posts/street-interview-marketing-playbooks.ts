import type { Post } from '../types';
import meta from './street-interview-marketing-playbooks.meta';

// (voice round, 2026-12-01) The framework names and ids stay (the blog index and other posts mention them). KIRANA keeps its six letters,
// because the glossary lists them; the other eight are written as five plain steps each (acronym: false), with the letter-only steps dropped.

const post: Post = {
  meta,

  answer:
    'Street interview marketing turns vox pop (unscripted answers from people on the street) into posts and ads. D2C brands can use it in ten ways. Build familiar trust, write for forwarding, keep the pauses, own one question and lead with doubt. Then move fast, log what people say, find hidden beliefs, design for sharing and price each usable moment.',

  takeaways: [
    "Street interviews borrow the trust people give to someone they know. Ask about the viewer's daily habits, in their words, until the brand feels familiar.",
    'Before posting, name the one person someone would forward the clip to. Then write the caption as that message.',
    'Keep at least two pauses or stumbles in each cut. Cut dead air, and keep the thinking.',
    'Lead with doubt. A sceptic saying "ye sab marketing hai" on camera opens a video more believably than a fan does.',
    "Log each answer's exact words, emotion, speaker type and question. The log becomes your copy and your next questions.",
    'Judge shoots by your own cost per usable moment, because nobody can promise you a return in advance.',
  ],

  body: [
    'Your ad account wants new creative every few weeks. Your last influencer post looked like the rest of the feed. And somewhere in your comments, a customer has written one simple sentence that sells your product better than anything your team scripted.',

    'Street interviews go out and find more sentences like that. A host takes one question to a footpath, people answer in their own words, and the best answers become posts and ads.',

    "Most guides we've read sell the format without teaching it, and few are written for India. This one has ten playbooks you can run in-house or with a studio. Each comes with a method, a street example and a tool, and you fill in your own numbers.",

    { type: 'h2', id: 'why-brands-use-street-interviews', text: 'Why are D2C brands turning to street interviews?', toc: 'Why brands use them' },

    "D2C brands use them because people trust other people more than ads, and a street interview puts an ordinary person's words where an ad would usually sit. It also shows a brand how its buyers talk.",

    "In Nielsen's 2021 global survey, 88% of people said they trust recommendations from people they know more than any other source[^nielsen-trust-2021]. An ad can't be someone you know.",

    'But a stranger on a footpath, answering in their own words, is about as close as advertising gets.',

    'One street shoot gives a brand four things:',

    {
      type: 'list',
      items: [
        '**Faces that look like your buyers**, where a polished ad would usually sit.',
        '**Openings you can test**, because each shoot gives you several first lines.',
        "**Your buyers' own language** for captions, product pages and briefs.",
        '**A reason to post often** without writing a new script each time.',
      ],
    },

    'The format also fits where Indian buyers already spend their time. About 588 million people in India watched short-form video in 2025, and slightly more of them lived in rural India than in cities[^iamai-2025]. Street interviews suit those feeds: vertical, quick and carried by a face and a voice.',

    'Paid reach gets more expensive whenever more brands bid for the same audience, so it helps to own content that earns attention before you pay to spread it.',

    'Why ordinary voices work is subtler than you might expect. In a 2022 experiment with TV news items, viewers rated vox pops as less trustworthy than an expert quoting a poll. But the vox pops moved their personal opinions more[^vox-pop-vs-expert-2022].',

    "We think viewers don't trust the format by default. They're moved when they recognise themselves in it, and the ten methods below earn that recognition on purpose.",

    { type: 'h2', id: 'what-a-street-interview-ad-is', text: "What is a street interview ad, and what isn't one?", toc: "What it is and isn't" },

    "A street interview ad is a paid or boosted post made from an unscripted street interview. The person on screen isn't an actor, isn't reading lines and wasn't told what to say.",

    {
      type: 'definition',
      term: 'Vox pop video',
      text: 'A vox pop video is a short street interview. A host takes one question to the street, people answer on camera without a script, and the best reactions are edited into a video for Reels, Shorts or other short-form feeds. Brands use vox pop to show how ordinary people talk about a product or idea.',
    },

    'Our guide to [what vox pop content is](/blog/what-is-vox-pop-content) covers the format from scratch. Street interview marketing is the wider practice of using those answers in organic posts, in ads, on product pages and in your own research.',

    "Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. We plan the question, the setup and who to approach, and we don't script what anyone says.",

    "Compare the formats by who's talking and what the viewer assumes about them.",

    {
      type: 'table',
      caption: 'Street interview ads and three other formats, as we see them',
      head: ['Format', 'Who speaks', 'What viewers tend to assume', 'Best used for'],
      rows: [
        ['Street interview ad', 'A stranger, unscripted', '"That could be me"', 'Habits, objections and comparisons'],
        ['User-generated content (UGC) ad', 'A creator or customer, often briefed', '"Probably paid, maybe honest"', 'Demos and routines'],
        ['Influencer post', 'A creator with a following', '"Paid, but I trust them"', 'Reaching that following'],
        ['Scripted ad', 'Actors or the brand', '"This is an ad"', 'Clear offers and launches'],
      ],
      rowHeaders: true,
    },

    'Each one has its place, and our [vox pop vs UGC comparison](/blog/vox-pop-vs-ugc) covers when each fits. But a street interview ad should never be faked:',

    {
      type: 'list',
      items: [
        '**Staged and passed off as unscripted.** Actors playing strangers, or answers fed in advance, make an ad that lies about what it is.',
        "**A testimonial in disguise.** A happy customer reading out praise isn't a street interview, and the praise isn't proof the product works.",
        '**A pitch holding a microphone.** If the host spends the clip selling, the viewer can tell within seconds.',
      ],
    },

    'The cards below sum up all ten methods. Swipe through, then read the ones that fit your next shoot.',

    {
      type: 'widget',
      widget: 'slides',
      id: 'ten-playbooks-deck',
      props: {
        title: 'The ten methods at a glance',
        slides: [
          { heading: '1. The KIRANA principle', text: "Be the shop on the corner. Ask about daily habits, in the viewer's words." },
          { heading: '2. The FORWARD test', text: 'Name who would forward this clip, and to whom. Caption it as that message.' },
          { heading: '3. The PEAK-VALLEY map', text: 'Mark highs and pauses before you edit. Keep at least two pauses.' },
          { heading: '4. The FIRST QUESTION advantage', text: 'Own one question nobody in your category asks, for a quarter.' },
          { heading: '5. The SKEPTIC flip', text: "Open with the viewer's own doubt. Keep the sceptic's words, whatever they say." },
          { heading: '6. The VELOCITY gap', text: 'A street cycle has fewer steps, so spend the speed on testing questions.' },
          { heading: '7. The OWNED intelligence asset', text: 'Log exact words, emotion, speaker type and question. It becomes your copy.' },
          { heading: '8. The INVISIBLE category frame', text: 'Ask one step away from the product to find the belief that decides the purchase.' },
          { heading: '9. The GOSSIP architecture', text: 'Build for sharing, with a tension and no clean answer.' },
          { heading: '10. TRUST arbitrage', text: 'Price formats by your own cost per usable moment.' },
        ],
      },
    },

    { type: 'h2', id: 'kirana-principle', text: '1. Build familiar trust with the KIRANA principle', toc: '1. KIRANA principle' },

    "Ask about the viewer's daily life, in their words, again and again, until the brand feels as familiar as the shop on the corner. That's the [KIRANA principle](/blog/vox-pop-glossary#kirana-principle).",

    "Think of the kirana (neighbourhood grocery) store near your home. The owner doesn't run ads. They know your name, which atta your family buys and that someone will come in for curd on Sunday morning. Nobody calls that marketing, yet it's the reason you keep going back.",

    'Most D2C marketing aims the other way. It talks wide, about "premium quality" or "a healthy lifestyle", and sounds like each rival in the category. But a street interview can do what the shop owner does, at a scale no shop could: show the viewer someone who talks like their cousin, about a moment from their own day.',

    'The difference starts with the question.',

    {
      type: 'comparison',
      title: 'A wide question or a narrow one',
      left: { label: 'Wide', items: ['"What do you think about skincare?"', 'Gets a polite opinion', 'Sounds like a survey'] },
      right: {
        label: 'Narrow',
        items: ['"What does your skincare routine actually look like at 11 pm?"', "Gets a scene from someone's night", 'Viewers see their own evening'],
      },
      verdict: 'Ask about a habit and nobody has to judge a product. People relax, and the details come out.',
    },

    'The narrow version invites detail: the face wash half rinsed off, the phone in one hand, the step everyone admits to skipping. Details like those make a viewer stop and think "that\'s me".',

    {
      type: 'framework',
      id: 'kirana-framework',
      name: 'KIRANA',
      tagline: 'Six letters for familiar trust.',
      parts: [
        { key: 'K', name: 'Know the person', text: 'Start from one buyer and their evening, before any audience.' },
        { key: 'I', name: 'Inhabit their world', text: 'Ask about their day, and let the product wait.' },
        { key: 'R', name: 'Reflect their words', text: 'Use their phrases in captions, Hinglish included.' },
        { key: 'A', name: 'Anchor to the familiar', text: 'Aim for "that\'s me".' },
        { key: 'N', name: 'Narrow the target', text: 'Narrow each question until it feels personal, like a habit at 11 pm.' },
        { key: 'A', name: 'Accumulate', text: 'Stack small moments of recognition across your posts.' },
      ],
    },

    "The last A is the one brands skip. One video is a moment of recognition. A run of them, all in your buyers' own words, is how a brand starts to feel known, and several shoots show you patterns that one shoot can't.",

    'This works less well for products people buy to feel different from everyone around them. Aspiration sells on distance, so lead with taste and comparison questions there.',

    { type: 'h2', id: 'forward-test', text: '2. Run the FORWARD test before you post', toc: '2. FORWARD test' },

    "Before you post, ask whether someone would send this clip to one particular person. If nobody comes to mind, the clip isn't ready yet, however good it looks. That check is the FORWARD test.",

    'A paid ad reaches whoever you target, while a forward reaches whoever your viewer trusts, with a personal note attached. In India that note often travels on WhatsApp, which has more than 500 million users in the country[^techcrunch-whatsapp-2024].',

    "Platforms reward the same behaviour. Instagram's head, Adam Mosseri, has said the three signals that matter most for ranking are watch time, likes and sends[^mosseri-signals-2025]. A street answer people want to send to a friend fits that well.",

    {
      type: 'callout',
      tone: 'tip',
      title: 'A simpler test',
      text: 'Would your mother forward this to the family WhatsApp group? Our guess is that parents forward what makes them look informed, amused or caring. An ad rarely does any of those.',
    },

    'In the edit, look for the moment that makes you think of one friend. That\'s the forward moment. Then ask what sharing it says about the sharer. "I found something funny" is close, and "I know something you don\'t" passes. And cut whatever delays that moment, such as a long setup, a brand intro or an explanation.',

    {
      type: 'widget',
      widget: 'beforeAfter',
      id: 'forward-caption',
      props: {
        title: 'One caption, rewritten as a message',
        before: { label: 'To a crowd', text: '"Check out our new video on skincare habits."', points: ['The brand is talking', 'Nobody comes to mind'] },
        after: {
          label: 'To one person',
          text: '"Asked people about their 11 pm skincare routine. Sending this to whoever takes forty minutes in the bathroom."',
          points: ['A person is talking', 'You already know who gets it'],
        },
        note: 'The clip is the same, and only the caption changed.',
      },
    },

    {
      type: 'widget',
      widget: 'checklist',
      id: 'forward-test-checklist',
      props: {
        title: 'The FORWARD test, on your draft caption',
        intro: 'Keep your draft clip and caption open, and tick each check it passes. Your ticks stay on this device.',
        items: [
          { id: 'find', text: 'One moment in the clip makes you think of a specific person.' },
          {
            id: 'observe',
            text: 'That moment brings recognition, surprise or a comparison.',
            detail: 'Recognition is "that\'s me". Surprise is "I didn\'t know that". Comparison is "which one are you?"',
          },
          { id: 'remove', text: 'Nothing slows the path to that moment, such as a long setup or a brand intro.' },
          { id: 'write', text: 'The caption reads like a message to one person.' },
          { id: 'ask', text: 'You know what forwarding it says about the person who sends it.' },
          { id: 'refine', text: 'You kept editing until the answer was "it makes me look in the know".' },
          { id: 'distribute', text: 'Only now does it go into the posting plan.' },
        ],
        done: 'It passes. Post it, then watch the sends as closely as the views.',
      },
    },

    "The test struggles with products people buy privately, because few people forward a clip about something they'd rather not be seen buying. Let those clips work in the feed, and lean on the next two methods.",

    { type: 'h2', id: 'peak-valley-map', text: '3. Edit with a PEAK-VALLEY map', toc: '3. PEAK-VALLEY map' },

    "Before you edit, mark the high points and the pauses in your footage, then keep at least two pauses in the final cut. That's the PEAK-VALLEY map. Peaks are the laughs, strong opinions and surprises, and valleys are the pauses, confusion and half-finished sentences.",

    "Most brand edits keep only the peaks. The pauses go first, then the stumbles and the glances away. What's left is tight and watchable, and it looks like any testimonial on the internet.",

    'We think the valleys are where belief comes from. A smile can be coached, but a three-second pause after a hard question is much harder to fake, and it shows the viewer the question landed. "Actually, I\'ve never thought about it that way" means more after a silence than right after the question.',

    'This sits beside a rule we already edit by, which is to cut unnecessary pauses. The word that matters is "unnecessary". Dead air while someone hunts for their keys goes, but a pause in which someone changes their mind stays.',

    {
      type: 'framework',
      id: 'peak-valley-framework',
      name: 'PEAK-VALLEY',
      tagline: 'Five steps for an edit that keeps the thinking.',
      acronym: false,
      parts: [
        { key: '1', name: 'Mark the arc', text: 'Note each peak and valley before the first cut.' },
        { key: '2', name: 'Watch each valley twice', text: 'A puzzled face or a restarted sentence often shows the question landed, so watch it twice before cutting.' },
        { key: '3', name: 'Build around one valley', text: 'Pick the pause that reveals the most, and anchor the cut on it.' },
        { key: '4', name: 'Keep two', text: 'At least two valleys survive the final cut, and one can sit just before your strongest peak.' },
        { key: '5', name: 'Open on the turn', text: 'The shift from valley to peak is often footage other editors throw away.' },
      ],
    },

    "That turn from valley to peak often makes the strongest opening. YouTube's Shorts analytics measure how often viewers stayed to watch past the first seconds[^youtube-stayed-to-watch], so the first beat has to earn the next ones. Our guide to [street interview hooks](/blog/street-interview-hooks) has more openings built that way.",

    "Try the map on the short transcript below, which we made up for this guide. Decide how you'd mark each line, then tap to compare.",

    {
      type: 'script',
      id: 'peak-valley-transcript',
      title: 'A made-up transcript, "Would you buy a second-hand phone?"',
      context: 'Made up for this guide, with one host and one participant on a busy footpath.',
      lines: [
        { speaker: 'Host', text: 'Would you ever buy a second-hand phone?' },
        { speaker: 'Participant', text: 'Second-hand? No. Never.' },
        { direction: 'A pause. They glance down at the phone in their hand.' },
        { speaker: 'Participant', text: "Actually, wait, this one's second-hand. It was my cousin's." },
        { speaker: 'Host', text: 'So why "never"?' },
        { speaker: 'Participant', text: "I don't know. I think I just don't like saying it out loud." },
        { speaker: 'Participant', text: "It's been fine for a year." },
      ],
    },

    {
      type: 'widget',
      widget: 'reveal',
      id: 'peak-valley-marker',
      props: {
        title: 'Mark the peaks and valleys',
        firstLabel: 'The line',
        secondLabel: 'Our mark and the edit',
        items: [
          {
            question: 'Line 2: "Second-hand? No. Never."',
            first: 'A quick, confident answer.',
            second: '**Peak**, but a thin one. Keep it as the setup.',
          },
          {
            question: 'Line 3: the pause and the glance',
            first: 'Nothing is said.',
            second: '**Valley**, and the anchor. The answer changes before a word is spoken, so keep all of it.',
          },
          {
            question: 'Line 4: "Actually, wait, this one\'s second-hand."',
            first: 'The admission.',
            second: "**Peak.** Straight after the pause, it's the turn. Open on lines 3 and 4.",
          },
          {
            question: 'Line 6: "I just don\'t like saying it out loud."',
            first: 'A half-explanation, a little awkward.',
            second: '**Valley.** Keep it. It names the belief underneath, which is embarrassment, with no doubt about the phone itself.',
          },
          {
            question: 'Line 7: "It\'s been fine for a year."',
            first: 'A calm close.',
            second: '**Peak**, a quiet one, and a clean ending. Drop line 5 if the cut runs long.',
          },
        ],
      },
    },

    'So the cut opens on the pause, lands the admission, keeps the awkward reason and ends on the calm line. That gives you two valleys and two peaks, and nobody was told what to say.',

    'In rapid-fire formats, where pace is the point, the map works less well. Save one valley for the very end instead.',

    {
      type: 'h2',
      id: 'first-question-advantage',
      text: "4. Ask your category's question before anyone else",
      toc: '4. FIRST QUESTION advantage',
    },

    "Pick one question nobody in your category has asked on camera, and keep asking it for a quarter. We think the first brand to ask a category's question in public gets linked to that conversation. That's the FIRST QUESTION advantage.",

    "Nobody owns a question in law, and anyone can ask yours after you. But the first brand to ask sets the frame, and whoever comes next looks like they're replying. A domain name works the same way, since the first to register it keeps it and everyone after needs a variation.",

    'A strong first question usually has four traits:',

    {
      type: 'list',
      items: [
        "It's about the buyer's life, and your product isn't in it.",
        'People already think it, but nobody has said it on camera.',
        'It touches identity: money, family, status or a habit people defend.',
        'It still gets new answers when you ask it again next month.',
      ],
    },

    'These examples from four categories are starting points to adapt:',

    {
      type: 'list',
      items: [
        '**A kitchen-appliance brand:** "What\'s the appliance you bought and never used?"',
        '**An innerwear brand:** "What\'s the most uncomfortable thing you wear every day?"',
        '**A snack brand:** "What do you eat when nobody\'s watching?"',
        '**A second-hand electronics store:** "What would you never buy second-hand, and why?"',
      ],
    },

    'Each one invites a small confession: the air fryer under a dust cover, the 4 pm namkeen nobody admits to. Answers like that are hard to fake and easy to recognise, so the question keeps working all quarter.',

    {
      type: 'framework',
      id: 'first-question-framework',
      name: 'FIRST QUESTION',
      tagline: 'Five steps to own one question.',
      acronym: false,
      parts: [
        { key: '1', name: 'Find the gap', text: 'Look for a question people already think about, and the belief behind it, that nobody has asked on camera.' },
        { key: '2', name: 'Ask it first', text: 'Shoot it before your rivals do, then post it on each platform you use.' },
        { key: '3', name: 'Choose identity', text: 'Pick questions about who people are, and run one a quarter.' },
        { key: '4', name: 'Track what spreads', text: 'The answers people share become your story.' },
        { key: '5', name: 'Keep posting it', text: 'Post it until people link the question to you, and rivals end up replying.' },
      ],
    },

    "Ask the same question of three different groups, so one question gives you three angles. One way to plan it is office crowds at lunch, students after college and families at a weekend market. Decide who you're asking before you decide where.",

    'Then post each version where it fits. The sharpest answer becomes a Reel or a Short, a longer cut goes to YouTube, and the most surprising clip goes out as something people will forward. Our [vox pop strategy for Indian brands](/blog/vox-pop-strategy-for-indian-brands) shows how one question sits inside a full content plan.',

    'It breaks down when the question is so broad that any brand could ask it. "What does success mean to you?" belongs to nobody, so tie your question to the moment your product lives in.',

    { type: 'h2', id: 'skeptic-flip', text: '5. Lead with doubt, using the SKEPTIC flip', toc: '5. SKEPTIC flip' },

    "Lead with the doubt your viewer already has. A sceptic says it on camera, you keep the pause after it, and then they react to something they can check for themselves. That's the SKEPTIC flip.",

    {
      type: 'callout',
      tone: 'note',
      title: 'Trust in India',
      text: "Indians aren't low-trust people. India ranked third in the world on Edelman's 2025 trust index[^edelman-2025]. What Indian shoppers distrust is the feed. In PwC's 2024 survey of Indian shoppers, 77% said they discover new brands on social media and 81% check reviews there, yet social media was their least-trusted channel[^pwc-2024].",
    },

    'So the doubt is already in the room. Many viewers scrolling past your ad are thinking some version of "ye sab marketing hai" (it\'s all marketing). Most brands cut that line when someone says it on camera.',

    'The SKEPTIC flip opens with it.',

    'We think hearing your own doubt said out loud by somebody else lowers your guard a little. Nobody expects an ad to show the objection first.',

    {
      type: 'script',
      id: 'skeptic-flip-script',
      title: 'A made-up SKEPTIC flip, the blind pick',
      context: 'Made up to show the shape. Nobody makes a product claim, and the participant checks the product for themselves.',
      lines: [
        { speaker: 'Host', text: 'When an ad says "India\'s favourite" anything, what goes through your head?' },
        { speaker: 'Participant', text: 'Ye sab marketing hai. Everyone says that.' },
        { direction: 'Hold the pause. The host does not argue.' },
        { speaker: 'Host', text: 'Fair. Want to try these two blind and pick one to take home?' },
        { direction: 'Two unlabelled samples. The participant tries both.' },
        { speaker: 'Participant', text: "This one. Okay, that's not what I expected." },
        { speaker: 'Host', text: 'Still all marketing?' },
        { speaker: 'Participant', text: 'Some of it. This bit, no.' },
      ],
    },

    "In the script, the participant doesn't say the product works, heals or protects anything. That matters, because India's advertising code expects objective claims to be substantiated[^asci-code], and a stranger's reaction isn't that kind of proof. Keep street questions about habits, tastes and feelings, and let viewers draw their own conclusions.",

    {
      type: 'framework',
      id: 'skeptic-flip-framework',
      name: 'SKEPTIC FLIP',
      tagline: 'Five steps for leading with doubt.',
      acronym: false,
      parts: [
        { key: '1', name: 'Say the doubt first', text: 'Let a sceptic say it before the viewer thinks it, and keep their voice in the cut.' },
        { key: '2', name: 'Hold the pause', text: 'Leave the silence in.' },
        { key: '3', name: 'Put proof in reach', text: 'Give them something to check for themselves, like a label, a price or a blind test.' },
        { key: '4', name: 'Bring the product in late', text: 'It comes in after the doubt. Film the reaction that follows.' },
        { key: '5', name: 'Close in their words', text: 'End on whatever they ended up saying, and use their phrasing in the caption.' },
      ],
    },

    'Our library has two CircleStore street videos that take both sides of one doubt, about buying second-hand. Watch them as a pair.',

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Bad Second Hand',
      caption: 'CircleStore, "Bad Second Hand", takes the doubting side of buying second-hand.',
    },

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Second Hand Intelligent',
      caption: 'CircleStore, "Second Hand Intelligent", takes the other side and asks whether buying second-hand is the intelligent choice.',
    },

    'Running both sides matters. A 2018 study of Flemish TV news, drawing on about 2,000 vox pop interviews, found that most vox pop items showed only one point of view[^one-sided-vox-pops]. Show the doubt and the defence, and let the viewer pick a side.',

    "Don't use the flip when the doubt is about safety. A street reaction can't settle whether something is safe to use, so answer that with substantiated facts elsewhere.",

    { type: 'h2', id: 'velocity-gap', text: '6. Use the VELOCITY gap to test more questions', toc: '6. VELOCITY gap' },

    'A street shoot needs no studio booking or script approval, so it can move faster than a scripted production. The VELOCITY gap is that difference in speed, and the best use of it is testing more questions.',

    'A scripted campaign usually runs through a brief, an agency concept, a script, approvals, a shoot, an edit and more approvals. A street cycle has four steps: a question, the street, the edit and the post. So you can answer a moment while people are still talking about it.',

    'Picture the first heavy monsoon week in Mumbai. Trains run late, office shoes are soaked and the group chats are full of it. A footwear brand could be on the footpath that week asking "What did the rain ruin for you?" A scripted ad would arrive after the rain had stopped.',

    'How fast one cycle runs depends on the brief, the spot and the weather. Our own paid batches usually take 14 to 21 days, and we confirm the exact delivery dates in the pilot agreement. The point is relative. Whatever your scripted cycle takes, a street cycle has fewer places to wait.',

    {
      type: 'steps',
      id: 'fast-street-cycle',
      title: 'One fast street cycle',
      intro: 'A possible shape for one cycle, run in-house or with a studio. The order matters more than the days.',
      steps: [
        { name: 'Pick the question', text: "Read this week's comments and messages for the question buyers keep circling." },
        { name: 'Write the follow-up', text: 'Decide the second question before you leave. Its answer is usually the one you post.' },
        { name: 'Shoot at two spots', text: 'Two places with different crowds give you two kinds of answer.' },
        { name: 'Cut two lengths', text: 'A tight cut for Reels and Shorts, and a longer one for the whole conversation.' },
        {
          name: 'Test the opening',
          text: "Instagram's Trial Reels show a cut to non-followers first[^instagram-trial-reels], a cheap way to compare two openings.",
        },
        { name: 'Log it and repeat', text: "Add the answers to your log (method 7) and let them pick next week's question." },
      ],
    },

    {
      type: 'framework',
      id: 'velocity-gap-framework',
      name: 'VELOCITY GAP',
      tagline: 'Five ways to spend the speed well.',
      acronym: false,
      parts: [
        { key: '1', name: 'Test more ideas', text: "Try three questions where you'd test one concept, and get several pieces from each cycle." },
        { key: '2', name: 'Catch the moment', text: "Answer a topic while it's live, and join your category's conversation early." },
        { key: '3', name: 'Read the signals', text: "This week's comments and messages are next week's brief." },
        { key: '4', name: 'Write down what you learn', text: 'Note what each cycle taught you.' },
        { key: '5', name: 'Post regularly', text: 'Each post is another chance to learn what works for your buyers.' },
      ],
    },

    "Speed doesn't help with launches whose claims need legal or regulatory sign-off, because it can't skip an approval that exists for a reason.",

    { type: 'h2', id: 'owned-intelligence', text: '7. Log what people say as OWNED intelligence', toc: '7. OWNED intelligence' },

    "Keep a running log of what people say on your shoots, with the exact words, emotion, speaker type and the question behind each answer. Over months, that OWNED intelligence asset becomes research a rival can't easily copy.",

    "Most brands have a marketing budget. But very few keep a record of how their buyers talk. A street shoot gives you that record, yet it's common to keep the clips and throw the language away.",

    "What you learn from hundreds of answers is hard for a competitor to copy, because they didn't ask your questions, in your places, framed your way. We work in the same loop: hypothesis, interaction, production, edit, learn, improve. The log is the learn step, written down.",

    'It needs no special software, and a shared spreadsheet works. After each shoot, someone watches the raw footage and logs each useful answer in four columns. They hold the exact words, the emotion, an archetype (a short label for the kind of person, never a name) and the question that brought it out.',

    {
      type: 'table',
      caption: 'An intelligence log, with made-up example rows',
      head: ['Exact words', 'Emotion', 'Archetype', 'Question'],
      rows: [
        [
          '"My mother would say it\'s a waste."',
          'Guilty, half joking',
          'First-job earner, lives with family',
          'Last thing you bought just for yourself?',
        ],
        ['"I check the price on three apps first."', 'Proud', 'Student on a budget', 'How do you know a deal is real?'],
        ['"I just don\'t like saying it out loud."', 'Embarrassed', 'Young professional', 'Would you buy a second-hand phone?'],
      ],
    },

    {
      type: 'widget',
      widget: 'questionBuilder',
      id: 'intelligence-log-builder',
      props: {
        title: 'Log one answer as a CSV row',
        intro: 'Type one answer from your footage, then copy the CSV row into your sheet.',
        fields: [
          { id: 'words', label: 'Exact words', placeholder: 'e.g. My mother would say it is a waste', example: 'My mother would say it is a waste' },
          { id: 'emotion', label: 'Emotion', placeholder: 'e.g. guilty, half joking', example: 'guilty, half joking' },
          {
            id: 'archetype',
            label: 'Archetype',
            placeholder: 'e.g. first-job earner, lives with family',
            example: 'first-job earner, lives with family',
          },
          {
            id: 'question',
            label: 'Question that caused it',
            placeholder: 'e.g. Last thing you bought just for yourself?',
            example: 'Last thing you bought just for yourself?',
          },
        ],
        templates: [
          { text: '"{words}","{emotion}","{archetype}","{question}"', group: 'CSV row' },
          { text: '"{words}" Who else has heard this at home?', group: 'Caption draft' },
          {
            text: 'Next shoot, ask: when did you last hear "{words}", and what did you do next?',
            group: 'Follow-up to test',
            mechanism: 'Personal experiences',
          },
          { text: 'We asked: {question} One answer: "{words}"', group: 'Opening line', mechanism: 'Unexpected questions' },
        ],
        note: "Paste the header row once at the top: Exact words,Emotion,Archetype,Question. Don't log names or phone numbers.",
      },
    },

    'Then read the log once a month. Sort it by question to see which ones keep producing stories, and by emotion to find the feeling that repeats. Search for a word like "waste" or "mother" and count how often it comes up. The lines that keep returning are your next captions.',

    'Our [vox pop market research guide](/blog/vox-pop-market-research) turns the same log into a full research method.',

    "Two rules keep the log safe. First, store words only, with no names, numbers or faces in the sheet. Second, don't paste raw footage of identifiable people into third-party tools without their consent. A video of an identifiable person is personal data, and India's data protection rules are coming into force in phases through 2027[^dpdp-rules-2025].",

    {
      type: 'framework',
      id: 'owned-intelligence-framework',
      name: 'OWNED INTELLIGENCE',
      tagline: 'Five things the log gives you.',
      acronym: false,
      parts: [
        { key: '1', name: 'Exact words', text: 'Lines no copywriter would write, kept word for word.' },
        { key: '2', name: 'Words matched to feelings', text: 'Who felt what, so each story lines up with a kind of person.' },
        { key: '3', name: 'Questions that work', text: 'Over time, the log shows which questions bring out which answers.' },
        { key: '4', name: 'Ready-made copy', text: 'Hooks and captions come straight from the sheet.' },
        { key: '5', name: 'Something that stays', text: 'The log stays with the brand, whoever runs the account, and it takes time to build.' },
      ],
    },

    { type: 'h2', id: 'invisible-category-frame', text: '8. Find the INVISIBLE category frame behind a purchase', toc: '8. INVISIBLE category frame' },

    "Every category has an unspoken belief that decides how people buy, and you won't find it by asking about your product. Ask one step away from it, and listen for the reason behind the reason. That belief is the INVISIBLE category frame.",

    'Buyers rarely think about a category the way its brands do. Brands talk about glow, comfort or performance, while buyers carry a private model built from habit, disappointment and family. It seldom shows up in a survey or a dashboard, because nobody asks the question that would bring it out.',

    {
      type: 'comparison',
      title: 'Ask about the product, or one step away',
      left: { label: 'Direct', items: ['"Why don\'t you buy skincare?"', 'Invites a defence', 'Gets "too expensive" or "no time"'] },
      right: {
        label: 'One step removed',
        items: [
          '"What\'s the last thing you bought just for yourself that cost more than five hundred rupees?"',
          'Invites a memory',
          'Shows how people feel about spending on themselves',
        ],
      },
      verdict: 'The second question answers the first.',
    },

    'Say the answers to that second question come back as "I can\'t remember", "my mother would say it\'s a waste" and "I feel I should spend it on the house". None of them mentions skincare. But all of them describe the same frame, which is guilt about spending on yourself.',

    'A brand still talking about glow is answering a question nobody asked.',

    "Name that belief on camera, in the participants' words, before you challenge it, and only then bring the product in as the thing that eases the guilt.",

    {
      type: 'framework',
      id: 'invisible-framework',
      name: 'INVISIBLE',
      tagline: 'Five steps to find the belief behind a purchase.',
      acronym: false,
      parts: [
        { key: '1', name: 'Find the belief', text: "Look for the unspoken belief about the whole category, which you'll rarely hear if you ask about the product." },
        { key: '2', name: 'Name it in their words', text: 'Show it on camera before you push back.' },
        { key: '3', name: 'Bring the product in late', text: 'It enters once the belief is out.' },
        { key: '4', name: "Show what's possible", text: "Point to the gap between what they believe and what's possible." },
        { key: '5', name: 'Build on it', text: "Base later posts on the belief, while rivals keep talking about the product." },
      ],
    },

    'Some titles in our library point the same way. CircleStore\'s "Acceptable Vs Taboo" and "Branded Vs Unbranded" are, by their titles, about norms and labels more than any one product. That\'s where hidden beliefs tend to show.',

    'Some purchases are about features, like replacing a broken appliance. So ask comparison questions there instead.',

    { type: 'h2', id: 'gossip-architecture', text: '9. Build clips people pass on with the GOSSIP architecture', toc: '9. GOSSIP architecture' },

    'Build clips that people pass to each other, instead of messages the brand pushes out. Broadcast reach follows spend, while gossip reach follows relevance. The GOSSIP architecture tests one thing, which is whether the clip gives someone something to say.',

    {
      type: 'comparison',
      title: 'Broadcast or gossip',
      left: {
        label: 'Broadcast',
        items: ['The brand pushes a message out', 'Reach rises with spend', '"Our new bedsheets are the softest in India. Shop now."'],
      },
      right: {
        label: 'Gossip',
        items: ['One person passes it to another', 'Reach rises with relevance', '"Settle this for us: do you make your bed every morning?"'],
      },
      verdict: 'Few people forward the first. The second is a conversation waiting to start.',
    },

    'People share for their own reasons, such as looking informed, starting an argument or telling someone something first. All a clip needs for that is a tension that two reasonable people could disagree about.',

    'Five caption and opening templates, with blanks for you to fill:',

    {
      type: 'list',
      ordered: true,
      items: [
        '"We asked people at \\[place\\] whether they\'ve ever \\[small, shared habit\\]. Watch who hesitates."',
        '"Settle this: is \\[option A\\] or \\[option B\\] the normal way to \\[everyday task\\]?"',
        '"Nobody at \\[place\\] could agree on \\[question\\]. Where do you stand?"',
        '"Send this to the one friend who \\[does the habit\\]."',
        '"We asked \\[kind of person\\] what they\'d never buy \\[new, second-hand or online\\]. Here\'s what they said."',
      ],
    },

    "Keep the brand as the one who asked, and let viewers reach the conclusion. We think implication travels further than a statement, and it keeps you clear of claims you can't support.",

    'If a caption uses a count, take it from your own footage, as in "Of the people we asked on \\[day\\], \\[number\\] said yes." Don\'t round up for drama, and never invent the number.',

    {
      type: 'framework',
      id: 'gossip-framework',
      name: 'GOSSIP ARCHITECTURE',
      tagline: 'Five checks for a clip people pass on.',
      acronym: false,
      parts: [
        { key: '1', name: 'Start from a tension', text: 'Pick something two reasonable people could disagree about, with no clean answer.' },
        { key: '2', name: 'Open on a person', text: 'Show someone the viewer instantly thinks of, like a cousin or a flatmate.' },
        { key: '3', name: 'Put the shareable moment first', text: 'Cut the setup.' },
        { key: '4', name: 'Let the brand only ask', text: 'Imply, and let viewers reach the conclusion. Skip "tag a friend", because the moment is the ask.' },
        { key: '5', name: 'Count sends', text: 'Track shares and tags as closely as views.' },
      ],
    },

    'Avoid topics where disagreement hurts someone. Mild friction about bedsheets is gossip, but friction about religion, caste or bodies is a pile-on. Don\'t mock anyone, and drop any answer that would embarrass the person who gave it.',

    { type: 'h2', id: 'trust-arbitrage', text: '10. Price each usable moment with TRUST arbitrage', toc: '10. TRUST arbitrage' },

    'Compare formats by what each costs per moment you can use. Work out your cost per usable moment from your own shoot, then set it beside what your current creative costs per finished piece. That comparison is TRUST arbitrage.',

    "The name points to a possible gap, because trust bought through polish may cost more than trust found on a footpath. If that gap exists for your brand, it's worth acting on.",

    "We can't tell you whether it exists for you. But we can show you how to measure it.",

    'Kreators.Army never promises returns, conversions or a lower cost per customer, because those depend on your platform, audience, offer and spend. What you can measure from the first shoot is the input, meaning how much each usable street moment costs you.',

    {
      type: 'definition',
      id: 'usable-moment',
      term: 'Usable moment',
      text: 'A clip from a street shoot that you would publish: a complete answer, a clear reaction or a valley-to-peak turn, with clean audio and a signed release.',
    },

    "Count strictly. A great answer with an auto horn blaring through it doesn't count. Neither does a funny line from someone who walked off before signing a release. If you'd have to explain the clip before posting it, leave it out.",

    {
      type: 'widget',
      widget: 'calculator',
      id: 'cost-per-usable-moment',
      props: {
        title: 'Cost per usable moment',
        intro: 'Put in your own figures from one shoot. Nothing here is a benchmark.',
        inputs: [
          { key: 'shootCost', label: 'What the shoot and edit cost you, in rupees', default: 30000, min: 1000, max: 1000000, step: 1000, unit: '₹' },
          { key: 'filmed', label: 'Answers you filmed', default: 40, min: 1, max: 500, step: 1, unit: 'answers' },
          { key: 'usable', label: 'Usable moments among them', default: 10, min: 1, max: 500, step: 1, unit: 'moments' },
          { key: 'posts', label: 'Finished posts made from those moments', default: 6, min: 1, max: 200, step: 1, unit: 'posts' },
          {
            key: 'currentCost',
            label: 'Cost of one finished piece in your current format, in rupees',
            default: 15000,
            min: 0,
            max: 1000000,
            step: 500,
            unit: '₹',
          },
        ],
        outputs: [
          { key: 'perMoment', label: 'Cost per usable moment', formula: 'round(shootCost / usable, 0)', format: 'inr' },
          { key: 'perPost', label: 'Cost per finished post', formula: 'round(shootCost / posts, 0)', format: 'inr' },
          {
            key: 'keepRate',
            label: 'Share of filmed answers you could use',
            formula: 'round(min(usable, filmed) / filmed * 100, 0)',
            format: 'number',
            unit: '%',
          },
          {
            key: 'ratio',
            label: 'Current cost per piece, divided by street cost per post',
            formula: 'round(currentCost / perPost, 1)',
            format: 'number',
            decimals: 1,
            unit: '×',
          },
        ],
        disclaimer: "Your own numbers, for comparison only. The starting figures are placeholders, and they aren't benchmarks or our prices. A usable moment is an input, and it tells you nothing about results.",
      },
    },

    'Read the last figure with care. Above 1 means a street post costs you less than a piece of your current creative, and below 1 means it costs more. Neither tells you which one will sell, so run both against the same goal and let your own analytics decide. For what a done-for-you shoot costs, see [how much a vox pop video costs in India](/blog/vox-pop-video-cost-india).',

    {
      type: 'framework',
      id: 'trust-arbitrage-framework',
      name: 'TRUST ARBITRAGE',
      tagline: 'Five steps to compare costs fairly.',
      acronym: false,
      parts: [
        { key: '1', name: "Note today's cost", text: 'Write down what one finished piece of your current creative costs.' },
        { key: '2', name: 'Run one street shoot', text: 'Count only the moments you would publish.' },
        { key: '3', name: 'Do the sum', text: "No gap exists until you've worked it out." },
        { key: '4', name: 'Judge a run of shoots', text: 'Set-up carries over and the question bank grows, so look at several shoots before you decide.' },
        { key: '5', name: 'Look past views', text: "Back what holds up in your own numbers, and don't compare on views alone." },
      ],
    },

    {
      type: 'cta',
      text: 'See the format on your own brand before you compare it with anything.',
    },

    { type: 'h2', id: 'how-the-playbooks-fit', text: 'How do the ten methods fit together?', toc: 'How they fit together' },

    'They fit together as a loop. Methods 1, 4, 5 and 8 shape the question, and 2, 3 and 9 shape the edit and how it spreads. Methods 6, 7 and 10 make the whole thing repeatable and measurable.',

    'Use the table to pick the two or three that fit where your brand is now.',

    {
      type: 'table',
      caption: 'When each method applies, and what to measure',
      head: ['Method', 'When it applies', 'What to measure'],
      rows: [
        ['1. KIRANA principle', 'Writing questions, each shoot', 'Comments that quote a line back'],
        ['2. FORWARD test', 'Before each post', 'Sends and shares, as well as views'],
        ['3. PEAK-VALLEY map', 'Each edit', 'How many viewers stay past the opening'],
        ['4. FIRST QUESTION advantage', 'Once a quarter', 'Whether people link the question to you'],
        ['5. SKEPTIC flip', 'Categories with doubt or past disappointment', 'Where viewers drop off after the doubt'],
        ['6. VELOCITY gap', 'Weekly, or around launches', 'Questions tested in a month'],
        ['7. OWNED intelligence', 'After each shoot', 'Rows logged, and lines reused in copy'],
        ['8. INVISIBLE category frame', 'Repositioning, or a stalled category', 'New beliefs found per shoot'],
        ['9. GOSSIP architecture', 'Captions and openings', 'Sends, saves and tags'],
        ['10. TRUST arbitrage', 'Budget reviews', 'Cost per usable moment over time'],
      ],
      rowHeaders: true,
    },

    "Starting from zero, we'd add them in this order:",

    {
      type: 'list',
      ordered: true,
      items: [
        'Start the log (7) on your first shoot, because everything else feeds it.',
        'Edit with the PEAK-VALLEY map (3), and run the FORWARD test (2) on each post.',
        'Once the log holds a few shoots, find the invisible frame (8) and your first question (4).',
        'Add the SKEPTIC flip (5) and gossip openings (9) when you know the objections well.',
        'Work out your cost per usable moment (10) after three shoots.',
      ],
    },

    { type: 'h2', id: 'mistakes-to-avoid', text: 'Which mistakes undo this work?', toc: 'Mistakes to avoid' },

    'Six mistakes undo most of this work, because each one breaks the trust these methods depend on.',

    {
      type: 'list',
      items: [
        '**Staged answers.** If anyone on camera was paid, cast or works for you, India\'s endorsement guidelines expect clear labels such as "advertisement" or "paid promotion"[^dca-endorsement-2023]. A staged clip presented as spontaneous misleads.',
        '**Over-cleaned edits.** Peaks alone read as performance. Cut the dead air and keep the thinking.',
        '**The brand too early.** A logo or pitch in the first seconds says "ad" before anyone has said anything worth hearing.',
        "**Skipping consent.** Get a signed release from everyone you feature, say where the video will appear, and never film anyone under 18 without a parent's written consent.",
        "**Testimonials as proof.** A happy stranger can't prove a product works. Keep health and efficacy claims out of street answers entirely.",
        '**Judging on views alone.** Views say a clip was seen. Your log, sends and cost per usable moment say whether the approach works.',
      ],
    },

    'Consent deserves more than a bullet. Data protection duties in India are arriving in phases, so have a lawyer check your release form before you rely on it. Our guide to [filming consent in India](/blog/street-interview-consent-india) goes further.',

    "There's also a limit we should state. We plan the question, the setup, who we approach and the follow-up, and we make the edit. We can't control exactly how a stranger will respond in the moment.",

    'Each method here is built around that limit.',

    { type: 'h2', id: 'where-to-start', text: 'Where should you start this week?', toc: 'Where to start' },

    "Write one question about your buyer's day, without your product in it. Ask it to three people you don't work with. If any of them answers with a story, you have a street interview question and the first row of your log.",

    'Before you write a brief, watch a few [street interviews in our video library](/video-library) and note which ones made you think of someone.',

    "If you'd rather hand over the footpath, Kreators.Army plans, shoots and edits street interviews for D2C brands. See the format on your own brand first with a trial. It's free unless we agree otherwise in writing before it starts, and most trials are 1 to 3 videos. [Request a trial video](/contact).",
  ],

  faqs: [
    {
      q: 'What are street interview ads?',
      a: 'Street interview ads are paid or boosted posts built from unscripted street interviews. A host asks people in public one question, and the best answers are cut into a short video for Reels, Shorts or other feeds. Street interview ads differ from scripted ads because nobody on camera reads lines, and from influencer posts because the speaker is a stranger rather than a known creator.',
    },
    {
      q: 'Do street interview ads work?',
      a: "Street interview ads can work, but no format always works. In a 2022 experiment, vox pops in TV news shifted viewers' personal opinions more than an expert quoting a poll did[^vox-pop-vs-expert-2022]. Results still depend on the platform, audience, offer and spend, so test street interview ads against your current creative. Kreators.Army [doesn't guarantee views, reach or sales](/faq/do-you-guarantee-views).",
    },
    {
      q: 'Are street interviews staged?',
      a: "Good street interviews aren't staged. The brand plans the question, the place and who to approach, but not what people say. Some videos online do use actors or scripted answers. If anyone on camera was paid, cast or works for the brand, India's endorsement guidelines expect that to be disclosed clearly. Kreators.Army doesn't script what strangers say.",
    },
    {
      q: 'Do street interviews suit D2C brands?',
      a: "Usually, yes. Street interviews suit D2C brands with physical products best, because people can hold, taste or try the product and react on camera. They also suit brands whose buyers have a strong habit or doubt worth discussing. They suit a category less well when the main question is safety or medical efficacy, which a stranger's reaction can't answer.",
    },
    {
      q: 'How often should a brand run street interviews?',
      a: 'A brand should run street interviews often enough to keep learning. In our view, that means a steady rhythm rather than one big shoot a year. One approach is to anchor each quarter on one question you own, then shoot around launches and moments in your category. Logging each shoot matters more than the exact frequency, because the log sharpens each new street interview.',
    },
    {
      q: 'How do you measure street interview content?',
      a: 'Measure street interview content at two levels. For inputs, count usable moments per shoot, cost per usable moment and rows added to your log. For attention, check how many viewers stay past the opening, which YouTube reports as "stayed to watch", plus sends, saves and comments that quote a line back. Judge sales with your own analytics, against your current creative.',
    },
    {
      q: 'Can street interviews be used in paid ads?',
      a: "Yes, if each participant's signed release covers advertising and you hold the usage rights. Usage rights for Kreators.Army videos pass to you on full payment, including ads, on the terms of your signed agreement. Trial videos are different. They're for review only and can't be posted or used in ads unless you buy a package.",
    },
    {
      q: 'What do street interview ads need legally?',
      a: "Street interview ads need a signed release from everyone featured, saying where the video will appear, including ads. Disclose any paid, cast or staff participants, and never feature anyone under 18 without a parent's written consent. India's data protection rules are coming into force in phases through 2027, so have a lawyer check your forms. This isn't legal advice.",
    },
  ],

  sources: [
    {
      id: 'nielsen-trust-2021',
      title: 'Beyond martech: Building trust with consumers and engaging where sentiment is high',
      url: 'https://www.nielsen.com/insights/2021/beyond-martech-building-trust-with-consumers-and-engaging-where-sentiment-is-high/',
      publisher: 'Nielsen',
      date: '2021',
      note: 'CLAIMS E09: 88% of global respondents trust recommendations from people they know.',
    },
    {
      id: 'iamai-2025',
      title: "India's internet user base tops 950 million as rural growth, AI drive adoption",
      url: 'https://www.businesstoday.in/technology/news/story/indias-internet-user-base-tops-950-million-as-rural-growth-ai-drive-adoption-513353-2026-01-29',
      publisher: 'Business Today, on the IAMAI and Kantar Internet in India 2025 report',
      date: '2026-01-29',
      note: 'CLAIMS E15: about 588 million short-video viewers in 2025; rural 302 million, urban 286 million.',
    },
    {
      id: 'vox-pop-vs-expert-2022',
      title: 'Power of the people or the expert? The influence of vox pop and expert statements on news-item evaluation, perceived public opinion, and personal opinion',
      url: 'https://www.degruyterbrill.com/document/doi/10.1515/commun-2019-0186/html',
      publisher: 'Communications 47(1), De Gruyter Brill',
      date: '2022',
      note: 'CLAIMS R11 / E04: vox pops rated less trustworthy than an expert with poll data, yet moved personal opinion more.',
    },
    {
      id: 'techcrunch-whatsapp-2024',
      title: 'India lifts WhatsApp payment curbs',
      url: 'https://techcrunch.com/2024/12/31/india-lifts-whatsapp-payment-curbs/',
      publisher: 'TechCrunch',
      date: '2024-12-31',
      note: 'CLAIMS S10 (corrected): more than 500 million WhatsApp users in India.',
    },
    {
      id: 'mosseri-signals-2025',
      title: 'Instagram shares algorithm insights for 2025',
      url: 'https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/',
      publisher: 'Social Media Today',
      date: '2025-01',
      note: 'CLAIMS P02 / E22: Adam Mosseri names watch time, likes and sends as the top three ranking signals.',
    },
    {
      id: 'youtube-stayed-to-watch',
      title: 'Understand your YouTube content performance',
      url: 'https://support.google.com/youtube/answer/12220281',
      publisher: 'YouTube Help',
      note: 'CLAIMS P01 / E24: "stayed to watch" measures viewers who watched past the first seconds of a Short.',
    },
    {
      id: 'edelman-2025',
      title: 'India slips to third place in Edelman Trust Barometer 2025 rankings',
      url: 'https://currentaffairs.adda247.com/india-slips-to-third-place-in-edelman-trust-barometer-2025-rankings/',
      publisher: 'Adda247 Current Affairs, on the Edelman Trust Barometer 2025',
      date: '2025',
      note: 'CLAIMS S19 (corrected): India ranked third on the 2025 Trust Index.',
    },
    {
      id: 'pwc-2024',
      title: 'Voice of the Consumer Survey 2024 (India), press release',
      url: 'https://web.archive.org/web/20260610052355/https://www.pwc.in/press-releases/2024/82-of-indian-consumers-consider-protection-of-personal-data-as-most-crucial-factor-in-building-trust-pwcs-voice-of-the-consumer-survey-2024.html',
      publisher: 'PwC India',
      date: '2024-07-11',
      note: 'CLAIMS S17 / E13: 77% discover brands on social media, 81% seek reviews there, and it is the least-trusted channel. Archived copy: the original press release page no longer loads.',
    },
    {
      id: 'asci-code',
      title: 'The ASCI Code',
      url: 'https://www.ascionline.in/the-asci-code-guidelines/',
      publisher: 'Advertising Standards Council of India',
      note: 'CLAIMS 5.8: objective claims must be capable of substantiation; testimonials do not substantiate efficacy.',
    },
    {
      id: 'one-sided-vox-pops',
      title: 'Opinion balance in vox pop television news',
      url: 'https://researchdiscovery.drexel.edu/esploro/outputs/journalArticle/Opinion-Balance-in-Vox-Pop-Television/991021864984304721',
      publisher: 'Journalism Studies, via Drexel University Research Discovery',
      date: '2018',
      note: 'CLAIMS E07 / E08: the same sample of about 2,000 Flemish TV vox pops; a large majority of items present only one point of view.',
    },
    {
      id: 'instagram-trial-reels',
      title: 'Instagram expands access to Trial Reels',
      url: 'https://socialmediatoday.com/news/instagram-expands-access-trial-reels/752895/',
      publisher: 'Social Media Today',
      date: '2025',
      note: 'CLAIMS E23: Trial Reels show a Reel to non-followers first.',
    },
    {
      id: 'dpdp-rules-2025',
      title: 'Govt notifies DPDP Rules; implementation planned in phases spread over 12-18 months',
      url: 'https://www.theweek.in/wire-updates/business/2025/11/14/del148-biz-dpdp-rules-ld-govt.html',
      publisher: 'PTI, via The Week',
      date: '2025-11-14',
      note: 'CLAIMS P07 / E27: DPDP Rules notified November 2025; consent and notice duties phase in over 18 months.',
    },
    {
      id: 'dca-endorsement-2023',
      title: 'Centre releases endorsement guidelines for Celebs and Social Media Influencers',
      url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1892527',
      publisher: 'Press Information Bureau, Government of India',
      date: '2023-01-20',
      note: 'CLAIMS E26: disclose material connections with labels such as "advertisement", "sponsored" or "paid promotion".',
    },
  ],

  related: ['vox-pop-strategy-for-indian-brands', 'vox-pop-market-research', 'vox-pop-vs-ugc', 'street-interview-hooks'],
};

export default post;
