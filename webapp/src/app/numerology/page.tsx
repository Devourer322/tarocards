import { NumerologyCatalog } from "@/components/catalog/NumerologyCatalog";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { getCatalogMetadata } from "@/i18n/metadata/catalog";

export const metadata = getCatalogMetadata("numerology");

export default function NumerologyPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-16 lg:pt-[72px]">
        <NumerologyCatalog />
      </main>
      <SiteFooter />
    </>
  );
}