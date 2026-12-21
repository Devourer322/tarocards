/** Реализованные в webapp readingId (паритет с legacy, 19 шт.). */
export const IMPLEMENTED_READING_IDS = [
  "tarot-daily",
  "tarot-three",
  "tarot-yes-no",
  "tarot-relationship",
  "tarot-celtic",
  "num-daily",
  "num-destiny",
  "num-soul",
  "num-personality",
  "num-compatibility",
  "astro-today",
  "astro-week",
  "astro-month",
  "astro-moon",
  "astro-compatibility",
  "astro-natal",
  "rune-daily",
  "rune-three",
  "rune-question",
] as const;

export type ImplementedReadingId = (typeof IMPLEMENTED_READING_IDS)[number];

const implementedSet = new Set<string>(IMPLEMENTED_READING_IDS);

export function isImplementedReadingId(readingId: string): boolean {
  return implementedSet.has(readingId);
}