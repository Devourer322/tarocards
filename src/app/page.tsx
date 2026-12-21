import {
  HomeInteractiveCsr,
  homeMarketingStaticId,
} from "@/components/rendering/entries/HomeInteractiveCsr";
import { HomeStaticShell } from "@/components/sections/marketing/HomeStaticShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { defaultMetadata, organizationJsonLd, siteConfig } from "@/lib/seo/site";

/** Главная: SSG-оболочка (SEO) + CSR-остров интерактива. */
export const dynamic = "force-static";

export const metadata = {
  ...defaultMetadata,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <div id={homeMarketingStaticId}>
        <HomeStaticShell />
      </div>
      <HomeInteractiveCsr />
    </>
  );
}