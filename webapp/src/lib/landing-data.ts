import { ASSETS } from "@/lib/assets";

export type ReadingItem = {
  slug: string;
  title: string;
  description: string;
  thumb: string;
  href: string;
};

export type ReadingCategory = {
  categoryKey: string;
  tier: "basic" | "advanced";
  title: string;
  count: number;
  items: ReadingItem[];
};

const thumb = (name: string, ext: "webp" | "jpg" = "webp") =>
  ASSETS.tarot.scenarioThumb(name, ext);

export const readingCategories: ReadingCategory[] = [
  {
    categoryKey: "core",
    tier: "basic",
    title: "Core readings",
    count: 3,
    items: [
      {
        slug: "general",
        title: "General Reading",
        description: "Open guidance for any question",
        thumb: thumb("general"),
        href: "/reading/general",
      },
      {
        slug: "yes-no",
        title: "Yes / No",
        description: "A direct, calibrated answer",
        thumb: thumb("yes-no"),
        href: "/reading/yes-no",
      },
      {
        slug: "celtic-cross",
        title: "Celtic Cross",
        description: "The deep, ten-card classic",
        thumb: thumb("celtic-cross"),
        href: "/reading/celtic-cross",
      },
    ],
  },
  {
    categoryKey: "love",
    tier: "advanced",
    title: "Love & relationships",
    count: 4,
    items: [
      {
        slug: "love-feelings",
        title: "Their Feelings",
        description: "What they feel and may do next",
        thumb: thumb("love-feelings"),
        href: "/reading/love-feelings",
      },
      {
        slug: "love-connection",
        title: "Relationship Insight",
        description: "The bond, its strengths and tensions",
        thumb: thumb("love-connection"),
        href: "/reading/love-connection",
      },
      {
        slug: "love-future",
        title: "Love Future",
        description: "Where the connection is heading",
        thumb: thumb("love-future"),
        href: "/reading/love-future",
      },
      {
        slug: "love-reconciliation",
        title: "Reconciliation",
        description: "Honest odds of reconnecting",
        thumb: thumb("love-reconciliation"),
        href: "/reading/love-reconciliation",
      },
    ],
  },
  {
    categoryKey: "fortune",
    tier: "advanced",
    title: "Fortune & timing",
    count: 5,
    items: [
      {
        slug: "daily",
        title: "Daily Tarot",
        description: "One card for today",
        thumb: thumb("daily"),
        href: "/reading/daily",
      },
      {
        slug: "monthly",
        title: "Monthly Tarot",
        description: "Three or five cards for the month ahead",
        thumb: thumb("monthly"),
        href: "/reading/monthly",
      },
      {
        slug: "seasonal",
        title: "Seasonal Tarot",
        description: "Guidance for the season ahead",
        thumb: thumb("seasonal"),
        href: "/reading/seasonal",
      },
      {
        slug: "year-ahead",
        title: "Year Ahead",
        description: "A card for every month",
        thumb: thumb("year-ahead"),
        href: "/reading/year-ahead",
      },
      {
        slug: "yearly",
        title: "Yearly Tarot",
        description: "A twelve-area life wheel for the year",
        thumb: thumb("yearly", "webp"),
        href: "/reading/yearly",
      },
    ],
  },
  {
    categoryKey: "decisions",
    tier: "advanced",
    title: "Decisions",
    count: 1,
    items: [
      {
        slug: "options",
        title: "Options",
        description: "Compare paths without losing agency",
        thumb: thumb("options", "jpg"),
        href: "/reading/options",
      },
    ],
  },
];

/** Мобильный compare-preview в #pricing (annual, как на aitarot.pro). */
export type PricingCompareCell = "check" | "dash" | string;

export type PricingCompareRow =
  | { kind: "section"; label: string }
  | {
      kind: "feature";
      label: string;
      free: PricingCompareCell;
      plus: PricingCompareCell;
      pro: PricingCompareCell;
    };

/** Desktop compare table — порядок и тексты с aitarot.pro (#pricing, annual). */
export const pricingCompareTable: PricingCompareRow[] = [
  { kind: "section", label: "AI tarot readings" },
  {
    kind: "feature",
    label: "AI tarot readings",
    free: "Shared across all Arkana scenarios · 1 total per account",
    plus: "Unlimited",
    pro: "Unlimited",
  },
  {
    kind: "feature",
    label: "General readings",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Yes / No readings",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Love readings",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Daily, monthly & yearly readings",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Decision readings",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Celtic Cross",
    free: "check",
    plus: "check",
    pro: "check",
  },
  { kind: "section", label: "Free instant tools" },
  {
    kind: "feature",
    label: "Draw Cards",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Birth Card",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Oracle Cards",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Daily Intention",
    free: "check",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Tarot Healing",
    free: "check",
    plus: "check",
    pro: "check",
  },
  { kind: "section", label: "Astrology & account" },
  {
    kind: "feature",
    label: "Daily horoscope",
    free: "Shared daily reading",
    plus: "Shared daily reading",
    pro: "Shared daily reading",
  },
  {
    kind: "feature",
    label: "Basic birth chart",
    free: "1 total per account",
    plus: "Unlimited",
    pro: "Unlimited",
  },
  {
    kind: "feature",
    label: "Full birth chart",
    free: "dash",
    plus: "dash",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Compatibility readings",
    free: "dash",
    plus: "3/month",
    pro: "Unlimited",
  },
  {
    kind: "feature",
    label: "Chat with Luna & Seren",
    free: "Luna and Seren share 2 AI chat messages total per account",
    plus: "Luna and Seren share 30 AI chat messages/month",
    pro: "Unlimited",
  },
  {
    kind: "feature",
    label: "Tarot reading history",
    free: "dash",
    plus: "check",
    pro: "check",
  },
  {
    kind: "feature",
    label: "Ad-free experience",
    free: "dash",
    plus: "check",
    pro: "check",
  },
];

