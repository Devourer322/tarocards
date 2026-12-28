import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site";

/** Статический export (GitHub Pages): metadata route должна быть force-static. */
export const dynamic = "force-static";

const publicPaths = [
  "/",
  "/numerology",
  "/runes",
  "/astrology",
  "/horoscope",
  "/account/delete",
  "/privacy",
  "/refunds",
  "/content-safety",
  "/terms",
  "/disclaimer",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const base = siteConfig.url.replace(/\/$/, "");

  return publicPaths.map((path) => ({
    url: path === "/" ? base : `${base}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}