/** Локальные пути (см. `public/assets/`, скрипт `scripts/download-assets.mjs`). */

export const ASSETS = {
  brand: {
    logo: "/assets/brand/logo.png",
    preview: "/assets/brand/preview.png",
    creem: "/assets/brand/creem.png",
  },
  tarot: {
    cardBack: "/assets/tarot/card-back.webp",
    major: {
      star: "/assets/tarot/major/17-star.webp",
      moon: "/assets/tarot/major/18-moon.webp",
      sun: "/assets/tarot/major/19-sun.webp",
      fool: "/assets/tarot/major/00-fool.webp",
    },
    scenarioThumb: (name: string, ext: "webp" | "jpg" = "webp") =>
      `/assets/tarot/scenarios/${name}.${ext}`,
  },
  /** Китайский зодиак — иллюстрации карточек (Arcana style). */
  horoscope: {
    chineseZodiac: (id: string) =>
      `/assets/horoscope/chinese-zodiac/${id}.jpg`,
  },
  mystic: {
    numerology: (id: string) => `/assets/mystic/numerology/${id}.jpg`,
    astrology: (id: string) => `/assets/mystic/astrology/${id}.jpg`,
  },
} as const;