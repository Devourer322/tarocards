import { RunesCatalog } from "@/components/catalog/RunesCatalog";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { getCatalogMetadata } from "@/i18n/metadata/catalog";

export const metadata = getCatalogMetadata("runes");

export default function RunesPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-16 lg:pt-[72px]">
        <RunesCatalog />
      </main>
      <SiteFooter />
    </>
  );
}