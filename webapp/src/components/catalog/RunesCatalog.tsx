"use client";

import { MysticCatalogPracticeCta } from "@/components/mystic-catalog/MysticCatalogPracticeCta";
import { MysticCatalogSection } from "@/components/mystic-catalog/MysticCatalogSection";
import { useI18n } from "@/i18n/I18nProvider";
import { getRunesCards } from "@/lib/runes-data";
import { useMemo } from "react";

export function RunesCatalog() {
  const { locale, messages } = useI18n();
  const runesCards = useMemo(() => getRunesCards(locale), [locale]);
  const catalog = messages.landing.catalog;

  return (
    <>
      <MysticCatalogSection
        sectionId="runes"
        eyebrow={catalog.runes.eyebrow}
        title={catalog.runes.title}
        description={catalog.runes.description}
        cards={runesCards}
        ariaTopic={catalog.runes.ariaTopic}
      />
      <MysticCatalogPracticeCta
        practiceId="runes"
        title={catalog.practiceCtaRunes.title}
        description={catalog.practiceCtaRunes.description}
        buttonLabel={catalog.practiceCta.button}
      />
    </>
  );
}