import type { Metadata } from "next";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

type CatalogRoute = "numerology" | "astrology" | "runes" | "horoscope";

const catalogMeta: Record<CatalogRoute, Record<Locale, { title: string; description: string }>> = {
  numerology: {
    ru: {
      title: "Нумерология — Аркана",
      description:
        "Числа жизненного пути и мастер-числа. Переворот карты Арканы открывает стилизованный звёздный узор.",
    },
    en: {
      title: "Numerology — Arkana",
      description:
        "Core life-path numbers and master numbers. Flip each Arkana card to reveal a stylized star pattern.",
    },
  },
  astrology: {
    ru: {
      title: "Западная астрология — Аркана",
      description:
        "Двенадцать знаков зодиака на картах Арканы. Стилизованный узор на обороте — не замена формальной карты неба.",
    },
    en: {
      title: "Western Astrology — Arkana",
      description:
        "Twelve zodiac signs with Arkana card art. Flip to see a stylized star motif—not a replacement for formal sky charts.",
    },
  },
  runes: {
    ru: {
      title: "Руны — Аркана",
      description:
        "Старший Футарк на картах Арканы. Переворот открывает стилизованный звёздный узор и смысл символа.",
    },
    en: {
      title: "Runes — Arkana",
      description:
        "Elder Futhark runes as Arkana cards. Flip each card to reveal a stylized star pattern.",
    },
  },
  horoscope: {
    ru: {
      title: "Гороскоп и китайский зодиак — Аркана",
      description:
        "Каталог китайского зодиака (生肖) на картах Арканы с художественными звёздными узорами.",
    },
    en: {
      title: "Horoscope & Chinese Zodiac — Arkana",
      description:
        "Chinese zodiac catalog (生肖) as Arkana cards with artistic star patterns.",
    },
  },
};

export function getCatalogMetadata(
  route: CatalogRoute,
  locale: Locale = defaultLocale,
): Metadata {
  const copy = catalogMeta[route][locale];
  return {
    title: copy.title,
    description: copy.description,
  };
}