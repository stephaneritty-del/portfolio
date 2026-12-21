// Every fact the site repeats lives here, so a change is made once.
// Rule for this file: no fact goes in that Stephane hasn\'t provided.

export const SITE_URL = 'https://stephaneritty.com';
export const EMAIL = 'stephane.ritty@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/stephaneritty/';

// Put your CV in /public (e.g. public/stephane-ritty-cv.pdf) and set this to
// '/stephane-ritty-cv.pdf'. While it\'s null, the CV link stays hidden.
export const CV_URL = null;

export const ROLE = 'Head of Product';

// Marco ten Bruggencate\'s quote was removed from the site on 28 Sept.
// To restore it, see .todo.md.

// Three numbers under the homepage headline.
export const heroFacts = [
  ['$70M', 'new revenue in four years, from the portfolio I ran'],
  ['9 months', 'to launch a rental model after ten years of attempts'],
  ['26 → 5 days', 'process time on a service built in three months']
];

// Case studies. `slug` is the page address: /work/<slug>
// `line` is the one sentence shown in the homepage list.
export const cases = [
  {
    slug: 'npi-portfolio',
    type: 'New operating model',
    owned: 'Portfolio decisions, the PMO framework (with the PMO director), a team of five project managers',
    component: 'Portfolio',
    company: 'Thermo Fisher',
    title: 'Running the new-service portfolio',
    line: 'Five project managers, a stage-gate that sorted projects by what we didn\'t know yet, and $70M of new revenue in four years.',
    status: 'Operating model',
    dek: 'How we decided which new services to build, which to reshape, and which to stop before the big spend.',
    role: 'Led the NPI portfolio; co-owned the PMO framework with the PMO director',
    facts: [
      ['$70M', 'new revenue in four years'],
      ['50%', 'less time to launch'],
      ['88/100', 'employee engagement score'],
      ['5', 'project managers']
    ],
    description:
      'How Stephane Ritty ran the new-service portfolio at Thermo Fisher: five project managers, $70M of new revenue in four years, time to launch halved.'
  },
  {
    slug: 'adherence-marketplace',
    type: 'New business',
    owned: 'Business plan, vendor qualification, customer segmentation, pricing model, launch',
    component: 'Adherence',
    company: 'Thermo Fisher',
    title: 'A marketplace for medication adherence',
    line: 'Tried twice internally before I picked it up. Business plan in three months, launched in nine, built to a $20M Year-3 revenue target.',
    status: 'Launched',
    dek: 'Every pharma company was paying about $2M and a year or more to qualify a single smart-packaging vendor. We qualified the vendors once, for all of them.',
    role: 'Product director and program lead',
    facts: [
      ['3 months', 'to the business plan'],
      ['9 months', 'to launch'],
      ['$20M', 'Year-3 revenue target'],
      ['12', 'people in the cross-functional team']
    ],
    description:
      'A medication adherence marketplace at Thermo Fisher: tried twice before, launched in nine months, built to a $20M Year-3 revenue target.'
  },
  {
    slug: 'just-in-time-labeling',
    type: 'New service',
    owned: 'Business model, operating process, hiring, a compliant packaging area, daily executive steering',
    component: 'Jit',
    company: 'Thermo Fisher',
    title: 'Just-in-time labeling',
    line: 'Sales sold a service we didn\'t have into a $30M, ten-year clinical trial. Built in record time, three months; process time went from 26 days to 5.',
    status: 'Launched',
    dek: 'Sales closed a deal for a service we didn\'t have. We had three months to make it real.',
    role: null,
    facts: [
      ['3 months', 'from emergency to running service'],
      ['26 → 5 days', 'process time'],
      ['99%+', 'on-time delivery'],
      ['$30M', 'ten-year clinical trial contract']
    ],
    description:
      'A just-in-time labeling service sold into a $30M, ten-year clinical trial before it existed, and built in record time: three months, process time from 26 days to 5.'
  },
  {
    slug: 'rental-business-model',
    type: 'New business model',
    owned: 'Business process, accounting integration, vendor contracts (MSAs and SOWs), financial model and pricing, pilot',
    component: 'Rental',
    company: 'Thermo Fisher',
    title: 'From selling equipment to renting it',
    line: 'Ten years of attempts on a $40M business. Launched in nine months; the finance director who blocked it asked to run the pilot.',
    status: 'Launched',
    dek: 'Clinical trials last from two months to five years. Nobody wants to buy a $50,000 centrifuge for a two-month study.',
    role: null,
    facts: [
      ['10 years', 'of earlier attempts'],
      ['9 months', 'to launch'],
      ['$40M', 'a year, the business it had to fit into'],
      ['5', 'leads in the pipeline at launch']
    ],
    description:
      'Adding rental to a $40M sales business at Thermo Fisher after ten years of failed attempts: launched in nine months.'
  },
  {
    slug: 'b2b2c-platform',
    type: 'Platform',
    owned: 'Market strategy, business model, partner negotiations, product owner for version one, UX decisions',
    component: 'Platform',
    company: 'Dow',
    title: 'A roofing marketplace at Dow',
    line: 'A four-sided platform to reach building owners in a market where Dow had almost no presence. Built and contracted; stopped by a restructuring before launch.',
    status: 'Stopped before launch',
    dek: 'Dow sold binders several steps away from the people who decide to renovate a roof. The platform was an attempt to close that distance.',
    role: 'Strategy, business development and product owner',
    facts: [
      ['100+', 'qualified contractors in the pool'],
      ['~10', 'building owners ready to renovate'],
      ['4 of 4', 'stakeholder groups committed'],
      ['7% vs 62%', 'liquid membranes\' share, Europe vs North America']
    ],
    description:
      'A four-sided roofing marketplace at Dow, built and contracted, then stopped by a restructuring before launch.'
  },
  {
    slug: 'circular-plastics',
    type: 'Concept',
    owned: 'The proposal, and a team of four from the Sustainability Academy',
    component: 'Plastics',
    company: 'Dow',
    title: 'Plastic waste as a building material',
    line: 'A Sustainability Academy project with four colleagues. It never got past concept.',
    status: 'Concept',
    dek: 'A project I proposed to Dow\'s Sustainability Academy. It never got past concept, and I still think the idea is right.',
    role: 'Proposed it and led the team',
    facts: [],
    description:
      'A Dow Sustainability Academy concept for using recycled plastic waste in construction materials.'
  }
];

