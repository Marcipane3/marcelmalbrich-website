/**
 * Content for the Citchen case study page (/projects/citchen).
 *
 * Source: the Citchen showcase brief (docs/showcase/STORY.md in the Citchen repo).
 * This file holds content only — the layout lives in app/projects/citchen/page.tsx
 * and the small components it uses.
 *
 * Numbers that go stale are collected in `proof` and `heroStats` with an "as of"
 * date. Refresh them before each publish (see the brief's refresh checklist).
 */

export type Stat = {
  value: string;
  label: string;
};

/** One line in the "watch it build" re-enactment. */
export type ChatLine = {
  from: "me" | "ai";
  text: string;
  /** Optional chip shown under an AI reply: what changed in the app. */
  shipped?: string;
};

export type ChatScene = {
  id: string;
  /** Tab label. */
  label: string;
  /** "voice" shows a record button and mic badges; "typed" shows a text field. */
  mode: "voice" | "typed";
  /** One sentence of context shown above the conversation. */
  context: string;
  lines: ChatLine[];
};

export type PipelineStep = {
  /** Who does this step. "me" steps are highlighted. */
  who: "me" | "agent" | "ci";
  whoLabel: string;
  title: string;
  text: string;
};

export type Learning = {
  title: string;
  text: string;
};

export const meta = {
  title: "Citchen case study — Marcel Malbrich",
  description:
    "How I built Citchen, a cookbook app I use every week, with AI — and run it through a governed pipeline of agents, with me as product owner and the only person who can release.",
};

export const hero = {
  eyebrow: "Case study · Citchen",
  headline: "A cookbook app I use every week —",
  headlineAccent: "built with AI, run like a product.",
  intro:
    "I’m an industrial engineer and business process analyst, not a developer. AI writes Citchen’s code. What makes it work is the operating model around it: decisions on paper, a checkable “done”, independent review, a human release gate — and memory kept in the repo, not in a chat.",
  primaryCta: { href: "https://marcipane3.github.io/Citchen/v2/", label: "Try the app" },
  secondaryCta: { href: "/contact", label: "Let’s talk" },
};

export const heroStats: Stat[] = [
  { value: "2 evenings + a weekend", label: "to build the first version" },
  { value: "2× a week", label: "I use the shopping list — for real shopping" },
  { value: "15 cents", label: "for 25 AI requests, as reported by the app (Nov 2026)" },
];

export const origin = {
  eyebrow: "How it started",
  title: "From a Markdown export to an app",
  steps: [
    "I was writing recipes with Claude, the normal way — and they were great.",
    "I wanted to save and reuse them, so I asked for an export. I got Markdown, which was no use at all in a kitchen.",
    "So in May 2026 I went all in: started a project, put it on GitHub and learned how to work with it.",
    "The first version took two evenings and a weekend. Rapid prototyping — and fun. It was simply what I already had in the chat, as an app: the cookbook, a cooking mode and the shopping list, which turned out to be the best feature.",
    "The next big step was AI inside the app. Taking a photo of a recipe and having it rebuilt as a recipe card was the moment of magic.",
  ],
  closing:
    "It’s built for me: I have a problem, I want to solve it, and I want the solution to be useful — and a little bit cool.",
};

export const product = {
  eyebrow: "The product, honestly",
  title: "What Citchen does",
  intro:
    "An offline-first app you install from the browser. Your data lives in your own Google Drive, and the AI runs on your own API key — so nobody pays for anyone else, and no server holds your recipes. A small backend exists only for sharing with friends.",
  features: [
    "About 105 base recipes — my favourite is the shakshuka",
    "Cooking mode, step by step",
    "Shopping list sorted by supermarket aisle",
    "Weekly planner and pantry stock",
    "AI capture from a photo or a link",
    "Macros — added after friends asked for them",
    "Four languages: German, English, Spanish, Danish",
  ],
  /** App screenshots shown under the feature list (files in main/public/citchen/). */
  screens: [
    { src: "/citchen/shopping-list.jpg", width: 652, height: 792, caption: "Shopping list, sorted by aisle", alt: "Citchen shopping list with items grouped by supermarket section and buttons to connect Google Drive or share a friends link" },
    { src: "/citchen/cookbook.jpg", width: 642, height: 892, caption: "The cookbook — 105 recipes", alt: "Citchen cookbook screen listing recipes such as pizza dough, vinaigrette and tahini dressing, with filter chips" },
    { src: "/citchen/ai-assistant.jpg", width: 660, height: 907, caption: "The AI assistant", alt: "Citchen AI assistant suggesting recipes such as Imam Bayildi and chickpea and spinach stew, with a chat box at the bottom" },
  ],
  usage: {
    title: "How I really use it",
    text: "The shopping list, twice a week, for real shopping — it beats random lists and paper. The AI is my favourite part: mostly I let it generate a recipe, skim the result and cook it in my own, free style.",
  },
  honesty:
    "Used today by me and one friend. There are no user quotes yet — and none are invented.",
  status:
    "Live now as a web app. A Google Play release is planned after launch (target: 30 April 2027).",
};

