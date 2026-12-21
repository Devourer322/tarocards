"use client";

import { MysticCatalogPracticeCta } from "@/components/mystic-catalog/MysticCatalogPracticeCta";
import { MysticCatalogSection } from "@/components/mystic-catalog/MysticCatalogSection";
import { useI18n } from "@/i18n/I18nProvider";
import { getAstrologyCards } from "@/lib/astrology-data";
import { useMemo } from "react";

export function AstrologyCatalog() {
  const { locale, messages } = useI18n();
  const astrologyCards = useMemo(() => getAstrologyCards(locale), [locale]);
  const catalog = messages.landing.catalog;

  return (
    <>
      <MysticCatalogSection
        sectionId="western-astrology"
        eyebrow={catalog.astrology.eyebrow}
        title={catalog.astrology.title}
        description={catalog.astrology.description}
        cards={astrologyCards}
        ariaTopic={catalog.astrology.ariaTopic}
      />
      <MysticCatalogPracticeCta
        practiceId="astrology"
        title={catalog.practiceCtaAstrology.title}
        description={catalog.practiceCtaAstrology.description}
        buttonLabel={catalog.practiceCta.button}
      />
    </>
  );
}