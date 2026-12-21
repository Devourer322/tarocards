"use client";

import { ASSETS } from "@/lib/assets";
import { getChineseZodiacSigns } from "@/lib/chinese-zodiac";
import type { MysticCatalogCard } from "@/lib/mystic-catalog";
import { MysticCatalogSection } from "@/components/mystic-catalog/MysticCatalogSection";
import { useI18n } from "@/i18n/I18nProvider";
import { useMemo } from "react";

export function ChineseHoroscopeSection() {
  const { locale, messages } = useI18n();
  const catalog = messages.landing.catalog.horoscope;

  const cards: MysticCatalogCard[] = useMemo(
    () =>
      getChineseZodiacSigns(locale).map((sign) => ({
        id: sign.id,
        name: sign.name,
        meta: `${sign.element} · ${sign.trait}`,
        detail: sign.recentYears,
        imageSrc: ASSETS.horoscope.chineseZodiac(sign.id),
        pattern: { stars: sign.stars, edges: sign.edges },
      })),
    [locale],
  );

  return (
    <MysticCatalogSection
      sectionId="chinese-zodiac"
      eyebrow={catalog.eyebrow}
      title={catalog.title}
      description={catalog.description}
      cards={cards}
      ariaTopic={catalog.ariaTopic}
    />
  );
}