export type LandingReadingItemCopy = {
  title: string;
  description: string;
};

export type CosmicToolIcon = "sparkles" | "sun" | "heart" | "grid";

export type LandingMessages = {
  hero: {
    badge: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    ctaFree: string;
    ctaHoroscope: string;
  };
  readingsSection: {
    badge: string;
    title: string;
    subtitle: string;
    exploreAll: string;
    advancedGate: {
      title: string;
      description: string;
      ctaLabel: string;
      ctaHref: string;
    };
  };
  readingCategories: Record<
    string,
    { title: string; items: Record<string, LandingReadingItemCopy> }
  >;
  stats: { value: string; label: string }[];
  cosmicTools: { icon: CosmicToolIcon; title: string; body: string }[];
  cosmicToolsLink: string;
  howItWorks: { title: string; body: string }[];
  smarterSteps: { n: string; title: string; body: string }[];
  faq: { q: string; a: string }[];
  cta: {
    titlePrefix: string;
    titleAccent: string;
    body: string;
    button: string;
    note: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    legal: string[];
    columns: { title: string; links: string[] }[];
    githubLabel: string;
    xLabel: string;
  };
  cosmicToolsSection: {
    eyebrow: string;
    title: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
  };
  howItWorksSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepLabel: string;
  };
  smarterSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  faqSection: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
  };
  pricingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    billingMonthly: string;
    billingAnnual: string;
    compareTitle: string;
  };
  catalog: {
    horoscope: { eyebrow: string; title: string; description: string; ariaTopic: string };
    numerology: { eyebrow: string; title: string; description: string; ariaTopic: string };
    astrology: { eyebrow: string; title: string; description: string; ariaTopic: string };
    runes: { eyebrow: string; title: string; description: string; ariaTopic: string };
    practiceCta: { title: string; description: string; button: string };
    practiceCtaNumerology: { title: string; description: string };
    practiceCtaAstrology: { title: string; description: string };
    practiceCtaRunes: { title: string; description: string };
  };
  practicePicker: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    close: string;
    closeDialog: string;
    popular: string;
    comingSoonDesktop: string;
    start: string;
    soon: string;
    pickPractice: string;
    ready: string;
    footerSoon: string;
  };
};