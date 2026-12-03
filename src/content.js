// Single source of truth for both the 3D world and the plain-HTML site.

export const PROFILE = {
  name: "Andrew Gomez",
  headline: "I build things end to end.",
  sub: "Four years shipping React and Node.js for a platform with 50,000+ users. Currently open to new roles.",
  linkedin: "https://www.linkedin.com/in/andrewgomez1992/",
  github: "https://github.com/andrewgomez1992",
  resume: "/Andrew_Gomez_Resume.pdf",
  bio: "Full stack engineer with four years shipping production features on a SaaS platform with 50,000+ users. I like owning a feature from the database to the pixel, and I care about clean, tested code that is easy for the next engineer to pick up.",
  learning:
    "Currently learning: building with Claude Code subagents and Three.js. This site is my practice project for both.",
  formAction: "https://getform.io/f/407b4886-1beb-4682-84ad-41ddf78303a0",
};

export const STACK = [
  ["languages", "JavaScript, TypeScript, SQL"],
  ["frontend", "React, Redux"],
  ["backend", "Node.js, NestJS, Express, microservices"],
  ["data", "MySQL, MongoDB, Redis, SQLite"],
  ["payments", "Recurly, Stripe"],
  ["quality", "Jest, Cypress, Git, AWS"],
];

export const NODES = [
  {
    id: "trail",
    label: "Trail",
    chip: "Trail",
    tagline: "Job search command center",
    kind: "icosa",
    pos: [7.2, 1.2, 0.6],
    description:
      "A full stack job tracker I built and use for my own search: drag-and-drop pipeline, daily goals, follow-up reminders, resume-to-posting match scores and interview prep. The live demo runs the real backend code in your browser on SQLite (WebAssembly).",
    stack: ["React 19", "Vite", "TanStack Query", "Express 5", "SQLite", "Zod"],
    links: [
      ["Live demo", "https://job-tracker-two-bay.vercel.app"],
      ["Code", "https://github.com/andrewgomez1992/job-tracker"],
    ],
    demo: "https://job-tracker-two-bay.vercel.app",
  },
  {
    id: "fieldvoice",
    label: "FieldVoice",
    chip: "FieldVoice",
    tagline: "AI voice reporting for field crews",
    kind: "octa",
    pos: [2.2, -0.8, 7.0],
    description:
      "A hands-free voice assistant that writes inspection reports for water-damage crews. Two interchangeable engines: live speech-to-speech over WebRTC, and a cheaper step-by-step wizard on AWS Polly. The OpenAI key never reaches the phone: the server mints short-lived credentials, and every session has a hard time cap.",
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "WebRTC",
      "OpenAI Realtime",
      "AWS Polly",
    ],
    links: [
      [
        "How it works",
        "https://github.com/andrewgomez1992/fieldvoice#two-engines-one-report",
      ],
      ["Code", "https://github.com/andrewgomez1992/fieldvoice"],
    ],
  },
  {
    id: "checkout",
    cmd: "thryv", // name shown in the terminal; "checkout" (the id) still works as an alias
    label: "Thryv",
    chip: "Thryv",
    tagline: "Checkout, billing and free trials",
    kind: "dodeca",
    pos: [-5.6, 1.8, 4.4],
    description:
      "Four years on the signup-to-paid path of Thryv's Marketing Center SaaS platform (50,000+ users): free trial, checkout, plan changes and Recurly billing, from Node.js microservices and SQL to the React flows customers use. Checkout and billing are the headline: I cut first-time checkout from 3 steps to a single “Confirm and Pay” and built a guardrail service that validates every plan change before it reaches the billing provider. Top author on 7 of 10 core billing files, and one of the team's primary code reviewers.",
    stack: ["Node.js", "React", "SQL", "Recurly", "Microservices"],
    links: [],
  },
  {
    id: "forge",
    label: "The Node Forge",
    chip: "Forge",
    tagline: "Three published NPM packages",
    kind: "knot",
    pos: [-6.4, -0.4, -3.6],
    description:
      "Three open-source TypeScript packages: Regex Simplifier, URL Shortener and Loader Kit. Each has a fully typed API, Jest coverage, CI with GitHub Actions and Docusaurus docs.",
    stack: ["TypeScript", "Jest", "GitHub Actions", "Redis", "Docusaurus"],
    links: [
      ["NPM", "https://www.npmjs.com/org/the-node-forge"],
      ["Code", "https://github.com/The-Node-Forge"],
    ],
  },
  {
    id: "vanish",
    label: "Vanish Candles",
    chip: "Vanish",
    tagline: "Full stack storefront",
    kind: "box",
    pos: [1.0, 1.0, -7.4],
    description:
      "A mobile-first e-commerce storefront with React, TypeScript and a NestJS back end. Cart and checkout run on Stripe payments with webhook handling (test mode).",
    stack: ["React", "TypeScript", "NestJS", "Stripe"],
    links: [
      ["Live demo", "https://vanish-candles.vercel.app/"],
      ["Code", "https://github.com/andrewgomez1992/vanish-candles"],
    ],
    demo: "https://vanish-candles.vercel.app/",
  },
];

