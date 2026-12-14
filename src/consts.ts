/**
 * Single source of truth for identity, metadata and social links.
 *
 * Anything that appears in the <head>, in structured data, in the RSS feed or
 * in the footer reads from here, so there is one place to change a handle, a
 * headline or the canonical origin.
 */

/** Canonical origin. Must match `site` in astro.config.mjs (no trailing slash). */
export const SITE_URL = "https://www.asgerami.com";

export const NAME = "Amir Aman";
export const SHORT_NAME = "Amir";
export const ROLE = "Software Engineer";

/** Used as the homepage <title> and the og:site_name. */
export const SITE_TITLE = `${NAME} | ${ROLE}`;

/**
 * Default meta description. Every page should pass its own; this is the
 * homepage's and the last-resort fallback.
 */
export const SITE_DESCRIPTION =
  "Amir Aman is a software engineer in Ethiopia who designs and builds custom software for people and companies: web platforms, Android apps, backends, integrations and AI automation. Services, selected work, client builds and writing.";

export const EMAIL = "amiraman467@gmail.com";

/** Shown in the bento clock card and the footer clock. */
export const LOCATION = "Ethiopia";
/** ISO 3166-1 alpha-2, for schema.org PostalAddress. */
export const COUNTRY_CODE = "ET";
export const TIMEZONE = "Africa/Addis_Ababa";
export const TIMEZONE_LABEL = "GMT+3";

/**
 * Point this at a hosted PDF (e.g. "/amir-aman-cv.pdf" placed in `public/`)
 * and the CV button appears in the hero and the contact section. Left null,
 * nothing renders — no dead link.
 */
export const RESUME_URL: string | null = null;

/** Hero intro, after "I'm <name>". Shared by the homepage and /index.md. */
export const INTRO =
  ", a software engineer in Ethiopia. I help people and companies turn a problem into working software: a process stuck in spreadsheets, an app your customers keep asking for, two systems that won't talk, work a bot should be doing. I work out what's needed, design it, code it, ship it and keep it running.";

/** The homepage "Now" card, and the same list in /index.md. */
export const NOW = [
  { tag: "Founder", text: "Building Driftwatch, a breaking-change radar for third-party APIs." },
  { tag: "Clients", text: "Taking on projects: web platforms, apps, integrations and automation." },
  { tag: "Training", text: "Teaching Nimzo, my from-scratch chess engine, to play past 1000 Elo." },
];

/**
 * What I offer. Drives the homepage services grid, the Person's OfferCatalog
 * in structured data and the services list in /index.md. `proof` names
 * project slugs in src/content/projects; the long version is /services.
 */
export const SERVICES = [
  {
    id: "web",
    title: "Web platforms & dashboards",
    problem: "Your business runs on spreadsheets, group chats and memory.",
    summary:
      "Custom web apps that replace the manual process: bookings, ticketing, payments, inventories, admin panels and the dashboards that show what's actually happening.",
    includes: ["Next.js & React", "Payments (Chapa)", "Admin panels", "Real-time"],
    proof: ["iconnect", "eventsos", "checkflow"],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    problem: "Your customers or staff need it on their phone, even offline.",
    summary:
      "Android apps built with React Native and Expo that work on a bad connection, keep data on the device when they should, and are ready for the Play Store.",
    includes: ["React Native", "Offline-first", "Play Store release"],
    proof: ["hours-pay", "quadrille", "leash"],
  },
  {
    id: "backend",
    title: "Backends, APIs & integrations",
    problem: "Your systems don't talk to each other, or fall over under load.",
    summary:
      "APIs and services in Node.js, Python and Go on PostgreSQL. Payment gateways, Telegram and third-party APIs wired in properly: idempotent, queued and monitored.",
    includes: ["APIs", "Integrations", "Telegram bots", "PostgreSQL"],
    proof: ["mesob", "good-news-ethiopia", "driftwatch"],
  },
  {
    id: "ai",
    title: "AI & automation",
    problem: "Your team spends hours on work a machine could do.",
    summary:
      "Automations, bots and AI features that triage, sort, summarise and route, rules first so most of the work never needs a model and nothing gets invented. MCP servers so AI agents can use your product.",
    includes: ["LLM features", "Bots", "MCP servers", "Workflows"],
    proof: ["mesob", "revenant", "forge-zero"],
  },
  {
    id: "sites",
    title: "Websites that load fast",
    problem: "You need to be found and trusted online, on any connection.",
    summary:
      "Company and event sites that are quick on slow networks, easy to find on Google and easy for you to update, from a one-page microsite to a full design system.",
    includes: ["SEO", "Design systems", "Registration forms"],
    proof: ["hydramax", "visa-connect-ethiopia", "dhaqan-livestock-cooperative"],
  },
  {
    id: "rescue",
    title: "Fix, extend or rescue",
    problem: "You already have software that's slow, broken or half-finished.",
    summary:
      "I read the code, find what's actually wrong, fix what matters first and add the feature you've been waiting on, with tests and notes so the next person isn't lost.",
    includes: ["Code audits", "Performance", "New features", "Handover docs"],
    proof: [],
  },
] as const;

/** How a project runs, shown under the services grid and on /services. */
export const PROCESS = [
  { title: "Understand", text: "We talk about the problem, what it costs you today and what 'solved' looks like. No forms, no jargon." },
  { title: "Design", text: "I propose a solution, the scope and milestones. You see how it will work before any code is written." },
  { title: "Build", text: "Working software early and demos as it grows, so you can steer it while it's still cheap to change." },
  { title: "Ship & support", text: "I launch it, hand over the code and docs, and stay around for fixes and the next round of features." },
];

/** Feeds schema.org (alumniOf, worksFor) and /llms.txt. */
export const ALMA_MATER = "Adama Science and Technology University";
export const COMPANY = {
  name: "Driftwatch",
  url: "https://driftwatch.et/",
  description:
    "A consumer-side breaking-change radar for third-party APIs: it watches the OpenAPI specs a team depends on and reports what a vendor broke.",
};

export const SOCIALS = {
  github: "https://github.com/asgerami",
  linkedin: "https://www.linkedin.com/in/amiramaan/",
  x: "https://x.com/asgerami",
  telegram: "https://t.me/asgerami",
} as const;

/** Handle without the @, for twitter:creator. */
export const X_HANDLE = "@asgerami";

/** Fed to schema.org `knowsAbout` and used nowhere else. */
export const KNOWS_ABOUT = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Python",
  "Go",
  "Rust",
  "PostgreSQL",
  "Model Context Protocol",
  "Machine Learning",
  "Software Engineering",
];
