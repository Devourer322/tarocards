/** Локальные пути (см. `public/assets/`, скрипт `scripts/download-assets.mjs`). */

import { withBasePath } from "@/lib/base-path";

function asset(path: string): string {
  return withBasePath(path);
}

export const ASSETS = {
  brand: {
    logo: asset("/assets/brand/logo.png"),
    preview: asset("/assets/brand/preview.png"),
    creem: asset("/assets/brand/creem.png"),
  },
  tarot: {
    cardBack: asset("/assets/tarot/card-back.webp"),
    major: {
      star: asset("/assets/tarot/major/17-star.webp"),
      moon: asset("/assets/tarot/major/18-moon.webp"),
      sun: asset("/assets/tarot/major/19-sun.webp"),
      fool: asset("/assets/tarot/major/00-fool.webp"),
    },
    scenarioThumb: (name: string, ext: "webp" | "jpg" = "webp") =>
      asset(`/assets/tarot/scenarios/${name}.${ext}`),
  },
  /** Китайский зодиак — иллюстрации карточек (Arkana style). */
  horoscope: {
    chineseZodiac: (id: string) =>
      asset(`/assets/horoscope/chinese-zodiac/${id}.jpg`),
  },
  mystic: {
    numerology: (id: string) => asset(`/assets/mystic/numerology/${id}.jpg`),
    astrology: (id: string) => asset(`/assets/mystic/astrology/${id}.jpg`),
  },
} as const;