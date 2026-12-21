"use client";

import { MysticCatalogPracticeCta } from "@/components/mystic-catalog/MysticCatalogPracticeCta";
import { MysticCatalogSection } from "@/components/mystic-catalog/MysticCatalogSection";
import { useI18n } from "@/i18n/I18nProvider";
import { getNumerologyCards } from "@/lib/numerology-data";
import { useMemo } from "react";

export function NumerologyCatalog() {
  const { locale, messages } = useI18n();
  const catalog = messages.landing.catalog;
  const numerologyCards = useMemo(() => getNumerologyCards(locale), [locale]);

  return (
    <>
      <MysticCatalogSection
        sectionId="numerology"
        eyebrow={catalog.numerology.eyebrow}
        title={catalog.numerology.title}
        description={catalog.numerology.description}
        cards={numerologyCards}
        ariaTopic={catalog.numerology.ariaTopic}
      />
      <MysticCatalogPracticeCta
        practiceId="numerology"
        title={catalog.practiceCtaNumerology.title}
        description={catalog.practiceCtaNumerology.description}
        buttonLabel={catalog.practiceCta.button}
      />
    </>
  );
}