import { PracticeType } from "@prisma/client";
import type { PracticeId } from "@/lib/practices";

export const PRACTICE_TYPE_LABELS: Record<PracticeType, string> = {
  [PracticeType.TAROT]: "Таро",
  [PracticeType.NUMEROLOGY]: "Нумерология",
  [PracticeType.ASTROLOGY]: "Астрология",
  [PracticeType.RUNES]: "Руны",
};

const READING_PREFIX_TO_TYPE: Record<string, PracticeType> = {
  tarot: PracticeType.TAROT,
  num: PracticeType.NUMEROLOGY,
  astro: PracticeType.ASTROLOGY,
  rune: PracticeType.RUNES,
};

export function resolvePracticeTypeFromReadingId(readingId: string): PracticeType {
  const prefix = readingId.split("-")[0];

  if (!prefix) {
    throw new Error(`Unknown practice reading id: ${readingId}`);
  }

  const type = READING_PREFIX_TO_TYPE[prefix];

  if (!type) {
    throw new Error(`Unknown practice reading id: ${readingId}`);
  }

  return type;
}

export function resolvePracticeTypeFromPracticeId(practiceId: PracticeId): PracticeType {
  const map: Record<PracticeId, PracticeType> = {
    tarot: PracticeType.TAROT,
    numerology: PracticeType.NUMEROLOGY,
    astrology: PracticeType.ASTROLOGY,
    runes: PracticeType.RUNES,
  };

  return map[practiceId];
}

export type PracticeResultPayload = Record<string, unknown>;
