import type { Metadata } from "next";

export const siteConfig = {
  name: "Arkana",
  title: "Arkana — Free AI Tarot, Horoscope & Astrology",
  description:
    "Free AI tarot reading, personalized horoscope, birth chart insights, numerology, and Elder Futhark runes in one experience.",
  locale: "en_US",
  alternateLocale: "ru_RU",
  get url(): string {
    return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  },
} as const;

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    alternateLocale: siteConfig.alternateLocale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};