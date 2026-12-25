import type { PlanCopy, PlanKey } from "@/i18n/landing/pricing/types";

export const plansEn: Record<PlanKey, PlanCopy> = {
  free: {
    name: "Free",
    price: {
      monthly: { amount: "$0", period: "/month" },
      annual: { amount: "$0", period: "/month" },
    },
    tagline: {
      monthly: "Begin your cosmic journey.",
      annual: "Begin your cosmic journey.",
    },
    shortBill: {
      monthly: "Always free. No credit card required.",
      annual: "Always free. No credit card required.",
    },
    cta: { label: "Start Free", href: "/sign-up" },
    includesLabel: "Includes",
    features: [
      "Arkana readings — Shared across all scenarios · 1 total per account",
      "Daily horoscope — Shared daily reading",
      "Basic birth chart — 1 total per account",
      "Chat with Luna & Seren — Luna and Seren share 2 AI chat messages total per account",
    ],
  },
  plus: {
    name: "Plus",
    strike: { annual: "$9.99", monthly: undefined },
    price: {
      monthly: { amount: "$9.99", period: "/month" },
      annual: { amount: "$5.99", period: "/month" },
    },
    tagline: {
      monthly: "Deeper insights with saved reading history.",
      annual: "Deeper insights with saved reading history.",
    },
    shortBill: {
      monthly: "Billed monthly",
      annual: "Billed $71.88/year. Cancel anytime.",
    },
    cta: { label: "Get Plus", href: "/billing/plus" },
    creem: { href: "/billing/plus/creem" },
    includesLabel: "Everything in Free, plus",
    legal: {
      annual: {
        charge:
          "Charged $71.88 today for a full year, then automatically every year until you cancel.",
        cancel:
          "Cancel auto-renew anytime in Billing. Access continues until the paid period ends.",
      },
      monthly: {
        charge: "Billed monthly.",
        cancel:
          "Cancel auto-renew anytime in Billing. Access continues until the paid period ends.",
      },
    },
    features: [
      "AI tarot readings — Unlimited",
      "Daily horoscope — Shared daily reading",
      "Basic birth chart — Unlimited",
      "Compatibility readings — 3/month",
      "Chat with Luna & Seren — Luna and Seren share 30 AI chat messages/month",
      "Tarot reading history",
      "Ad-free experience",
    ],
  },
  pro: {
    name: "Pro",
    badge: "Most Popular",
    strike: { annual: "$19.99", monthly: undefined },
    price: {
      monthly: { amount: "$11.99", period: "/month" },
      annual: { amount: "$11.99", period: "/month" },
    },
    tagline: {
      monthly: "Complete astrology and account access.",
      annual: "Complete astrology and account access.",
    },
    shortBill: {
      monthly: "Billed monthly",
      annual: "Billed $143.88/year. Best value.",
    },
    cta: { label: "Get Pro", href: "/billing/pro" },
    creem: { href: "/billing/pro/creem" },
    includesLabel: "Everything in Plus, plus",
    legal: {
      annual: {
        charge:
          "Charged $143.88 today for a full year, then automatically every year until you cancel.",
        cancel:
          "Cancel auto-renew anytime in Billing. Access continues until the paid period ends.",
      },
      monthly: {
        charge: "Billed monthly.",
        cancel:
          "Cancel auto-renew anytime in Billing. Access continues until the paid period ends.",
      },
    },
    features: [
      "AI tarot readings — Unlimited",
      "Daily horoscope — Shared daily reading",
      "Basic birth chart — Unlimited",
      "Compatibility readings — Unlimited",
      "Chat with Luna & Seren — Unlimited",
      "Tarot reading history",
      "Ad-free experience",
      "Full birth chart",
    ],
  },
};