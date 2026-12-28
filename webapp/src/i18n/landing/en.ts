import type { LandingMessages } from "@/i18n/landing/types";

export const landingEn: LandingMessages = {
  hero: {
    badge: "Arkana, AI Horoscope & Astrology",
    titlePrefix: "Arkana & ",
    titleAccent: "AI Horoscope",
    subtitle:
      "Free AI tarot reading, personalized daily horoscope, birth chart insights, and zodiac compatibility in one mystical experience.",
    ctaFree: "Get Free Reading",
    ctaHoroscope: "View My Horoscope",
  },
  readingsSection: {
    badge: "Free personalized Arkana reading",
    title: "Choose your reading",
    subtitle:
      "Core spreads are open without sign-in or limits. Advanced scenarios below unlock with Plus or Pro.",
    exploreAll: "Explore all readings",
    advancedGate: {
      title: "Advanced readings",
      description:
        "Love, timing, decisions, and deeper spreads require a subscription. Core readings stay free.",
      ctaLabel: "View pricing",
      ctaHref: "/#pricing",
    },
  },
  readingCategories: {
    core: {
      title: "Core readings",
      items: {
        general: { title: "General Reading", description: "Open guidance for any question" },
        "yes-no": { title: "Yes / No", description: "A direct, calibrated answer" },
        "celtic-cross": { title: "Celtic Cross", description: "The deep, ten-card classic" },
      },
    },
    love: {
      title: "Love & relationships",
      items: {
        "love-feelings": { title: "Their Feelings", description: "What they feel and may do next" },
        "love-connection": {
          title: "Relationship Insight",
          description: "The bond, its strengths and tensions",
        },
        "love-future": { title: "Love Future", description: "Where the connection is heading" },
        "love-reconciliation": {
          title: "Reconciliation",
          description: "Honest odds of reconnecting",
        },
      },
    },
    fortune: {
      title: "Fortune & timing",
      items: {
        daily: { title: "Daily Tarot", description: "One card for today" },
        monthly: { title: "Monthly Tarot", description: "Three or five cards for the month ahead" },
        seasonal: { title: "Seasonal Tarot", description: "Guidance for the season ahead" },
        "year-ahead": { title: "Year Ahead", description: "A card for every month" },
        yearly: { title: "Yearly Tarot", description: "A twelve-area life wheel for the year" },
      },
    },
    decisions: {
      title: "Decisions",
      items: {
        options: { title: "Options", description: "Compare paths without losing agency" },
      },
    },
  },
  stats: [
    { value: "78", label: "Tarot Cards" },
    { value: "12", label: "Zodiac Signs" },
    { value: "AI", label: "Powered" },
    { value: "24/7", label: "Available" },
  ],
  cosmicTools: [
    {
      icon: "sparkles",
      title: "Interactive Tarot Reading",
      body: "78-card AI readings that decode your deepest questions. Select cards, watch them flip in 3D, and receive personalized interpretations.",
    },
    {
      icon: "sun",
      title: "Daily Horoscope",
      body: "Personalized for your full birth chart, not just your sun sign. Deep readings with love, career, and finance scores.",
    },
    {
      icon: "heart",
      title: "Love Compatibility",
      body: "Discover your cosmic match with synastry analysis. Score emotional, passion, communication, and stability connections.",
    },
    {
      icon: "grid",
      title: "Destiny Matrix",
      body: "Create a free nine-position chart from your birth date. Explore its reflections, print a worksheet or choose optional AI chat.",
    },
  ],
  howItWorks: [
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
  ],
  smarterSteps: [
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
  ],
  faq: [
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
      a: "Account-linked history is protected by access controls and secure transport. We share only the data needed by trusted providers to deliver AI responses or billing.",
    },
    {
      q: "Which languages are supported?",
      a: "AI readings and the interface support English and Russian. Switch languages with the toggle in the header.",
    },
    {
      q: "Do the free account allowances reset?",
      a: "No. A free account receives limited AI readings and chat messages in total. Browser-local tools remain available without consuming these allowances.",
    },
    {
      q: "Can I cancel my subscription?",
      a: "Yes. Cancel anytime from your billing page. You keep access until the end of your current billing period.",
    },
  ],
  cta: {
    titlePrefix: "Begin Your ",
    titleAccent: "Cosmic Journey",
    body: "The stars are waiting. Discover what the universe has written for you.",
    button: "Start Free Reading",
    note: "No credit card required · Free forever plan available",
  },
  footer: {
    tagline:
      "Arkana for free tarot reading, AI horoscope, birth chart insights, natal chart guidance, and zodiac compatibility in one place.",
    copyright: "© 2025 Arkana. For entertainment purposes only.",
    legal: [
      "Privacy Policy",
      "Refund Policy",
      "Content Safety Policy",
      "Terms of Service",
      "Disclaimer",
      "Delete account & data",
    ],
    githubLabel: "GitHub",
    xLabel: "X",
    columns: [
      {
        title: "Tarot readings",
        links: ["General Reading", "Yes / No", "Their Feelings", "Options", "Celtic Cross"],
      },
      {
        title: "More readings",
        links: ["Daily Tarot", "Monthly Tarot", "Seasonal Tarot", "Year Ahead", "Yearly Tarot"],
      },
      {
        title: "Free tools",
        links: ["Draw Cards", "Oracle Card", "Daily Intention", "Birth Chart", "Zodiac Compatibility"],
      },
      {
        title: "Explore",
        links: ["All tarot readings", "Pricing", "Blog", "About"],
      },
    ],
  },
  cosmicToolsSection: {
    eyebrow: "Cosmic toolkit",
    title: "Cosmic Tools",
    titleAccent: "Tools",
    titlePrefix: "Cosmic ",
    subtitle: "Everything you need to navigate the stars.",
  },
  cosmicToolsLink: "Destiny Matrix →",
  howItWorksSection: {
    eyebrow: "How it works",
    title: "How It Works",
    subtitle:
      "Choose a reading, ask your question, draw cards, and stream your interpretation.",
    stepLabel: "STEP",
  },
  smarterSection: {
    eyebrow: "Smarter readings",
    title: "A Smarter Way to Explore Tarot AI",
    subtitle:
      "Tarot AI combines traditional 78-card symbolism with clear, question-led interpretation. Start a free AI tarot reading online for love, career, decisions, or a general check-in.",
  },
  faqSection: {
    eyebrow: "FAQ",
    titlePrefix: "Frequently Asked ",
    titleAccent: "Questions",
    subtitle: "How readings work, what is free, and how your data is handled.",
  },
  pricingSection: {
    eyebrow: "Pricing",
    title: "Choose your path",
    subtitle: "Free tier to start. Upgrade when you want more depth and history.",
    billingMonthly: "Monthly",
    billingAnnual: "Annual",
    compareTitle: "Compare plans",
  },
  catalog: {
    horoscope: {
      eyebrow: "Lunar cycle",
      title: "Chinese Zodiac",
      description:
        "The twelve animal signs of the Chinese calendar. Flip a card to see a stylized star pattern—artistic, not a formal astronomical chart.",
      ariaTopic: "Chinese zodiac",
    },
    numerology: {
      eyebrow: "Sacred numbers",
      title: "Numerology",
      description:
        "Numbers 1–9 and master numbers 11, 22, 33 as Arkana cards. Symbolic motifs on each card.",
      ariaTopic: "numerology",
    },
    astrology: {
      eyebrow: "Celestial map",
      title: "Astrology",
      description: "Zodiac signs as Arkana cards with symbolic star patterns on the back.",
      ariaTopic: "astrology",
    },
    runes: {
      eyebrow: "Norse symbols",
      title: "Runes",
      description: "Elder Futhark runes as cards—flip to reveal pattern and meaning.",
      ariaTopic: "runes",
    },
    practiceCta: {
      title: "Try a reading",
      description: "AI interpretation when signed in. Uses your free reading credit.",
      button: "Start reading",
    },
    practiceCtaNumerology: {
      title: "Try a numerology reading",
      description:
        "Numbers of the day, life path, soul, personality, and compatibility — with AI interpretation. Uses your free reading credit when signed in.",
    },
    practiceCtaAstrology: {
      title: "Try an astrology reading",
      description:
        "Forecasts, natal chart, and sign compatibility with AI interpretation. Uses your free reading credit when signed in.",
    },
    practiceCtaRunes: {
      title: "Try a rune reading",
      description:
        "Rune spreads and daily draws with AI interpretation. Uses your free reading credit when signed in.",
    },
  },
  practicePicker: {
    eyebrow: "Choose a practice",
    title: "What do you want to ",
    titleAccent: "discover?",
    subtitle: "Spread, forecast, or message—pick a direction",
    close: "Close",
    closeDialog: "Close dialog",
    popular: "Popular",
    comingSoonDesktop: "Coming soon — tarot daily, three cards, yes/no, and relationships are live",
    start: "Start",
    soon: "Soon",
    pickPractice: "Choose a practice",
    ready: "Your spread is ready",
    footerSoon: "Coming soon — more spreads are on the way",
  },
};