export const TESTIMONIAL = {
  quote: "He is consistently reliable and knows his craft well.",
  who: "Thanh Ly, Fullstack Software Engineer, Thryv",
};

// ---------------------------------------------------------------------------
// Coding agents. Each entry maps to something real in this repo's .claude/ folder
// (or to the main Claude Code session). Keep this in sync with those files, and
// only list what you actually use. Tools, and the model where a file sets one, mirror
// the real files. Effort, permission mode and guardrail toggles are illustrative.
// ---------------------------------------------------------------------------
export const AGENTS = [
  {
    id: "scout",
    name: "Scout",
    role: "Explore & research",
    source: ".claude/agents/scout.md",
    blurb:
      "A read-only subagent that maps the codebase and answers “where does this happen?” before anything gets touched.",
    steps: [
      "Tools limited to Read, Grep and Glob. It cannot edit.",
      "Reports back with file paths and line numbers.",
      "Ends with a short plan for the main session.",
    ],
    defaults: {
      model: "balanced",
      effort: 3,
      perm: "plan",
      tools: { read: true, search: true, edit: false, bash: false, web: false },
      rules: { plan: true, small: false, tests: false, secrets: true },
    },
  },
  {
    id: "builder",
    name: "Builder",
    role: "Implement the plan",
    source: "main Claude Code session",
    blurb:
      "The main session: plan first, then small diffs that I read before they land.",
    steps: [
      "Plans first for anything that touches more than one file, per CLAUDE.md.",
      "Keeps diffs small and focused, guided by CLAUDE.md.",
      "Runs the build before it says it is done.",
    ],
    defaults: {
      model: "balanced",
      effort: 3,
      perm: "ask",
      tools: { read: true, search: true, edit: true, bash: true, web: false },
      rules: { plan: true, small: true, tests: false, secrets: true },
    },
  },
  {
    id: "reviewer",
    name: "Reviewer",
    role: "Second pair of eyes",
    source: ".claude/agents/reviewer.md",
    blurb:
      "A read-only subagent on Opus that reads the diff cold and reports bugs, risks and misleading copy.",
    steps: [
      "Tools limited to Read, Grep and Glob. It never edits.",
      "Checks accessibility, no-WebGL fallback and honest copy.",
      "Says what it checked if nothing is wrong.",
    ],
    defaults: {
      model: "deep",
      effort: 4,
      perm: "plan",
      tools: { read: true, search: true, edit: false, bash: false, web: false },
      rules: { plan: false, small: false, tests: false, secrets: true },
    },
  },
  {
    id: "tutor",
    name: "Tutor",
    role: "Explain & teach",
    source: ".claude/agents/tutor.md",
    blurb:
      "A read-only subagent that explains how this code works in plain English, so I understand a part of the repo before I change it.",
    steps: [
      "Tools limited to Read, Grep and Glob. It never edits.",
      "Opens with a plain-English summary, then walks through the flow with file names and line numbers.",
      "Flags the design decisions a reviewer would ask about, and ends with three questions it leaves unanswered.",
    ],
    defaults: {
      model: "balanced",
      effort: 2,
      perm: "plan",
      tools: { read: true, search: true, edit: false, bash: false, web: false },
      rules: { plan: false, small: false, tests: false, secrets: true },
    },
  },
  {
    id: "ops",
    name: "Ops",
    role: "Pre-flight checks",
    source: ".claude/skills/check/SKILL.md",
    blurb:
      "The /check skill: runs the build, summarizes the diff and flags risks before I commit.",
    steps: [
      "Only I can invoke it (/check).",
      "Pre-approved to run the build, git status and git diff without asking.",
      "Never commits or pushes.",
    ],
    defaults: {
      model: "balanced",
      effort: 2,
      perm: "ask",
      tools: { read: true, search: true, edit: false, bash: true, web: false },
      rules: { plan: false, small: false, tests: false, secrets: true },
    },
  },
];

// Sections open panels instead of flying to a project. Those with inScene: false are
// not drawn in the 3D world but still work from the nav, chip strip, terminal and hash links.
export const SECTIONS = [
  {
    id: "s-agents",
    label: "agents",
    chip: "AI agents",
    panel: "agents",
    kind: "ring",
    section: true,
    pos: [3.8, -1.6, 3.4],
  },
  {
    id: "s-about",
    inScene: false,
    label: "about",
    chip: "About",
    panel: "about",
    kind: "disc",
    section: true,
    pos: [-3.7, -1.4, -0.4],
  },
  {
    id: "s-contact",
    inScene: false,
    label: "contact",
    chip: "Contact",
    panel: "contact",
    kind: "beacon",
    section: true,
    pos: [0.6, -1.8, -4.3],
  },
];
