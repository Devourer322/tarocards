import type { PracticeType } from "@prisma/client";
import type { PracticeResultPayload } from "@/lib/db/practice-category";

export type PublicPractice = {
  id: string;
  practiceId: string;
  type: PracticeType;
  result: PracticeResultPayload;
  createdAt: string;
};

export const PRACTICE_TYPE_LABELS: Record<PracticeType, string> = {
  TAROT: "Таро",
  NUMEROLOGY: "Нумерология",
  ASTROLOGY: "Астрология",
  RUNES: "Руны",
};
