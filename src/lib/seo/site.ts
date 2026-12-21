import type { Metadata } from "next";

export const siteConfig = {
  name: "Аркана",
  title: "Аркана — Таро, Нумерология, Гадания",
  description:
    "Мистический портал: расклады Таро, нумерология, астрология и руны. Древние практики и AI-толкования онлайн.",
  locale: "ru_RU",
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

export function createPrivatePageMetadata(
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: "ru",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/`,
      query: "required name=search_term_string",
    },
  };
}