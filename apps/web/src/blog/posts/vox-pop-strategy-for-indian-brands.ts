import type { Post } from '../types';
import meta from './vox-pop-strategy-for-indian-brands.meta';

// Vox pop strategy for Indian brands: the Plan cluster's hub. Claims follow .work/v2/blog/CLAIMS.md; city archetypes are hypotheses, never facts.
// Inbound anchors (keep these ids): #gravel, #phase-1-question-design, #phase-3-hook-reaction-payoff, #phase-5-read-the-curve (vox-pop-glossary).

const post: Post = {
  meta,
  answer: 'A vox pop strategy is a loop of five phases, where each street interview writes the brief for the next. You write a question viewers see themselves in and shoot it with a warm-up and follow-ups. You edit it as hook, reaction and payoff, post a cut per platform, then read where viewers leave. Bring the brand in last.',
  takeaways: [
    "Spend most of your planning on the question. Ask about the viewer's life, because a question about the brand only gets a polite answer.",
    'Aspiration, taboo and contrast questions get people talking about themselves. Pick the type that suits the person you want to reach.',
    'On the street, warm people up and film more of them than you need. Instead of nodding, repeat their last few words and wait.',
    'Edit in three beats, the hook, the reaction and the payoff. Answers that clash hold the middle, and the brand comes last.',
    'Check the retention curve before the view count, because the point where viewers leave tells you which phase to fix.',
    "Log each shoot in an intelligence library. Over the months it shows which questions make your customers stop, and a competitor can't easily copy that.",
  ],

  body: [
    "You've seen the brand vox pop that goes nowhere. A host stops five people on a busy footpath and asks what they think of the new packaging. All five say it looks nice.",

    'Everyone is polite, and nobody forwards it.',

    'That video was lost at the planning table, before anyone picked up a mic. Its question asked strangers to praise a product, so they did. And viewers, who found nothing of themselves in the answers, kept scrolling.',

    "This guide runs vox pop as a loop of five phases, and the last phase writes your next question. It's for Indian brands, with host scripts to copy, a question builder, a drop-off diagnoser and a plan for your first month.",

    {
      type: 'steps',
      id: 'vox-pop-loop',
      title: 'The vox pop loop at a glance',
      intro: 'Your first full turn of the loop takes about a month. Each step links to its phase below.',
      howTo: true,
      totalTime: 'P30D',
      supplies: ['A phone or camera', 'A clip-on mic', 'Signed release forms'],
      steps: [
        {
          name: 'Write the question',
          text: "Write one aspiration, taboo or contrast question about the viewer's life, plus a warm-up and a stakes question. See [Phase 1](#phase-1-question-design).",
        },
        {
          name: 'Shoot it fast',
          text: 'Warm people up, film more of them than you need, keep three shots and echo instead of nodding. See [Phase 2](#phase-2-field-production).',
        },
        {
          name: 'Edit in three beats',
          text: 'Open on the most charged moment, cut clashing answers together and bring the brand in last. See [Phase 3](#phase-3-hook-reaction-payoff).',
        },
        {
          name: 'Post a cut per platform',
          text: 'Open each platform with a different answer, and test hooks before you spend. See [Phase 4](#phase-4-distribution).',
        },
        {
          name: 'Read the curve, then write the next question',
          text: 'Find where viewers left, read what the comments say and log it all in your library. See [Phase 5](#phase-5-read-the-curve).',
        },
      ],
    },

    { type: 'h2', id: 'why-brand-vox-pops-fall-flat', text: 'Why do brand vox pops fall flat?', toc: 'Why vox pops fall flat' },

    'Brand vox pops usually fall flat because the question asks for praise. A polished question gets a polished answer, which gives viewers nothing to recognise.',

    'A [vox pop](/blog/what-is-vox-pop-content) is a short street interview, where strangers answer one question without a script, cut into a video for short-form feeds. We think the trouble starts when a brand treats it as a way to collect compliments. These questions come up again and again:',

    {
      type: 'list',
      items: [
        '"What do you think of our packaging?"',
        '"Would you recommend us to a friend?"',
        '"Have you heard of this brand?"',
        '"What\'s your favourite thing about the product?"',
      ],
    },

    "Each one is about the brand, and each has a safe answer. A stranger on camera reaches for the safe answer first, because it's the quickest way to be done.",

    "After enough polite answers and swipes, the team decides vox pop doesn't work. So it books the next shoot with a better camera and the same kind of question.",

    { type: 'h2', id: 'social-proof-vs-social-mirror', text: 'Is your vox pop social proof or a social mirror?', toc: 'Social proof vs social mirror' },

    'Your vox pop should be a social mirror first. Social proof says "look how many people like us", while a mirror says "look, that person is just like you". Both put strangers on screen, but only the mirror puts the viewer at the centre.',

    "Say you sell a budgeting app. Social proof would ask five people whether they'd recommend it. A mirror asks them what they spent their first salary on, and each viewer remembers their own.",

    {
      type: 'comparison',
      title: 'Two ways to use the same street',
      left: {
        label: 'Social proof',
        items: ['Says "lots of people like us"', 'Asks about the brand', 'Collects agreement and politeness', "The viewer watches someone else's opinion"],
      },
      right: {
        label: 'Social mirror',
        items: ['Says "that person is like you"', "Asks about the person's life", 'Collects stories, doubts and arguments', 'The viewer checks where they stand'],
      },
      verdict: 'Start with the mirror. The proof can come later, from your comments.',
    },

    "Research backs this up. In [a 2022 experiment with TV news items](https://www.degruyterbrill.com/document/doi/10.1515/commun-2019-0186/html), viewers rated vox pops as less trustworthy than an expert quoting a poll. Yet the vox pops moved their personal opinions more[^vox-pop-vs-expert].",

    'Media researchers call the wider pattern exemplification, which means one vivid person on screen tends to sway judgments more than a percentage does[^exemplification].',

    "So a viewer measures themselves against a stranger's answer, even if they don't take it as fact.",

    "It holds in India too. In [PwC's 2024 survey of Indian shoppers](https://web.archive.org/web/20260610052355/https://www.pwc.in/press-releases/2024/82-of-indian-consumers-consider-protection-of-personal-data-as-most-crucial-factor-in-building-trust-pwcs-voice-of-the-consumer-survey-2024.html), 77% said they discover new brands on social media and 81% check reviews there, yet social media was their least-trusted channel[^pwc-india-2024]. Shoppers discount polished claims. We think a stranger who talks like your cousin escapes that discount.",

    { type: 'h2', id: 'three-forces', text: 'What are the three forces inside a vox pop?', toc: 'The three forces' },

    'The three forces inside a vox pop are social validation ("that person is like me"), identity signalling ("that answer is mine") and the curiosity-comparison loop ("where do I stand?"). You\'ll find the research behind each in [our guide to vox pop psychology](/blog/psychology-of-vox-pop).',

    {
      type: 'table',
      caption: 'The three forces, and what you control for each',
      head: ['Force', 'What the viewer thinks', 'What you control'],
      rows: [
        ['Social validation', '"That person is like me."', 'Who you approach, where and when'],
        ['Identity signalling', '"That answer is exactly how I feel."', 'Which answers you keep, and in what order'],
        ['Curiosity-comparison loop', '"Is that more than me? Am I behind?"', 'Questions that invite a comparison'],
      ],
      rowHeaders: true,
    },

    'Social validation starts with who you cast. When a viewer sees someone of their age, city or mood, they feel seen before a word is said, and feeling seen comes before trusting a brand. So the mix of faces is a business decision as much as a fair one.',

    'Even TV news gets this wrong. [A study of 2,000 Belgian TV vox pops](https://doi.org/10.1080/17512786.2016.1223551) found they rarely reflected minorities, and journalists almost never told viewers that the people shown might not represent everyone[^tv-vox-pop-diversity]. Cast widely on purpose, across ages, languages, neighbourhoods and moods.',

    'Identity signalling runs quietly in the viewer\'s head. They\'re asking "is that me?" more than whether an answer is true, and once the answer is yes, the product matters less. You build that moment in the edit as much as on the street.',

    'The curiosity-comparison loop lives inside taboo questions. Ask what someone earns, or whether they regret a career, and viewers start running their own numbers. Then they keep watching to see where they stand.',

    {
      type: 'callout',
      tone: 'note',
      title: 'A note on open loops',
      text: "Treat the open loop as an editing habit rather than a law of the brain. The idea goes back to Bluma Zeigarnik's 1927 study in Berlin. But [a 2025 meta-analysis](https://doi.org/10.1057/s41599-025-05000-w) found no memory advantage for unfinished tasks, only a tendency to go back and finish them[^zeigarnik-meta].",
    },

    "You can't force recognition, but you can set up the conditions for it. That starts with the question.",

    { type: 'h2', id: 'phase-1-question-design', text: 'In phase 1, you write the question', toc: 'Phase 1: The question' },

    'In phase 1, you write the one question the whole video hangs on, because the camera, the spot and the edit only carry what it starts. Aspiration, taboo and contrast questions tend to get people talking about themselves.',

    'Spend most of your time here. For a long list to start from, see [120 vox pop questions, sorted by category](/blog/vox-pop-questions).',

    { type: 'h3', id: 'the-aspiration-question', text: 'The aspiration question' },

    'An aspiration question asks who someone would be without their limits. "What would you do differently if money stopped being a problem?" invites people to describe the version of themselves they\'d like to be, and most people enjoy that.',

    "Picture someone scrolling at 2 am after a long day. A stranger on screen describes the café they'd open if the EMIs disappeared.",

    "That's a version of themselves the viewer hasn't said out loud yet, and it's why they stop.",

    'Local detail makes it land, so swap "money" for "EMIs", "your notice period" or "what the family will say". Keep the question about a life, and let the product wait.',

    {
      type: 'video',
      brand: 'YourPlug',
      title: '2 Extra Hours',
      caption: 'YourPlug, "2 Extra Hours", from our library. Its title is an aspiration prompt that asks what someone would do with two extra hours.',
    },

    'This type breaks when the answers come back generic, and "travel the world" is the usual one. So follow up with something concrete, like "Where first?" or "What would the first Monday look like?" Stay curious and never smug.',

    { type: 'h3', id: 'the-taboo-question', text: 'The taboo question, handled with care' },

    'A taboo question touches something people rarely say out loud. Salary is the classic one, as in "How does your pay feel compared to where you thought you\'d be by now?" The comparison loop starts the moment that caption appears.',

    "We think money questions land in India partly because people so rarely hear anyone else answer them openly. That's also why they need the most care.",

    "A taboo question should touch what's unspoken without humiliating anyone. These rules help:",

    {
      type: 'list',
      items: [
        '**Ask about feelings.** "Does it feel like enough?" works without anyone naming a figure.',
        '**Offer an easy exit.** Say "you can skip this one" before you ask, and mean it.',
        "**Don't mock an answer,** on the footpath or in the edit.",
        '**Cut on request.** Anyone who regrets a line before you publish gets it removed.',
        "**Keep some topics off the list.** Caste, religion, health conditions and anyone's body put the person at risk once the clip travels.",
        "**No one under 18** goes on camera without a parent's written consent.",
      ],
    },

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Money Habit',
      caption: 'A money question from our library, "Money Habit". Asking about a habit is a gentler way into money than asking about a salary.',
    },

    { type: 'h3', id: 'the-contrast-question', text: 'The contrast question' },

    'A contrast question turns the person answering, and the person watching, into insiders. "What do most people get wrong when they buy a second-hand phone?" invites someone to show they know better than the crowd, and viewers keep watching to check whether they know better too.',

    "It works in any category with a common mistake, like a first sofa, a home workout or a first salary budget. Keep it about habits and choices. A street answer proves nothing about whether a product works, so don't let one stand in for a health or efficacy claim.",

    { type: 'h3', id: 'archetype-city-question-grid', text: 'Match the question to the person and the place' },

    "An archetype is a rough sketch of a type of person. The Hustler is always building something, the Explorer chases what's new and the Lover puts people first. Pick one, add a city and a question type, then write the question where the three meet.",

    {
      type: 'table',
      caption: 'Three starting guesses from the grid',
      head: ['Archetype (a guess)', 'Where to test it', 'Question type', 'Example question'],
      rows: [
        ['Hustler', 'Mumbai, near a co-working space', 'Contrast', '"What do other founders get wrong about growing fast?"'],
        ['Explorer', 'Bengaluru, outside a tech park', 'Aspiration', '"If you started from scratch today, what would you build?"'],
        ['Lover', 'Delhi, at a weekend market', 'Taboo, with care', '"What does real loyalty look like to you?"'],
      ],
      rowHeaders: true,
    },

    "Treat those rows as guesses about who walks past, and nothing more. Plenty of people in Mumbai aren't hustling, and plenty in Delhi would rather talk money than loyalty. The street confirms each cell or corrects it, and you write down which.",

    {
      type: 'widget',
      widget: 'questionBuilder',
      id: 'question-builder',
      props: {
        title: 'Build questions from the grid',
        intro: 'Type an archetype to test, a city, a topic your product touches and the product itself. Copy the questions you like.',
        fields: [
          { id: 'archetype', label: 'Archetype to test', placeholder: 'e.g. Explorer, Hustler, Lover', example: 'Explorer' },
          { id: 'city', label: 'City', placeholder: 'e.g. Bengaluru', example: 'Bengaluru' },
          { id: 'topic', label: 'A part of life your product touches', placeholder: 'e.g. money, sleep, cooking', example: 'money' },
          { id: 'product', label: 'Your product', placeholder: 'e.g. a pressure cooker', example: 'a pressure cooker' },
        ],
        templates: [
          { text: 'We guess {archetype} types in {city} open up at a contrast question about {topic}. The street will tell us.', group: 'Your hypothesis' },
          { text: 'Which part of {city} are you from, and what brings you out today?', group: 'Warm-up' },
          { text: 'If {topic} stopped being a worry tomorrow, what would you start first?', group: 'Aspiration', mechanism: 'Personal experiences' },
          { text: 'If you started over in {city} today, what would you build?', group: 'Aspiration', mechanism: 'Personal experiences' },
          {
            text: 'How does your {topic} situation compare with where you thought you would be by now? You can skip this one.',
            group: 'Taboo, with care',
          },
          { text: "What's one thing about {topic} you would only tell a close friend?", group: 'Taboo, with care', mechanism: 'Unexpected questions' },
          { text: 'What do most people in {city} get wrong about {topic}?', group: 'Contrast', mechanism: 'Debates and opposing opinions' },
          { text: 'What did you believe about {product} before you tried one?', group: 'Contrast', mechanism: 'Personal experiences' },
          { text: 'What would you lose if you had to give up {product} tomorrow?', group: 'Stakes' },
        ],
        note: 'Each question still needs a written follow-up. Read it aloud, and if it takes two breaths, cut it down.',
      },
    },

    { type: 'h3', id: 'gravel', text: 'GRAVEL, from small talk to the stakes question' },

    'Even the right question needs a route to the best answer. One route is [GRAVEL](/blog/vox-pop-glossary#gravel).',

    {
      type: 'framework',
      id: 'gravel-framework',
      name: 'GRAVEL',
      tagline: 'Six beats from small talk to the answer that matters.',
      parts: [
        { key: 'G', name: 'Ground', text: 'Start with a memory before anything heavy. "Where did you grow up?" costs nothing to answer.' },
        { key: 'R', name: 'Raise', text: 'Raise the temperature with soft follow-ups. "What did you miss most?" moves from facts to feelings.' },
        { key: 'A', name: 'Ask', text: "Ask the main question once they're comfortable. Asked cold, the same words get a guarded answer." },
        {
          key: 'V',
          name: 'Validate',
          text: "Accept whatever they say in a word or two, once they've finished. Don't judge or correct, and don't nod mid-answer.",
        },
        { key: 'E', name: 'Escalate', text: 'Go one level deeper with a stakes question, such as "What would you lose if this stopped existing?"' },
        { key: 'L', name: 'Leave', text: 'Leave the last answer alone, without a nod or a word. Let the silence sit, and keep the camera rolling.' },
      ],
    },

    {
      type: 'script',
      id: 'gravel-host-card',
      title: 'A GRAVEL host card for the footpath',
      context: "An imagined example for a home-goods brand, with the host's lines only. What people say back is theirs.",
      lines: [
        { direction: 'Ground the person with a memory.' },
        { speaker: 'Host', text: 'Where was the first place you lived away from home? Hostel, PG, a shared flat?' },
        { direction: 'Raise the temperature with one soft follow-up.' },
        { speaker: 'Host', text: 'What did that first room look like?' },
        { direction: 'Ask the main question.' },
        { speaker: 'Host', text: 'Does the place you live in now feel like home?' },
        { direction: 'Validate in a word or two once they finish.' },
        { speaker: 'Host', text: 'That makes sense.' },
        { direction: 'Escalate with the stakes question.' },
        { speaker: 'Host', text: 'If you had to leave it tomorrow, what would you lose?' },
        { direction: 'Leave the silence alone, and hold the shot until they finish the thought.' },
      ],
    },

    'By the stakes question, you\'re past "I like it" and into what someone would miss. If someone is in a rush, skip to the main question, and save the stakes question for people who stay.',

    { type: 'h2', id: 'phase-2-field-production', text: 'In phase 2, you shoot it fast', toc: 'Phase 2: The shoot' },

    'In phase 2, you shoot, and speed and calm count for more than kit. Warm people up, film more of them than you need, keep three simple shots and stop nodding. The best answers come from how the host behaves.',

    { type: 'h3', id: 'speed-over-perfection', text: 'Shoot fast and keep the kit light' },

    'This is where brand teams often stall. The plan grows a lighting rig, a big camera and a shot list with seventeen angles, and the shoot keeps slipping. Meanwhile the question sits untested.',

    'To learn the format, a phone and a clip-on mic are enough. We think clean audio and steady framing matter more than a cinema look. A big rig also changes people, because someone who spots a professional camera often turns into a stiffer, more careful version of themselves.',

    'Pick the spot for the people who pass it. A college gate after classes, a weekend market and the footpath outside a co-working space give you three different audiences in one city. Traffic horns are the usual enemy, so listen first and stand where the mic can win, like a side lane, a shopfront or shade at noon.',

    {
      type: 'callout',
      tone: 'warning',
      title: 'Before you film anyone',
      text: "Run these five checks on Indian streets. This isn't legal advice.",
      items: [
        "Metro premises aren't open for casual filming. Bengaluru's Namma Metro [needs prior permission and charges a fee for shoots](https://www.thenewsminute.com/karnataka/bengaluru-after-4-years-bmrcl-allows-film-shooting-in-metro-trains-and-premises)[^bmrcl]. Malls are private property, so ask management first.",
        "Get a signed release from everyone you feature, and tell them where the video will appear. India's data protection rules [come into force in phases through 2027](https://www.theweek.in/wire-updates/business/2025/11/14/del148-biz-dpdp-rules-ld-govt.html)[^dpdp-rules], so check your release with a lawyer.",
        "Film no one under 18 without a parent's written consent.",
        "If anyone on camera is paid, works for you or was cast, [India's endorsement guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=1892527) expect you to disclose it[^endorsement]. Don't present a staged answer as spontaneous.",
        'The full picture is in [our guide to filming consent in India](/blog/street-interview-consent-india).',
      ],
    },

    { type: 'h3', id: 'the-warm-up-question', text: 'The warm-up question' },

    'Before the main question, ask something that costs nothing. People hear their own voice on camera before anything is at stake, and their shoulders drop. So the answer after a warm-up is usually looser and more candid than one asked cold.',

    {
      type: 'list',
      items: [
        '"Chai or coffee, and where\'s the best one around here?"',
        '"Which part of the city are you from?"',
        '"Work, college, or just out?"',
        '"How long have you lived in this city?"',
      ],
    },

    'If someone is short on time, skip the warm-up and ask a quick either-or question they can answer while walking.',

    'On mixed-language streets, keep the warm-up plain and let people answer in whatever language they like. The one they pick tells you how to ask the main question.',

    { type: 'h3', id: 'minimum-viable-shoot', text: 'The minimum viable shoot' },

    "Plan to film more people than you'll use. A workable starting estimate is about fifteen people in a session to find five to seven answers worth keeping.",

    "Some people freeze, others give a safe, practised answer, and a few don't have the energy for that question that day.",

    "That's normal. If you budget for it, no session feels wasted.",

    "Treat the number as a planning estimate rather than a target, because the spot, the hour, the weather and the question all move it. A small thank-you helps people stop and give you a few minutes, as long as it doesn't decide what they say.",

    { type: 'h3', id: 'three-shots', text: 'Three shots are enough' },

    'Keep the shot structure plain. Three angles cover a street interview:',

    {
      type: 'list',
      ordered: true,
      items: [
        '**Wide** shows where you are, with strangers walking past.',
        '**Medium** is the main angle for the conversation.',
        "**Tight** stays on the reaction. That's where the feeling lives, and where the edit will cut most often.",
      ],
    },

    "Frame for vertical from the first take, with the face in the upper half so captions don't cover it. Anything more elaborate tends to delay the shoot.",

    { type: 'h3', id: 'echo-technique', text: 'Stop nodding and use the ECHO technique' },

    "The quietest habit that ruins answers is nodding. When a host nods mid-answer, the person reads it as approval and feels they've said enough, so a great answer gets cut short by a head movement.",

    'Instead, when they finish, repeat their last two or three words back to them and wait. We call it the ECHO technique. Former FBI hostage negotiator Chris Voss calls the same move [mirroring](https://www.mindtools.com/arg0sjv/never-split-the-difference)[^voss-mirroring], and on the street it often draws out a second, franker answer.',

    'These examples are made up. Tap each one to see what can come after the silence.',

    {
      type: 'widget',
      widget: 'reveal',
      id: 'echo-reveal',
      props: {
        title: 'The first answer, and the one after the echo',
        firstLabel: 'First answer',
        secondLabel: 'After the echo',
        items: [
          {
            question: 'Do you still use the app?',
            first: '"Not really. I just stopped trusting it."',
            second: 'Host: "Stopped trusting it." A pause. "It kept showing me things I had already bought. It felt like nobody was listening."',
            note: 'The echo was three words. The reason came after the silence.',
          },
          {
            question: 'How was your first year in a new city?',
            first: '"Fine. Busy."',
            second: 'Host: "Fine. Busy." A pause. "Honestly, I ate dinner alone most nights. Work was the easy part."',
          },
          {
            question: 'Why did you stop ordering in?',
            first: '"Too expensive."',
            second: 'Host: "Too expensive." A pause. "It was never the money, really. I felt guilty every time I did it."',
            note: 'The first answer named a price. The second named a feeling, and the feeling is the clip.',
          },
        ],
      },
    },

    'Used too often, the echo sounds like a parrot, so once or twice per person is plenty.',

    { type: 'h2', id: 'phase-3-hook-reaction-payoff', text: 'In phase 3, you edit in three beats', toc: 'Phase 3: The edit' },

    'In phase 3, you edit the vox pop in three beats. The hook drops viewers into the most charged moment, and the reaction cuts clashing answers side by side. Then the payoff closes on a surprise or, once viewers feel understood, on the brand.',

    'The edit is where you build recognition. Each cut decides who the viewer compares themselves with, and each caption gives them a reason to stay.',

    {
      type: 'steps',
      id: 'hook-reaction-payoff',
      title: 'Hook, reaction, payoff in five steps',
      steps: [
        {
          name: 'Find the hook',
          text: 'Listen back to each answer and pick the most emotionally charged moment, which is rarely the most articulate one. Open on it, mid-sentence if you have to.',
        },
        {
          name: 'Build the reaction',
          text: 'Cut two or three answers that clash, back to back. Put someone who has it figured out beside someone still searching, because that contrast is what viewers stay for.',
        },
        {
          name: 'Choose the payoff',
          text: 'Close on the answer that reframes the question, or on the brand moment. The brand works only once the viewer already feels understood.',
        },
        {
          name: 'Write captions that tease',
          text: 'Make on-screen text point at what\'s coming instead of describing what\'s on screen. "Wait for the last answer" gives people a reason to keep watching.',
        },
        { name: 'Set the pace', text: 'Jump-cut on reaction peaks to keep the energy up. Slow down on the emotional lines so they have room to land.' },
      ],
    },

    'Step two gets skipped.',

    'The usual cut lines up five people who agree. TV news often does the same, and a study of the same 2,000 Belgian vox pops found most items showed only one point of view[^one-sided-vox-pops].',

    'But agreement gives the viewer nothing to place themselves against.',

    {
      type: 'video',
      brand: 'CircleStore',
      title: 'Money Required To Live',
      caption: '"Money Required To Live" puts a comparison loop in its title. Its answers invite each viewer to check their own number.',
    },

    {
      type: 'script',
      id: 'thirty-second-beat-sheet',
      title: 'A 30-second cut, beat by beat',
      context: 'Use this shape to plan the edit brief, then cut to the story rather than the clock.',
      lines: [
        { direction: '0:00 to 0:03 is the hook. Open mid-answer on the most charged line, with the question on screen in a few words.' },
        { direction: '0:03 to 0:15 is the reaction, with two or three short answers that clash, cut on their peaks.' },
        { direction: '0:15 to 0:24 is the payoff. Let the answer that reframes the question breathe.' },
        { direction: "0:24 to 0:30 is the door, with the product in someone's hands and one clear next step." },
      ],
    },

    {
      type: 'callout',
      tone: 'warning',
      title: "Never make anyone say what they didn't",
      text: "Trim pauses and false starts, but don't splice half of one sentence onto half of another, or pair an answer with a question the person wasn't asked. Subtitle a Hindi or Kannada line by what it meant, even when a punchier version is tempting. Viewers forgive a slow answer, but a participant won't forgive words they didn't say.",
    },

    'The payoff is where a brand can undo all of it.',

    'If the brand turns up before the viewer has seen themselves, the video flips from "this gets me" to "this is an ad", and it rarely flips back. The full edit method is in [how to edit a vox pop](/blog/how-to-edit-vox-pop-videos).',

    { type: 'h2', id: 'phase-4-distribution', text: 'In phase 4, you post each cut where it fits', toc: 'Phase 4: Where to post' },

    'In phase 4, you post, and each platform gets a different opening because each has its own deal with viewers. Lead Reels with the boldest answer, Shorts with the one that reframes the question, and LinkedIn with a professional contrast.',

    "Instagram's head Adam Mosseri has said the three signals that matter most for ranking are [watch time, likes and sends](https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/)[^mosseri-signals]. A street answer people want to send a friend fits that well. On YouTube, Shorts analytics show how often viewers [stayed to watch past the first seconds](https://support.google.com/youtube/answer/12220281)[^yt-stayed], so the first line has to earn what follows.",

    {
      type: 'table',
      caption: 'One interview, opened differently on each platform',
      head: ['Platform', 'Open with', 'Then'],
      rows: [
        ['Instagram Reels', 'The boldest or most taboo answer', 'One clash, then a quick payoff'],
        ['YouTube Shorts', 'The answer that reframes the question', 'Hold the resolution until the end'],
        ['LinkedIn', 'A professional contrast people in the trade will argue with', 'What your brand does about it'],
        ['WhatsApp', 'The clip someone would forward to a family group', 'Nothing that needs the caption to make sense'],
      ],
      rowHeaders: true,
    },

    'WhatsApp has [more than 500 million users in India](https://techcrunch.com/2024/12/31/india-lifts-whatsapp-payment-curbs/)[^whatsapp-india], so a forwarded clip travels through a channel your customers already use. Cut a version that makes sense with no post around it. If you sell to businesses, the LinkedIn detail is in [vox pop for B2B and SaaS](/blog/vox-pop-for-b2b-brands).',

    'Cut several short videos from one interview, each built around a single answer, with a caption that hints at the next. Then turn the strongest contrast into a four-slide carousel. This made-up example uses the same home-goods brand as the host card:',

    {
      type: 'list',
      ordered: true,
      items: [
        'Slide one states a belief, like "A bigger flat would finally feel like home."',
        'Slide two cracks it with three street answers about the small things that made a rented room feel like theirs.',
        'Slide three flips the belief and says home is built from habits more than square feet.',
        'Slide four says what the brand stands for, in one line.',
      ],
    },

    {
      type: 'callout',
      tone: 'tip',
      title: 'Caption for people watching with the sound off',
      text: "Burn in captions, in English and, where it helps, the language people spoke. Some viewers will meet the clip with the sound off, and a caption in their own script widens who can follow it. The same cuts suit Facebook Reels and Snapchat Spotlight too.",
    },

    "Test hooks before you spend. Instagram's [Trial Reels](https://socialmediatoday.com/news/instagram-expands-access-trial-reels/752895/), open to public accounts with at least 1,000 followers, show a Reel to non-followers first[^trial-reels]. That's a cheap way to compare two hooks from the same interview. Put ad money only behind cuts that already earned attention on their own, and back the cut with the best curve, even if another has more views.",

    'Then reply to comments early, while people are still in the thread, and write the way a person would. For platform-by-platform detail and a carousel builder, see [where to post vox pop videos](/blog/where-to-post-vox-pop-videos).',

    { type: 'h2', id: 'phase-5-read-the-curve', text: 'In phase 5, you read the curve before the count', toc: 'Phase 5: Read the curve' },

    'In phase 5, you read the retention curve and the comments before the views. The curve shows where viewers stopped caring, and the comments show whether anyone saw themselves.',

    "Teams often check the numbers after a week, then either celebrate the views or blame the camera. Neither tells you which phase to fix. So open the video's retention graph, where your platform shows one, and find the steepest drop.",

    { type: 'h3', id: 'where-people-leave', text: 'Where people leave, and what it tells you' },

    'Where the curve falls hardest maps onto the edit:',

    {
      type: 'list',
      items: [
        '**If it falls in the first few seconds,** the hook failed. The better hook is often buried mid-edit, so go back to the raw footage for a harder opening.',
        '**If it falls in the middle,** the reaction lacked contrast, because two similar answers give viewers nothing to compare themselves with.',
        '**If it falls just before the payoff,** the brand arrived too early. Fix the order of the clips and leave the brand message alone.',
      ],
    },

    {
      type: 'callout',
      tone: 'tip',
      title: 'A worked example',
      text: 'Say a 40-second cut holds most viewers through the opening, sags gently through the middle, then drops sharply at 0:28, the second the logo appears. The hook worked and the contrast held, so the fix is the order. Move the brand moment after the strongest answer, then post the new cut as a trial to non-followers and compare the two curves.',
    },

    'Try it on your last video. Four quick questions point to the fix to try first.',

    {
      type: 'widget',
      widget: 'picker',
      id: 'drop-off-diagnoser',
      props: {
        title: 'Drop-off diagnoser',
        intro: "Answer for one video you've already posted. The likeliest fix comes first, and all the fixes are listed below.",
        questions: [
          {
            q: 'Where does the retention curve fall hardest?',
            options: [
              { text: 'In the first few seconds', outcomes: ['hook'] },
              { text: 'Somewhere in the middle', outcomes: ['contrast'] },
              { text: 'Just before the ending', outcomes: ['brand-early'] },
              { text: 'It holds, but nobody reacts', outcomes: ['question'] },
            ],
          },
          {
            q: 'Do the answers in the middle agree with each other?',
            options: [
              { text: 'Mostly, yes', outcomes: ['contrast'] },
              { text: 'No, they clash', outcomes: ['keep'] },
              { text: "There's only one person", outcomes: ['contrast'] },
            ],
          },
          {
            q: 'When does the brand or product first appear?',
            options: [
              { text: 'In the first few seconds', outcomes: ['brand-early'] },
              { text: 'Somewhere in the middle', outcomes: ['brand-early'] },
              { text: 'Only at the end', outcomes: ['keep'] },
            ],
          },
          {
            q: 'What do the comments sound like?',
            options: [
              { text: 'There are almost none', outcomes: ['hook'] },
              { text: 'Polite, like "nice video"', outcomes: ['question'] },
              { text: 'Someone calls it an ad', outcomes: ['brand-early'] },
              { text: 'Friends tagged with "this is you"', outcomes: ['keep'] },
            ],
          },
        ],
        outcomes: [
          {
            id: 'hook',
            title: 'Fix the hook',
            text: "The opening didn't earn the next few seconds. Re-cut from the raw footage and open on the most charged moment, mid-answer if needed.",
            reasons: ['The better hook is often buried in the middle of the edit', 'Open on feeling, even over the most articulate answer'],
          },
          {
            id: 'contrast',
            title: 'Sharpen the contrast',
            text: 'The middle gave viewers nothing to compare. Cut two or three answers that clash, side by side.',
            reasons: ['Agreement reads like an ad', 'A clash makes viewers pick a side'],
          },
          {
            id: 'brand-early',
            title: 'Move the brand later',
            text: 'The door opened before the mirror was built. Change the order of the clips, and keep the brand message as it is.',
            reasons: ['Let the strongest answer land first', 'Then show where to go next'],
          },
          {
            id: 'question',
            title: 'Rewrite the question',
            text: 'People watched, but nobody saw themselves, which points to the question more than the edit. Swap a product question for an aspiration, taboo or contrast question.',
          },
          {
            id: 'keep',
            title: 'Keep the question, change the mechanism',
            text: 'Recognition is happening. Keep the question shape, and try a new mechanism, city or archetype on the next shoot.',
          },
        ],
      },
    },

    { type: 'h3', id: 'read-comments-for-specificity', text: 'Read what people write in the comments' },

    "What people write in the comments tells you far more than how many comments there are. Take your top fifty public comments and sort them by the feeling behind them, by hand or with an AI tool. Keep participants' raw footage and personal details out of third-party tools unless they agreed.",

    'The comment you want sounds like "I thought I was the only one".',

    'That\'s a viewer reporting recognition in their own words. "Nice video" is politeness. A friend tagged with "this is you" is the mirror working in public. Sort the rest into three piles, for recognition, argument and politeness. A strong video fills the first two, and a weak one fills the third.',

    { type: 'h3', id: 'a-flop-is-the-next-brief', text: 'Treat a flop as the next brief' },

    'When a video flops, go back to the question first. Find the second where viewers hesitated, and ask what question would have changed the temperature at that point.',

    'Then shoot that question.',

    'On the street, the same instinct becomes what we call the FAULT line, where you dig into the hesitation and skip the praise. "Was there a moment you almost didn\'t buy it?" gets you the doubt, then what changed. [Street interview techniques](/blog/street-interview-techniques) walks through it.',

    'Our own creative loop runs hypothesis, interaction, production, edit, learn, improve, and the last step points back to the first. A flop is a hypothesis that came back with an answer.',

    { type: 'h2', id: 'mirror-then-door', text: 'When should the brand appear in a vox pop?', toc: 'Mirror, then door' },

    'The brand should appear last, because a vox pop sells a point of view before it sells a product. First the video builds a mirror, so viewers see themselves. Only then does the call to action open a door, such as a link, a DM or a product page.',

    'A typical ad tells people what to think, while a vox pop shows what strangers already think and lets the viewer decide where they stand. We think a conclusion people reach themselves sticks better than one handed to them.',

    "So the order matters more than the wording. If you rush the door, the trust you just built is gone. Here's the same footage cut both ways.",

    {
      type: 'widget',
      widget: 'beforeAfter',
      id: 'door-before-mirror',
      props: {
        title: 'The same interview, cut two ways',
        before: {
          label: 'Door before mirror',
          text: 'The brand leads, and the people follow.',
          points: ['Opens on the logo and a product shot', 'The host asks "Have you tried our new range?"', 'Three people say it looks nice', 'Ends on "Shop now"'],
        },
        after: {
          label: 'Mirror, then door',
          text: 'The people lead, and the brand earns its place.',
          points: [
            'Opens mid-answer on the most candid line',
            'Two answers that clash, back to back',
            'The answer that reframes the question',
            'Then the product, and one clear next step',
          ],
        },
        note: 'Same footage, same people. Only the order changed.',
      },
    },

    'Keep the door small and single. It can be a pinned comment, a link in bio, a keyword to send on WhatsApp or in a DM, or a product page that opens on the same question. Pick one, because four doors read as a sales pitch.',

    'Where the door leads depends on the funnel stage. See [MoFu content with vox pops](/blog/vox-pop-mofu-content-strategy) for the middle of the funnel, or [the vox pop stack](/blog/vox-pop-funnel) for a plan that covers all stages.',

    { type: 'h2', id: 'intelligence-library', text: 'What is a vox pop intelligence library?', toc: 'The intelligence library' },

    'A vox pop intelligence library is a running record of what each question taught you, including who answered and how viewers reacted. Over the months it shows which questions make which people stop, and a competitor would find that pattern hard to copy.',

    'Each shoot adds to it, so file your shoots as research. A folder of clips can\'t tell you what worked.',

    {
      type: 'table',
      caption: 'What to log after each shoot',
      head: ['Log this', 'Why it matters'],
      rows: [
        ['The exact question and its type', 'You can compare question shapes as well as topics'],
        ['Who you hoped to reach, and who stopped', 'It tests your archetype guess against the street'],
        ['Place, day and time', 'The same question can fail at noon and work at 7 pm'],
        ['The languages people answered in', 'It shows how your customers talk'],
        ['The best line, word for word', 'Customer phrasing is often sharper than copy you would write'],
        ['Where the curve fell', 'It points to the phase to fix'],
        ['The most specific comment', "Recognition, in the viewer's own words"],
        ['The next question it suggests', 'It keeps the loop moving'],
      ],
      rowHeaders: true,
    },

    'Give code-switching its own column. People often move between English, Hindi, Kannada or Tamil mid-answer, and that mix is part of how your customers talk. Your next ad line or product page can borrow it.',

    'Once a month, sort the library by question type and read across it. You\'ll start to see patterns, like the question shape that keeps holding viewers, the spot that never works or the phrase that turns up in three different neighbourhoods. Those patterns are your next brief, so share the top three with whoever writes your ads.',

    'For more, see [vox pop market research](/blog/vox-pop-market-research) and [ten street interview ideas for D2C brands](/blog/street-interview-marketing-playbooks).',

    { type: 'h2', id: 'who-runs-it', text: 'Who should run your vox pop strategy?', toc: 'Who runs it' },

    'Two people can run your vox pop strategy in-house, one for the field and one for the output. If you want volume and a dedicated host without building a team, a production crew can run the loop for you.',

    'The field lead handles the questions, approach, warm-ups, follow-ups and releases. The output lead handles the edit, captions, posting, comments, analytics and the library.',

    "Beyond the kit, the field lead needs to be comfortable with silence and curious about strangers, and to speak the languages of the street they're on. We think a host who can move from English to Hindi or Kannada mid-question often gets a warmer answer than one who can't.",

    {
      type: 'comparison',
      title: 'An in-house pair or a crew',
      left: {
        label: 'Two people in-house',
        items: [
          'Low cash cost, high time cost',
          'You learn the format first-hand',
          "Output depends on two people's calendars",
          'Host skill builds slowly, shoot by shoot',
        ],
      },
      right: {
        label: 'A crew like ours',
        items: [
          'An interviewer, participant selection and on-ground direction',
          'Creative variety planned across a batch',
          'Editing for short-form, with captions',
          'You still set the objective and keep the learning',
        ],
      },
      verdict: 'Learn the format in-house first, then bring in a crew when you want more videos than two people can make.',
    },

    "Kreators.Army is a Bengaluru studio that makes vox pop street-interview videos for D2C brands. We plan the objective, the questions, who we approach, the interviewer and follow-ups, on-ground direction and the edit. But we can't control exactly how a stranger will respond in the moment.",

    'Our packages run 5 videos for ₹50,000 (₹10,000 each), 10 for ₹85,000 (₹8,500 each) and 20 for ₹1,50,000 (₹7,500 each). Each package is for one brand, and GST is extra where it applies. [How we work](/how-we-work) shows each step, from your brief to delivery.',

    { type: 'cta', text: 'Want to see the format on your own product before you plan a whole loop?' },

    { type: 'h2', id: 'first-30-days', text: 'What should your first 30 days look like?', toc: 'Your first 30 days' },

    "Your first 30 days should have one job, which is learning. Write one question of each type, run one shoot, post before it's perfect and read what comes back. By day 30 you'll have a library entry, your next question and a clear fix.",

    'For a tiny team, [street interviews for small businesses](/blog/street-interviews-for-small-business) has a fuller plan.',

    'Before week one, [what goes in a vox pop brief](/blog/what-goes-in-a-vox-pop-brief) helps you lock the plan on one page.',

    {
      type: 'widget',
      widget: 'timeline',
      id: 'first-month-plan',
      props: {
        title: 'A first month of vox pop',
        items: [
          {
            when: 'Week 1',
            title: 'Write and test',
            text: 'Pick one archetype to test, one spot and one topic. Write a warm-up, one question of each type and a stakes question.',
            tasks: ['Read each question aloud', "Try two on colleagues who haven't seen the brief", 'Check permissions for the spot'],
          },
          {
            when: 'Week 2',
            title: 'Shoot',
            text: 'Run one session at one spot. Plan for about fifteen people and an hour of asking, then adjust on the day.',
            tasks: ['Warm everyone up first', 'Echo instead of nodding', 'Film wide, medium and tight', 'Get a signed release from everyone you keep'],
          },
          {
            when: 'Week 3',
            title: 'Edit and post',
            text: 'Cut the hook, reaction and payoff. Open each platform differently, and post before it feels perfect.',
            tasks: ['Write captions that tease the next answer', 'Reply to comments early'],
          },
          {
            when: 'Week 4',
            title: 'Read and rewrite',
            text: 'Read the curve at three points, and read the comments for the words people use. Log it all, then write the next question.',
            tasks: ['Add one library entry per question', 'Pick one clear fix for the next shoot'],
          },
          { when: 'Day 30', title: 'Decide', text: 'Keep the loop in-house, or bring in a crew for volume. Either way, the next question is already written.' },
        ],
      },
    },

    'After the first month, the five phases become a weekly routine. Tick them off as you go.',

    {
      type: 'widget',
      widget: 'checklist',
      id: 'five-phase-routine',
      props: {
        title: 'The five phases, week by week',
        items: [
          { id: 'question', text: 'One question written and read aloud', detail: 'Aspiration, taboo or contrast, about the person rather than the product.' },
          { id: 'warm-up', text: 'Warm-up and stakes question ready' },
          { id: 'permissions', text: 'Spot checked and releases ready' },
          { id: 'people', text: 'More people filmed than you need' },
          { id: 'echo', text: 'Echoed instead of nodding' },
          { id: 'hook', text: 'The edit opens on the most charged moment' },
          { id: 'clash', text: 'The middle cuts answers that clash' },
          { id: 'door', text: 'The brand appears after the mirror' },
          { id: 'platforms', text: 'Each platform opens differently' },
          { id: 'curve', text: 'Curve read at three points' },
          { id: 'comments', text: 'Comments read for the words people use' },
          { id: 'library', text: 'Library updated and the next question written' },
        ],
        done: 'Loop closed, and the next question is already on the card.',
      },
    },

    { type: 'h2', id: 'what-it-cant-promise', text: "What a vox pop strategy can't promise", toc: "What it can't promise" },

    "A vox pop strategy can't promise views, sales or a reaction from any one person. What it can do is make each shoot a better experiment than the last.",

    "How each video performs also depends on the platform, the audience, the account's history, media spend, the offer and distribution. So [our FAQ on views and sales](/faq/do-you-guarantee-views) makes no promises, and this guide measures recognition before reach.",

    { type: 'divider' },

    "This week, write one aspiration, taboo or contrast question about your customer's life.",

    "Read it to three colleagues. If one of them answers with a story instead of an opinion, it's ready for the street.",

    "If you'd like to see the format on your own brand first, [request a trial video](/contact). Most trials are 1 to 3 videos. They're free, and we confirm the scope in writing before we start.",
  ],

  faqs: [
    {
      q: 'What is a vox pop strategy?',
      a: "A vox pop strategy is a repeatable loop for street-interview content, run in five phases: the question, the shoot, the edit, posting and reading the results. Each video's curve and comments shape the next question, so each shoot sharpens the brief for the one after it.",
    },
    {
      q: 'How often should a brand post vox pops?',
      a: "A brand should post vox pops at a steady pace it can learn from, and that rhythm matters more than a high count. One shoot can give several cuts, so a small batch every few weeks can keep a feed going. Leave time to read each video's curve before the next shoot.",
    },
    {
      q: 'Which vox pop questions work best?',
      a: 'Questions about the person usually beat questions about the product. Three types tend to get people talking. Aspiration asks "what would you do if money stopped being a problem?" Taboo, handled with care, asks how pay feels against expectations. And contrast asks "what do most people get wrong about this?" Keep each one short enough to ask in one breath, and write its follow-up first.',
    },
    {
      q: 'Should brands ask taboo questions like salary?',
      a: "Yes, if the brand can handle them with care. Ask about feelings rather than figures, tell people they can skip the question, and don't mock an answer on the street or in the edit. Cut any line someone regrets, get a signed release before publishing, and keep anyone under 18 off camera without a parent's written consent. Caste, religion and health conditions stay off the list entirely.",
    },
    {
      q: 'How many people should we film per shoot?',
      a: "Film more people than you'll use. A workable starting estimate is about fifteen people per session to find five to seven answers worth keeping. The right number depends on the spot, the time of day and the question, so adjust it after your first shoot.",
    },
    {
      q: 'How do you measure whether a vox pop worked?',
      a: 'You measure a vox pop by recognition before reach. Check the retention curve at three points, which are the first few seconds (the hook), the middle (the contrast) and just before the payoff (the brand\'s timing). Then read what the comments say, because one "I thought I was the only one" tells you more than a hundred "nice video" replies. Views alone only show that a video was seen.',
    },
    {
      q: 'Can a two-person team run vox pop in-house?',
      a: 'Yes. One person runs the field, which covers the questions, approaching people, warm-ups, follow-ups and releases. The other runs the output, from editing, captions and posting to comments, analytics and the library. A phone and a clip-on mic are enough to learn the format, and time and host skill are the limits.',
    },
    {
      q: 'Should we use an agency or do it ourselves?',
      a: "Do it yourselves if you want to learn the format and your audience first-hand. Bring in a crew when you want volume, a dedicated interviewer and consistent editing without building a team. Kreators.Army's packages start at 5 videos for ₹50,000 plus GST where it applies, and [our price FAQ](/faq/how-much-does-it-cost) has the rest.",
    },
    {
      q: 'Do vox pops work for Indian audiences?',
      a: "Vox pops can work for Indian audiences, because they meet a specific trust gap, though no format can promise results. India ranks third on Edelman's 2025 trust index[^edelman-india], so Indians aren't low-trust people. But they discount polished advertising. In PwC's 2024 survey, social media was Indian shoppers' least-trusted channel, even though most discover brands there[^pwc-india-2024]. An unscripted answer, in the viewer's own mix of languages, sits right in that gap.",
    },
  ],
  sources: [
    {
      id: 'vox-pop-vs-expert',
      title: 'Power of the people or the expert? The influence of vox pop and expert statements on news-item evaluation, perceived public opinion, and personal opinion',
      url: 'https://www.degruyterbrill.com/document/doi/10.1515/commun-2019-0186/html',
      publisher: 'Communications 47(1), De Gruyter',
      date: '2022',
      note: 'Vox pops rated less trustworthy than an expert with poll data, yet shifted personal opinion more (CLAIMS R11).',
    },
    {
      id: 'exemplification',
      title: 'The utility of exemplars in persuasive communications (Brosius and Bathelt)',
      url: 'https://doi.org/10.1177/009365094021001004',
      publisher: 'Communication Research 21(1)',
      date: '1994',
      note: 'Individual cases sway judgments more than base-rate statistics (CLAIMS E06).',
    },
    {
      id: 'pwc-india-2024',
      title: "PwC's Voice of the Consumer Survey 2024 (India): press release",
      url: 'https://web.archive.org/web/20260610052355/https://www.pwc.in/press-releases/2024/82-of-indian-consumers-consider-protection-of-personal-data-as-most-crucial-factor-in-building-trust-pwcs-voice-of-the-consumer-survey-2024.html',
      publisher: 'PwC India',
      date: '2024-07-11',
      note: '77% discover brands on social media, 81% seek reviews there, least-trusted channel (CLAIMS S17). Archived copy: the original press release page no longer loads.',
    },
    {
      id: 'tv-vox-pop-diversity',
      title: 'How Ordinary is the Ordinary (Wo)man on the Street? An analysis of vox pop characteristics in television news',
      url: 'https://doi.org/10.1080/17512786.2016.1223551',
      publisher: 'Journalism Practice 11(8) (Kathleen Beckers)',
      date: '2017',
      note: '2,000 Flemish TV vox pops; minorities under-represented; journalists hardly ever flag it (CLAIMS E07).',
    },
    {
      id: 'zeigarnik-meta',
      title: 'Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects',
      url: 'https://doi.org/10.1057/s41599-025-05000-w',
      publisher: 'Humanities and Social Sciences Communications 12',
      date: '2025',
      note: 'No memory advantage for unfinished tasks; a tendency to resume them (CLAIMS R01).',
    },
    {
      id: 'bmrcl',
      title: 'Bengaluru: After 4 years, BMRCL allows film shooting in metro trains and premises',
      url: 'https://www.thenewsminute.com/karnataka/bengaluru-after-4-years-bmrcl-allows-film-shooting-in-metro-trains-and-premises',
      publisher: 'The News Minute',
      date: '2023-11-25',
      note: 'Shoots need an application in advance, a licence fee and a deposit (CLAIMS P06).',
    },
    {
      id: 'dpdp-rules',
      title: 'Govt notifies DPDP Rules; implementation planned in phases spread over 12-18 months',
      url: 'https://www.theweek.in/wire-updates/business/2025/11/14/del148-biz-dpdp-rules-ld-govt.html',
      publisher: 'PTI via The Week',
      date: '2025-11-14',
      note: 'DPDP Rules notified November 2025; duties phase in over 12 to 18 months (CLAIMS P07).',
    },
    {
      id: 'endorsement',
      title: 'Centre releases endorsement guidelines for Celebs and Social Media Influencers',
      url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1892527',
      publisher: 'Press Information Bureau, Government of India',
      date: '2023-01-20',
      note: 'Disclose material connections with "advertisement", "sponsored" or "paid promotion" (CLAIMS E26).',
    },
    {
      id: 'voss-mirroring',
      title: 'Never Split the Difference: summary',
      url: 'https://www.mindtools.com/arg0sjv/never-split-the-difference',
      publisher: 'MindTools',
      note: 'Mirroring: repeat the last one to three words to keep someone talking (CLAIMS P08).',
    },
    {
      id: 'one-sided-vox-pops',
      title: 'Opinion balance in vox pop television news',
      url: 'https://researchdiscovery.drexel.edu/esploro/outputs/journalArticle/Opinion-Balance-in-Vox-Pop-Television/991021864984304721',
      publisher: 'Journalism Studies',
      date: '2018',
      note: 'Same 2,000-interview sample: a large majority of vox pop items show one point of view (CLAIMS E08).',
    },
    {
      id: 'mosseri-signals',
      title: 'Instagram shares algorithm insights to inform strategy',
      url: 'https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/',
      publisher: 'Social Media Today',
      date: '2025-01-22',
      note: 'Adam Mosseri: watch time, likes and sends are the top ranking signals (CLAIMS P02).',
    },
    {
      id: 'yt-stayed',
      title: 'Understand your YouTube content performance',
      url: 'https://support.google.com/youtube/answer/12220281',
      publisher: 'YouTube Help',
      note: 'Shorts "stayed to watch": viewers who stayed past the initial seconds (CLAIMS P01).',
    },
    {
      id: 'whatsapp-india',
      title: 'India lifts WhatsApp payment curbs',
      url: 'https://techcrunch.com/2024/12/31/india-lifts-whatsapp-payment-curbs/',
      publisher: 'TechCrunch',
      date: '2024-12-31',
      note: 'More than 500 million WhatsApp users in India (CLAIMS S10).',
    },
    {
      id: 'trial-reels',
      title: 'Instagram Trial Reels are now available to more creators',
      url: 'https://socialmediatoday.com/news/instagram-expands-access-trial-reels/752895/',
      publisher: 'Social Media Today',
      date: '2025-07-13',
      note: 'Trial Reels show a Reel to non-followers first; open to public accounts with 1,000+ followers (CLAIMS E23).',
    },
    {
      id: 'edelman-india',
      title: 'India slips to third place in Edelman Trust Barometer 2025 rankings',
      url: 'https://currentaffairs.adda247.com/india-slips-to-third-place-in-edelman-trust-barometer-2025-rankings/',
      publisher: 'Adda247 Current Affairs',
      date: '2025-01-22',
      note: 'India third worldwide on the 2025 Trust Index, behind China and Indonesia (CLAIMS S19).',
    },
  ],
  related: ['psychology-of-vox-pop', 'street-interview-marketing-playbooks', 'how-to-edit-vox-pop-videos', 'vox-pop-market-research'],
};

export default post;
