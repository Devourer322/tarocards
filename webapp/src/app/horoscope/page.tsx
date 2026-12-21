import { ChineseHoroscopeSection } from "@/components/chinese-horoscope/ChineseHoroscopeSection";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { getCatalogMetadata } from "@/i18n/metadata/catalog";

export const metadata = getCatalogMetadata("horoscope");

export default function HoroscopePage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-16 lg:pt-[72px]">
        <ChineseHoroscopeSection />
      </main>
      <SiteFooter />
    </>
  );
}