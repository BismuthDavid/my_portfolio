export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "he";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type ProjectSlug = "pinukit" | "itstash" | "galshaket";

export type Project = {
  slug: ProjectSlug;
  name: string;
  url: string;
  status: string;
  statusTone: "live" | "pending";
  category: string;
  tagline: string;
  summary: string;
  stack: string[];
  highlights: string[];
  caseStudy: {
    problem: string;
    approach: string[];
    architecture: { layer: string; detail: string }[];
    security: string[];
    opsAngle: string;
    next: string;
  };
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { work: string; data: string; principles: string; journey: string; contact: string; skip: string; switchLang: string; switchLangLabel: string };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    lead: string;
    ctaWork: string;
    ctaCv: string;
    location: string;
    available: string;
    stats: { value: string; label: string }[];
    panel: { title: string; sim: string; forecast: string; actual: string; sla: string; centers: string; agents: string; queue: string; interval: string };
  };
  work: {
    kicker: string;
    title: string;
    lead: string;
    visit: string;
    caseStudy: string;
    projects: Project[];
  };
  data: {
    kicker: string;
    title: string;
    lead: string;
    items: { title: string; body: string; metric: string; metricLabel: string }[];
    tools: string;
  };
  principles: {
    kicker: string;
    title: string;
    items: { title: string; body: string; example: string }[];
  };
  stack: { title: string; groups: { name: string; items: string[] }[] };
  journey: {
    kicker: string;
    title: string;
    items: { period: string; role: string; org: string; body: string; tag: string }[];
    languages: string;
    languageList: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    unavailable: string;
    invalid: string;
    linkedin: string;
    cv: string;
    privacy: string;
  };
  caseStudy: {
    back: string;
    problem: string;
    approach: string;
    architecture: string;
    security: string;
    opsAngle: string;
    next: string;
    stack: string;
    visit: string;
    more: string;
  };
  footer: { built: string; rights: string };
};