// "Building 0→1" on the homepage: an intro line, then observations with evidence.
export const beyondProduct = [
  'A 0→1 doesn\'t work because the product works.',
  'The customer, economics, team, operations and organization have to work too.'
];

export const principles = [
  {
    title: 'Start before the business case is finished.',
    text: 'On the adherence marketplace I ran Strategyzer tests with senior directors alongside the stage-gate business case. Some tests touched contracts, so Legal sat in from the start.',
    slug: 'adherence-marketplace'
  },
  {
    title: 'Sort projects by what you don\'t know.',
    text: 'With the PMO director we added a filter to stage-gate. Predictable projects kept the standard path. Uncertain ones came to my portfolio and were tested in small steps before any large spend.',
    slug: 'npi-portfolio'
  },
  {
    title: 'Learn the blocker\'s system before arguing with him.',
    text: 'The finance director said his systems couldn\'t support rental. I spent four hours learning them, then two weeks of daily calls mapping the accounting of every site. Two months later he asked for his sites to run the pilot.',
    slug: 'rental-business-model'
  },
  {
    title: 'Find the department nobody invited.',
    text: 'Before the adherence launch I found that Accounting had been left out of the project process. A signed contract doesn\'t make money move.',
    slug: 'adherence-marketplace'
  },
  {
    title: 'When time is the constraint, decide every day.',
    text: 'For the labeling service I set up a daily steering committee with executives. Hiring, a compliant packaging area and a new process ran in parallel instead of waiting on each other.',
    slug: 'just-in-time-labeling'
  },
  {
    title: 'Write down what went wrong.',
    text: 'Adherence adoption was slower than planned, and I lost the argument for more lead-generation budget. The Dow platform stopped before launch; I had underestimated the internal politics.',
    slug: 'b2b2c-platform'
  },
  {
    title: 'Let a working prototype make the case.',
    text: 'At a health data start-up I built working prototypes with Claude Code: patient app, doctor dashboard, auto-filled intake forms. A large HMO\'s CEO was hooked, and the company set a new, safer direction.',
    href: '/ai-apps/connected-health-platform',
    label: 'Connected Health Platform'
  },
  {
    title: 'Turn an intuition into a strategy.',
    text: 'The health start-up began with an intuition, not a plan: put people\'s health records in their own hands and the system gets better. No vision, strategy or roadmap yet. I built all three, and in nine months the company got a pilot product, a data pipeline at >10x productivity, a large HMO on board, and a clear product to build next.',
    href: '/ai-apps/connected-health-platform',
    label: 'Connected Health Platform'
  }
];

