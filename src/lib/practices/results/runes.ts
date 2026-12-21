import type { PracticeResultPayload } from "@/lib/db/practice-category";
import type { DailyRuneResult } from "@/lib/runes/daily-rune";
import type { QuestionRuneResult } from "@/lib/runes/question-rune";
import type { ThreeRuneSpread } from "@/lib/runes/three-runes";
import type { Rune } from "@/lib/runes/runes";
import { THREE_RUNE_POSITIONS } from "@/lib/runes/three-runes";
import { createPracticeResult } from "@/lib/practices/results/common";

export const RUNE_DAILY_READING_ID = "rune-daily" as const;
export const RUNE_THREE_READING_ID = "rune-three" as const;
export const RUNE_QUESTION_READING_ID = "rune-question" as const;

export type RuneSnapshot = {
  runeId: string;
  symbol: string;
  name: string;
  title: string;
  accent: string;
  meaning: string;
  guidance: string;
  avoid: string;
  position?: string;
  positionLabel?: string;
};

function snapshotRune(
  rune: Rune,
  position?: string,
  positionLabel?: string,
): RuneSnapshot {
  return {
    runeId: rune.id,
    symbol: rune.symbol,
    name: rune.name,
    title: rune.title,
    accent: rune.accent,
    meaning: rune.meaning,
    guidance: rune.guidance,
    avoid: rune.avoid,
    ...(position ? { position } : {}),
    ...(positionLabel ? { positionLabel } : {}),
  };
}

export function buildRuneDailyResult(
  reading: DailyRuneResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(RUNE_DAILY_READING_ID, summary, {
    formattedDate: reading.formattedDate,
    index: reading.index,
    runes: [snapshotRune(reading.rune)],
  });
}

export function buildRuneThreeResult(
  spread: ThreeRuneSpread,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(RUNE_THREE_READING_ID, summary, {
    runes: THREE_RUNE_POSITIONS.map((position) =>
      snapshotRune(spread[position.key], position.key, position.label),
    ),
  });
}

export function buildRuneQuestionResult(
  reading: QuestionRuneResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(RUNE_QUESTION_READING_ID, summary, {
    question: reading.question,
    runes: [snapshotRune(reading.rune)],
  });
}
