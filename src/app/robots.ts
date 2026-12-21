import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/my-readings", "/profile", "/history"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}