export const practiceServices = [
  { id: "tarot", title: "Tarot" },
  { id: "numerology", title: "Numerology" },
  { id: "astrology", title: "Astrology" },
  { id: "runes", title: "Runes" },
] as const;

export type PracticeId = (typeof practiceServices)[number]["id"];

export function isPracticeId(value: string | null | undefined): value is PracticeId {
  if (!value) {
    return false;
  }

  return practiceServices.some((service) => service.id === value);
}