export const buildReplay = {
  eyebrow: "Watch it build",
  title: "How a feature gets made: I talk, the AI builds",
  intro:
    "Two real moments from my own use. I don’t remember my exact words, so these are re-enactments — the sequence is real, the wording is reconstructed.",
  label: "Re-enactment",
  scenes: [
    {
      id: "planner",
      label: "Planner → leftovers → list",
      mode: "voice",
      context:
        "Prototyping phase. I plan the week and shop once a week — and I built this part by talking to the AI.",
      lines: [
        { from: "me", text: "I plan my week and shop once a week. Can Citchen get a weekly planner?" },
        { from: "ai", text: "Yes — a week view where you put recipes on days. I’ll build it.", shipped: "Weekly planner" },
        { from: "me", text: "I almost always have leftovers. The planner should know that." },
        { from: "ai", text: "Got it: you can mark a meal as leftovers, so you don’t plan a second dinner for it.", shipped: "Leftovers in the planner" },
        { from: "me", text: "And everything for the week should go straight onto the shopping list." },
        { from: "ai", text: "Done — one tap puts the week’s ingredients on the list, sorted by supermarket aisle.", shipped: "Planner → shopping list" },
      ],
    },
    {
      id: "naan",
      label: "A naan, refined",
      mode: "typed",
      context: "Today. For generating recipes I mostly type.",
      lines: [
        { from: "me", text: "I’m making a curry and I’m missing a naan. Can you give me a recipe?" },
        { from: "ai", text: "Here’s a quick pan naan with flour, yogurt and a little yeast.", shipped: "New recipe card: Naan" },
        { from: "me", text: "I’ve had it in restaurants — how do I do it right?" },
        { from: "ai", text: "Roll it thin, use a very hot pan, and brush it with garlic butter straight away." },
        { from: "me", text: "I only have baking powder." },
        { from: "ai", text: "No problem — swap the yeast for baking powder and skip the rising time.", shipped: "Recipe updated" },
      ],
    },
  ] satisfies ChatScene[],
};

export const costs = {
  eyebrow: "What it costs",
  title: "Using AI is cheap. Building is where the cost is.",
  items: [
    { value: "≈ 0.6 cent", label: "per AI request in the app — 25 requests cost 15 euro cents" },
    { value: "≈ $9–10", label: "per week for building with agents (API-equivalent, first two weeks)" },
    { value: "2–3 hours", label: "of my own time per week" },
  ] satisfies Stat[],
  message:
    "AI in a normal app, for a normal person, is cheap. The expensive part is the building — and that is exactly what a good operating model keeps under control.",
  footnote:
    "Estimates and app-reported figures, not invoices. Usage costs come from the app’s own usage panel.",
};

