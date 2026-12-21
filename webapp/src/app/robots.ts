import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site";

/** Статический export (GitHub Pages): metadata route должна быть force-static. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/profile", "/history", "/sign-in"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}