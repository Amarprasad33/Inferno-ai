// Copy and links for the v2 landing page. Edit words here, not in the components.

export const REPO_URL = "https://github.com/Amarprasad33/Inferno-ai";
export const DOCS_URL = `${REPO_URL}#readme`;
export const CHANGELOG_URL = `${REPO_URL}/commits/main`;
export const AUTHOR_URL = "https://amarmelo.com";

/**
 * Links used across the marketing pages. `section` points at a part of the landing page, so it works from
 * /about and /pricing too; external links open a new tab.
 */
export type LandingLink =
  | { label: string; kind: "route"; to: "/about" | "/pricing" }
  | { label: string; kind: "section"; hash: "product" | "models" | "byo-keys" }
  | { label: string; kind: "external"; href: string };

export const NAV_LINKS: LandingLink[] = [
  { label: "Product", kind: "section", hash: "product" },
  { label: "Docs", kind: "external", href: DOCS_URL },
  { label: "About", kind: "route", to: "/about" },
  { label: "Pricing", kind: "route", to: "/pricing" },
];

export const HERO = {
  badge: { label: "Public beta", version: "v1.0 is live" },
  title: "Branch your AI chats on an infinite canvas.",
  lede:
    "Every reply can become its own node. Connect nodes to pass context between them, and run GPT-5 and Llama side by side on your own API keys.",
  note: "Bring your own OpenAI or Groq key",
};

export const STRIP_MODELS = [
  "GPT 6.3 Astra",
  "Claude Opus 5.5",
  "Claude Fable 5.2",
  "Llama 4 Maverick",
  "Llama 4 Scout",
  "Llama 3.3 70B",
];

export const PROBLEMS = [
  {
    id: "linear",
    title: "The linear trap",
    body: "One thread means one path. To try an alternative you edit a message and lose the answer you already had.",
  },
  {
    id: "switching",
    title: "Context switching",
    body: "Comparing models means pasting the same prompt into a different app for each one, tab by tab.",
  },
  {
    id: "silos",
    title: "Siloed knowledge",
    body: "Good answers end up in separate chats that can’t see each other, so you explain everything again.",
  },
] as const;

export const FEATURE_MODELS = [
  { name: "GPT-5", provider: "openai" },
  { name: "GPT-4o", provider: "openai" },
  { name: "Llama 3.3 70B", provider: "groq" },
  { name: "GPT-OSS 120B", provider: "groq" },
];

export const SAMPLE_KEYS = [
  { name: "OPENAI_API_KEY", masked: "sk-••••••••3f9a" },
  { name: "GROQ_API_KEY", masked: "gsk_•••••••7c21" },
];

// Contact, Privacy and Terms are left out until those pages exist: a dead link is worse than none.
export const FOOTER_COLUMNS: { title: string; links: LandingLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", kind: "section", hash: "product" },
      { label: "Pricing", kind: "route", to: "/pricing" },
      { label: "Changelog", kind: "external", href: CHANGELOG_URL },
      { label: "Docs", kind: "external", href: DOCS_URL },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Getting started", kind: "external", href: DOCS_URL },
      { label: "Bring your own keys", kind: "section", hash: "byo-keys" },
      { label: "Supported models", kind: "section", hash: "models" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", kind: "route", to: "/about" },
      { label: "GitHub", kind: "external", href: REPO_URL },
    ],
  },
];
