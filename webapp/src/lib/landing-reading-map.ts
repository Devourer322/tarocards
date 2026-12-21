/** Маппинг slug с лендинга → `readingId` arcana (только реализованные практики). */
export const landingSlugToReadingId: Record<string, string> = {
  general: "tarot-three",
  "yes-no": "tarot-yes-no",
  "celtic-cross": "tarot-celtic",
  "love-connection": "tarot-relationship",
  "love-feelings": "tarot-relationship",
  "love-future": "tarot-relationship",
  "love-reconciliation": "tarot-relationship",
};

export function resolveReadingIdFromLandingSlug(slug: string): string | null {
  return landingSlugToReadingId[slug] ?? null;
}