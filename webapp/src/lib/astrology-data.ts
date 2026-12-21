import { ASSETS } from "@/lib/assets";
import { buildStarPattern } from "@/lib/star-pattern";
import type { MysticCatalogCard } from "@/lib/mystic-catalog";
import { getAstrologyCatalogCopy } from "@/i18n/catalog";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

const signs = [
  { id: "aries", glyph: "♈" },
  { id: "taurus", glyph: "♉" },
  { id: "gemini", glyph: "♊" },
  { id: "cancer", glyph: "♋" },
  { id: "leo", glyph: "♌" },
  { id: "virgo", glyph: "♍" },
  { id: "libra", glyph: "♎" },
  { id: "scorpio", glyph: "♏" },
  { id: "sagittarius", glyph: "♐" },
  { id: "capricorn", glyph: "♑" },
  { id: "aquarius", glyph: "♒" },
  { id: "pisces", glyph: "♓" },
] as const;

export function getAstrologyCards(locale: Locale = defaultLocale): MysticCatalogCard[] {
  const copy = getAstrologyCatalogCopy(locale);

  return signs.map((item) => {
    const text = copy[item.id]!;

    return {
      id: item.id,
      glyph: item.glyph,
      name: text.name,
      meta: text.meta,
      detail: text.detail,
      imageSrc: ASSETS.mystic.astrology(item.id),
      pattern: buildStarPattern(`zodiac-${item.id}`, 6),
    };
  });
}

/** @deprecated use getAstrologyCards(locale) */
export const astrologyCards = getAstrologyCards(defaultLocale);