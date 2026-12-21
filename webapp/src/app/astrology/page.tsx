import { AstrologyCatalog } from "@/components/catalog/AstrologyCatalog";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { getCatalogMetadata } from "@/i18n/metadata/catalog";

export const metadata = getCatalogMetadata("astrology");

export default function AstrologyPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-16 lg:pt-[72px]">
        <AstrologyCatalog />
      </main>
      <SiteFooter />
    </>
  );
}