// Prototyping with AI: prototypes and test artifacts Stephane designs and builds himself.
// Shown on the homepage (Work) and on /ai-apps.
// `slug`: the app's page, /ai-apps/<slug>
// `tip`: optional how-to-try note shown on the app's page
// `architecture`: optional diagram (players on top, layers below) with what I owned and the challenge in each part
// `builtWith`, `build` and `learned`: optional tools line, "How I built it" paragraphs and [lesson, detail] pairs on the app's page
// `video`: optional mp4/webm URL for preview (autoplay muted loop before clicking); `poster`: its still image
// An app with a video but no `url` shows only the video (no live demo)
// Order: Best apps first, experimental ones last
export const apps = [
  {
    id: 'vitaleat',
    slug: 'vitaleat',
    title: 'VitalEat',
    subtitle: 'Food intolerance finder for new parents',
    description:
      'Our baby was allergic to dairy, and it took us four months to find out. Four horrible months. I built VitalEat so new parents can spot a food intolerance sooner: log meals by voice, and it looks for patterns between food, symptoms, stress and sleep.',
    tags: ['AI/ML', 'Health tech', 'Voice interface'],
    url: 'https://vitaleat.vercel.app',
    builtWith: 'Google AI Studio, Gemini 2.5 Flash',
    build: [
      'I built VitalEat in Google AI Studio with Gemini 2.5 Flash, at a time when building a real app with AI was still hard.',
      'Each change I asked for, the AI rewrote the whole app, and what worked could break with the next request.'
    ],
    learned: [
      ['Structure beats model power.', 'A clear place for each part of the app, and one change at a time, let a model of that generation build something real.'],
      ['With AI, the hard part is the trajectory, not the code.', 'The tool will happily rewrite everything. Holding the product\'s direction stays a human job.'],
      ['I was its first user.', 'It found two food intolerances I had lived with since childhood. One I knew and ignored: I love onion and garlic too much.']
    ],
    video: null, // Add video URL here (e.g., '/videos/vitaleat-demo.mp4')
    status: 'Prototype'
  },
  {
    id: 'healthx',
    slug: 'connected-health-platform',
    title: 'Connected Health Platform',
    subtitle: 'Dual-sided: enterprise dashboard + patient app',
    description:
      'As Head of Product, I took a health data company from a whiteboard to a working platform that connects patients, their doctors and managed-care organisations, with AI on every side. Confidential, so this shows my role and results, not the product.',
    tags: ['Health tech', 'Enterprise', 'B2B', 'B2C', 'AI/ML', 'Platform'],
    // Confidential: only what is cleared for a CV. No partner names, pricing, open deals or internal tools.
    architecture: {
      players: [
        { name: 'Doctors and specialists', owned: 'The relationship with them; mapped their process; specified their portal and referrals', challenge: 'Less admin and better-prepared patients, in a full clinical day' },
        { name: 'Patient app', owned: 'Product and design: master PRD, six epics, design system', built: 'A fully working app with Claude Code: auto-filled intake forms, doctor dashboard, e-diary, records chatbot…', challenge: 'Turn a hard care journey into single taps' },
        { name: 'Managed care (RBOs)', owned: 'The strategy to start with them, the pilot scope and KPIs, the commercial agreement', challenge: 'Structure their health data out of PDFs: the backbone of everything else' }
      ],
      layers: [
        { name: 'Orchestration layer', owned: 'Records-grounded chatbot, behavioural framework, AI safety', challenge: 'Every action has to serve two players at once' },
        { name: 'Consented, structured data space', owned: 'AI pipeline scope, KPIs and validation; MDR line; privacy by design', challenge: 'Data people trust enough to share' }
      ],
      across: 'Across it all, I owned the vision, strategy and roadmap.',
      core: 'Every interaction has to solve a problem for two players at once, so both keep coming back.'
    },
    results: {
      intro: 'Head of Product, Feb – Nov 2026. Results before launch, from the managed-care pilot and validation tests.',
      // One row per deliverable: what was delivered, then what it achieved
      deliverables: [
        {
          name: 'Pilot product',
          delivered: 'Led the engineering team through hard calls, with almost no time for user research: GDPR- and Swiss-law-compliant patient data, a chatbot harness on the edge of MDR regulation',
          value: '3 months',
          result: 'From a whiteboard to a pilot product: an AI companion'
        },
        {
          name: 'AI data pipeline',
          delivered: 'Scope, KPIs and validation of a pipeline that turns a graveyard of PDFs into structured health data',
          value: '>10x',
          result: 'Productivity at Switzerland\'s largest RBO; 95% accuracy in a double-blind test I ran, approved by the customer\'s CMO (clinicians: 66.4%)'
        },
        {
          name: 'Prototype suite',
          delivered: 'Working prototypes built with Claude Code: patient app, doctor dashboard, auto-filled intake forms, one-click consent to share, an event log filled in a few taps or by voice, an onboarding hack to cut acquisition cost',
          value: 'CEO won over',
          result: 'A large HMO\'s CEO was hooked; the company set a new, safer direction'
        }
      ]
    },
    url: null,
    video: null,
    status: 'Head of Product · Confidential'
  },
  {
    id: 'plusplus',
    slug: 'cross-invasion',
    title: 'Cross Invasion',
    subtitle: 'Co-created with my son',
    description:
      'A fun arcade game I built with my son, made to be played on a phone. We keep developing it together.',
    tags: ['Game design', 'Multiplayer', 'Family project'],
    url: 'https://plusplusinvasion.vercel.app/?lang=en',
    builtWith: 'Claude Opus 5',
    build: [
      'My first game. The code was not the hard part; the gameplay was: hooking you from the first second to the end of a game, with progression and depth, while staying true to the game\'s idea. I played it a lot to tune it.',
      'The depth is largely there, including a Pokémon-style market of ships with unique abilities, and some parts still need work. The goal was to learn to build a game, and to feel the pain of it.'
    ],
    learned: [
      ['A simple game is the hardest product test.', 'Space Invaders-simple, no story to lean on: making it fun and making players come back is pure practice of hooks, activation and retention.'],
      ['The hardest part is coming back to it as if for the first time.', 'After hundreds of rounds you can no longer feel what a new player feels.']
    ],
    tip: 'Best on your phone, sound on. Play a few rounds, not just one. It starts simple and gets better wave after wave, as new stunts, bonuses and bosses come in.',
    video: null, // Add gameplay video here to catch attention!
    status: 'In development'
  },
  {
    id: 'ressentis',
    slug: 'ressentis',
    title: 'Ressentis',
    subtitle: 'Emotion tracker & journal',
    description:
      'It\'s not always easy to name what you feel. Ressentis helps you record your emotions, identify them correctly, work through difficult moments, and get recaps to understand your emotional patterns.',
    tags: ['AI', 'Mental health', 'Journaling'],
    url: 'https://ressentis.vercel.app/',
    builtWith: 'Claude Opus 5.5',
    build: [
      'I wanted to see whether I could build a lasting habit of logging feelings, and help myself put the right words on them. Pointing to exactly what I feel is sometimes hard.',
      'The best part was turning emotions into a map: placing each one in space as a vector, based on scientific papers about how emotions relate to each other. I learned a lot about emotions doing it.'
    ],
    learned: [
      ['Retention is the hard part, and learning about yourself is what makes it stick.', 'Stickiness was the main goal. I kept using it because it taught me a lot about myself.'],
      ['Seeing where you spend your time emotionally lets you act on it.', 'The map showed me the emotional space I tend to live in most, and that made it something I could act on.']
    ],
    video: null,
    status: 'Prototype'
  },
  {
    id: 'factuai',
    slug: 'factuai',
    title: 'FactuAI',
    subtitle: 'Fact-checking that teaches us to doubt, and to open our minds',
    description:
      'The goal is to beat fake news and bring facts back into public debate, at a speed and scale no human fact-checker can match. Most misleading claims aren\'t false. They\'re true in a frame chosen to mislead: a cherry-picked period, a percentage with no absolute number. FactuAI names the technique, asks you the question worth asking first, then shows the wider context. When values clash, it asks you to see the situation from the other side too. Several AI agents research, argue against each other and trace where a claim started; plain code, not the AI, scores the evidence.',
    tags: ['Multi-agent AI', 'Misinformation', 'Browser extension'],
    url: null,
    builtWith: 'Claude Opus 5.5',
    build: [
      'The goal was to build a trusted zone on the internet, and to learn about evals along the way. It is also my first browser extension.',
      'It is a very hard problem. Information is rarely simply right or wrong, and not every sentence can be checked. The first results were good, but the cost of running it made me stop, and the architecture is not the right one yet: making it fast and scalable needs deeper thinking.'
    ],
    learned: [
      ['Truth is rarely a yes or a no.', 'Most claims sit between right and wrong, and many cannot be checked at all; the product has to say so honestly.'],
      ['Cost is part of the design.', 'Good results were not enough: what each check costs decides whether the architecture can scale.'],
      ['Harnessing AI was the real goal, and I got there.', 'Several agents working together, with plain code scoring their work, taught me how to make AI reliable rather than just impressive.']
    ],
    video: null,
    status: 'Paused'
  },
  {
    id: 'winecard',
    slug: 'winecard-selector',
    title: 'WineCard Selector',
    subtitle: 'Your pocket sommelier',
    description:
      'A restaurant wine list gives you names, vintages and prices, but not what you need to choose. Photograph the list or a bottle and get the information that helps you decide.',
    tags: ['Computer vision', 'Web scraping', 'API integration'],
    url: 'https://winecardselctor.vercel.app',
    builtWith: 'Gemini 3',
    build: [
      'In restaurants I kept watching my friends look up wine after wine to find the best deal, or the best match for the meal. So I built a fix, for fun.',
      'It reads the wine list with OCR, then an LLM extracts each wine. I never ran it against a benchmark, but I checked it by eye on more than 30 wine lists and the extraction was never wrong. It runs on my own Claude API account, so I later added a paywall: anyone can use their own API key, or pay for the service.'
    ],
    learned: [
      ['Reading a messy wine list is now the easy part.', 'OCR plus an LLM got every wine right on every list I checked.'],
      ['The structure is what makes the agent useful.', 'The hard part was the web research: it brings back information that has to be synthesized and stored in a structure you can retrieve from. That structure is what lets the agent do a decent job of filling it in.']
    ],
    video: null,
    status: 'Live beta'
  },
  {
    id: 'lumi',
    slug: 'lumi',
    title: 'Lumi',
    subtitle: 'Ikigai coach',
    description:
      'Someone a bit lost in his life and career asked me to help him find his ikigai, the Japanese idea of a reason for being. Lumi is a coach that works through it with you: what you love, what you\'re good at, what the world needs and what you can be paid for.',
    tags: ['AI coach', 'Self-discovery'],
    url: 'https://ikig.vercel.app/',
    builtWith: 'Gemini 3',
    build: [
      'I based it on scientific work on what ikigai means, and on its symbols. The hard part was speech-to-text on a phone: sampling rate, background noise and more, and finding the right settings took ages. Gemini 3 then turns everything you said into a wise answer, and honestly, LLMs are remarkably good at that.',
      'It was my first system prompt and my first LLM harness: after giving your ikigai and a structured summary, the master becomes a chatbot that knows your story, with every chatbot guardrail and the voice of a sensei.'
    ],
    learned: [
      ['Voice input was harder than the AI.', 'Clean speech-to-text on a phone took longer to get right than good answers from the model.'],
      ['A harness turns a model into a character.', 'A system prompt, a clear structure and guardrails made the model a sensei, not a generic chatbot.']
    ],
    video: null,
    status: 'Prototype'
  },
  {
    id: 'missionmot',
    slug: 'missionmot',
    title: 'MissionMot',
    subtitle: 'Social dinner game',
    description:
      'A dinner-party game. Each player gets a character and a rare word, and has to get the others to say it.',
    tags: ['Game design', 'Social', 'Real-time'],
    url: 'https://missionmot.vercel.app/?lang=en',
    builtWith: 'Gemini 3',
    build: [
      'One of the first things I built, just to have fun with friends at the table. They came up with the game; I turned it into an app.',
      'A deliberately simple game. It was practice: a way to get my hands on building with AI before VitalEat.'
    ],
    video: null,
    status: 'Live'
  }
];

// The health start-up was a Head of Product role, not a side project: it has its own homepage section
// and is left out of the AI prototype lists. Its page stays at /ai-apps/connected-health-platform.
export const PRODUCT_SLUG = 'connected-health-platform';
export const productRole = apps.find((a) => a.slug === PRODUCT_SLUG);
export const prototypes = apps.filter((a) => a.slug !== PRODUCT_SLUG);