export const operatingModel = {
  eyebrow: "The operating model",
  title: "A governed pipeline of agents — with me at the gate",
  intro:
    "Citchen runs like a small product team, except the team members are AI agents. Each one has a single job, and none of them can release.",
  steps: [
    {
      who: "me",
      whoLabel: "Me + AI",
      title: "Roadmap",
      text: "The strategy. Ideas are refined into issues with status labels — the work queue.",
    },
    {
      who: "me",
      whoLabel: "Me",
      title: "Promote to “planned”",
      text: "I decide what gets built next.",
    },
    {
      who: "agent",
      whoLabel: "Builder agent",
      title: "Nightly build",
      text: "One issue per night, test-first: the test is written before the code.",
    },
    {
      who: "ci",
      whoLabel: "Automated checks",
      title: "Pull request",
      text: "Unit tests, end-to-end tests and policy checks must pass.",
    },
    {
      who: "agent",
      whoLabel: "Reviewer agents",
      title: "Independent review",
      text: "A separate agent reviews the change. The builder never merges; the reviewer never writes code.",
    },
    {
      who: "agent",
      whoLabel: "Guard agents",
      title: "Release prep",
      text: "Every Wednesday and Saturday, guard agents check the release and say GO or NO-GO.",
    },
    {
      who: "me",
      whoLabel: "Me",
      title: "Release",
      text: "I merge the release and test it on a real phone. Only then is it live.",
    },
  ] satisfies PipelineStep[],
  myJobs: {
    title: "My three jobs",
    items: [
      "Promote ideas to “planned”.",
      "Answer the agents’ questions — replying “ok” accepts the suggested default.",
      "Merge the release and test it on a real phone.",
    ],
  },
  guardrails: {
    title: "Guardrails, in plain words",
    items: [
      "Agents can’t touch the deploy setup, their own instructions or the database.",
      "Nothing reaches production without my merge.",
      "A release freeze while a release is waiting.",
      "Limits on parallel work and on review rounds.",
      "The AI’s memory lives in the repo — rules file, roadmap, decision records — not in a chat.",
    ],
  },
};

export const learnings = {
  eyebrow: "What I learned",
  title: "Lessons I’m taking into the next project",
  intro: "Governance first, then how AI works, then the personal side.",
  items: [
    {
      title: "Roast my assumptions in the roadmap phase",
      text: "The hardest phase, and the strongest lesson. When my answers weren’t mature enough, the AI didn’t push back enough — and things got built in the wrong direction. I added features I never use. Next time I’ll ask it to challenge me: what do I really want, is it feasible, does it make sense for other people?",
    },
    {
      title: "When the AI did push back, it helped",
      text: "On the database setup it reminded me: “but earlier you decided something else.” Its memory of my earlier decisions mattered.",
    },
    {
      title: "Build fast — and know you’ll rebuild properly",
      text: "Fast prototyping gets you a first version in a weekend. Building it properly is a second, different job.",
    },
    {
      title: "Make “done” checkable",
      text: "Every change is proven by a test that fails without it, so I don’t have to take the AI’s word for it. Definitions of ready and done are the backbone.",
    },
    {
      title: "A second pair of eyes",
      text: "Specialist reviewer agents plus a human release gate. One small report — “ginger appears on my shopping list by itself” — led to the root cause and to three more serious data-loss paths nobody had reported. The release gate once stopped a real release because of a data bug.",
    },
    {
      title: "Enforce rules in the system, not in the prompt",
      text: "A prompt can be ignored. A required check cannot.",
    },
    {
      title: "Treat the pipeline as a product",
      text: "It stalled when a tool image changed, and when an answered question lost its label. The fixes: queue limits, a sweeper step, and telling infrastructure failures apart from real ones.",
    },
    {
      title: "I decide, the AI writes",
      text: "My role moved from writing to deciding. In the evenings I stay on top of things and give input in small slices — 2–3 hours a week, without writing code.",
    },
  ] satisfies Learning[],
};

/** Quiet proof line — not a headline. Refresh before publishing. */
export const proof = {
  asOf: "28 Nov 2026",
  items: ["Version 2.20 live", "718 automated tests", "89 pull requests"],
};

export const credits = {
  title: "Thanks",
  items: [
    "My brother Henrik Malbrich, who works at Google — for the advice to build fast and keep going.",
    "My friends Luis Pischel and Felix Kontowski — for suggesting and driving the macros feature, and for loving the app.",
  ],
  /** PLACEHOLDER wording — Henrik will replace it with his own sentence. */
  quote: {
    text: "Get the first version out fast, then keep going. You learn more from a working app than from a perfect plan.",
    author: "Henrik Malbrich, works at Google",
  },
};

export const cta = {
  headline: "Your team has a messy way of working and wants to",
  headlineAccent: "try AI properly?",
  text: "I can help you set up the way of working around it — and build the first version.",
  primary: { href: "/contact", label: "Let’s talk" },
  secondary: { href: "https://marcipane3.github.io/Citchen/v2/", label: "Try Citchen" },
};
