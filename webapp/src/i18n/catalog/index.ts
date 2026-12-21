import type { Locale } from "@/i18n/locales";
import type { CatalogCardCopy, ChineseZodiacCopy, CatalogUiCopy } from "@/i18n/catalog/types";
import { numerologyCatalogEn } from "@/i18n/catalog/numerology-en";
import { numerologyCatalogRu } from "@/i18n/catalog/numerology-ru";
import { astrologyCatalogEn } from "@/i18n/catalog/astrology-en";
import { astrologyCatalogRu } from "@/i18n/catalog/astrology-ru";
import { runesCatalogEn } from "@/i18n/catalog/runes-en";
import { runesCatalogRu } from "@/i18n/catalog/runes-ru";
import { chineseZodiacCatalogEn } from "@/i18n/catalog/chinese-zodiac-en";
import { chineseZodiacCatalogRu } from "@/i18n/catalog/chinese-zodiac-ru";
import { getCatalogUi } from "@/i18n/catalog/ui";

export type { CatalogCardCopy, ChineseZodiacCopy, CatalogUiCopy } from "@/i18n/catalog/types";
export { getCatalogUi, formatFlipCardAria } from "@/i18n/catalog/ui";

export function getNumerologyCatalogCopy(locale: Locale): Record<string, CatalogCardCopy> {
  return locale === "ru" ? numerologyCatalogRu : numerologyCatalogEn;
}

export function getAstrologyCatalogCopy(locale: Locale): Record<string, CatalogCardCopy> {
  return locale === "ru" ? astrologyCatalogRu : astrologyCatalogEn;
}

export function getRunesCatalogCopy(locale: Locale): Record<string, CatalogCardCopy> {
  return locale === "ru" ? runesCatalogRu : runesCatalogEn;
}

export function getChineseZodiacCatalogCopy(
  locale: Locale,
): Record<string, ChineseZodiacCopy> {
  return locale === "ru" ? chineseZodiacCatalogRu : chineseZodiacCatalogEn;
}

export function getCatalogUiCopy(locale: Locale): CatalogUiCopy {
  return getCatalogUi(locale);
}