export const mobilePricingCompareRows = [
  {
    label: "AI tarot readings",
    detail: "Unlimited → Unlimited",
  },
  {
    label: "Chat with Luna & Seren",
    detail: "Luna and Seren share 30 AI chat messages/month → Unlimited",
  },
  {
    label: "Full birth chart",
    detail: "pro-only",
  },
  {
    label: "Compatibility readings",
    detail: "3/month → Unlimited",
  },
  {
    label: "Tarot reading history",
    detail: "plus-pro",
  },
] as const;

export const stats = [
  { value: "78", label: "Tarot Cards" },
  { value: "12", label: "Zodiac Signs" },
  { value: "AI", label: "Powered" },
  { value: "24/7", label: "Available" },
];

export const cosmicTools = [
  {
    title: "Interactive Tarot Reading",
    icon: "sparkles" as const,
    body: "78-card AI readings that decode your deepest questions. Select cards, watch them flip in 3D, and receive personalized interpretations.",
  },
  {
    title: "Daily Horoscope",
    icon: "sun" as const,
    body: "Personalized for your full birth chart, not just your sun sign. Deep readings with love, career, and finance scores.",
  },
  {
    title: "Love Compatibility",
    icon: "heart" as const,
    body: "Discover your cosmic match with synastry analysis. Score emotional, passion, communication, and stability connections.",
  },
  {
    title: "Destiny Matrix",
    icon: "grid" as const,
    body: "Create a free nine-position chart from your birth date. Explore its reflections, print a worksheet or choose optional AI chat.",
  },
];

export const howItWorks = [
  {
    title: "Choose a reading or free tool",
    body: "Select a tarot scenario for love, decisions, timing, or daily guidance — or use a free browser tool like Draw Cards, Oracle Card, or Birth Card.",
  },
  {
    title: "Ask your question and draw cards",
    body: "Type your question, name your options, or set your intention. Then draw the cards from a shuffled deck.",
  },
  {
    title: "Stream your AI interpretation",
    body: "Watch the interpretation arrive in a stream, grounded in your question, the card positions, and their orientations.",
  },
];

export const smarterSteps = [
  {
    n: "01",
    title: "Start with your real question",
    body: "Your topic and chosen spread give the reading useful context instead of a generic, one-size-fits-all answer.",
  },
  {
    n: "02",
    title: "Choose from all 78 tarot cards",
    body: "Draw from the complete deck for one-card clarity or a connected three-card story.",
  },
  {
    n: "03",
    title: "Receive one connected interpretation",
    body: "The AI considers each card, its position, and the full spread to explain the bigger pattern clearly.",
  },
];

export const faqItems = [
  {
    q: "How accurate are AI tarot readings?",
    a: "Tarot is a reflection tool, not a prediction engine. The AI interprets traditional card meanings in the context of your question, but it cannot know the future or replace your own judgment. Use the reading as a prompt for reflection, not a guarantee.",
  },
  {
    q: "What is free and what uses my allowance?",
    a: "Hands-on tools like Draw Cards, Oracle Card, Birth Card, and Daily Intention are free to use. New accounts receive 1 free Arkana reading in total, shared across all scenarios; they do not reset daily.",
  },
  {
    q: "Do I need an account?",
    a: "No account is needed for browser-local tools. To use AI-guided readings and save history, sign in and verify your email so your allowance can be counted fairly.",
  },
  {
    q: "Is my data private?",
    a: "Account-linked history is protected by access controls and secure transport. We share only the data needed by trusted providers to deliver AI responses or billing. You can clear supported history or request account deletion.",
  },
  {
    q: "Which languages are supported?",
    a: "AI readings and chat respond in the language you select. Switching languages changes the reply language without splitting your Luna or Seren conversation history.",
  },
  {
    q: "Do the free account allowances reset?",
    a: "No. A free account receives 1 Arkana reading, 1 basic birth chart, and 2 AI chat messages in total. Luna and Seren share the same 2-message chat allowance. Browser-local tools remain available without consuming these AI allowances.",
  },
  {
    q: "How are Luna and Seren different?",
    a: "Luna is an astrology companion that can use your chart context. Seren is a card-grounded Tarot companion for reflective follow-up. Each companion has its own conversation history, which stays connected when you switch languages.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Yes. Cancel anytime with one click from your billing page. You keep access until the end of your current billing period. No hidden fees.",
  },
];

export const footerColumns = [
  {
    title: "Tarot readings",
    links: [
      "General Reading",
      "Yes / No",
      "Their Feelings",
      "Options",
      "Celtic Cross",
    ],
  },
  {
    title: "More readings",
    links: [
      "Daily Tarot",
      "Monthly Tarot",
      "Seasonal Tarot",
      "Year Ahead",
      "Yearly Tarot",
    ],
  },
  {
    title: "Free tools",
    links: [
      "Draw Cards",
      "Oracle Card",
      "Daily Intention",
      "Tarot Healing",
      "Chat with Seren",
      "Birth Card",
      "AI Daily Horoscope",
      "Birth Chart",
      "Zodiac Compatibility",
      "Destiny Matrix",
    ],
  },
  {
    title: "Explore",
    links: [
      "All tarot readings",
      "Chat",
      "Pricing",
      "Blog",
      "About",
      "ComicStory AI",
    ],
  },
];