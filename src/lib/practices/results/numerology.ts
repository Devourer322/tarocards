import type { PracticeResultPayload } from "@/lib/db/practice-category";
import type { CompatibilityResult } from "@/lib/numerology/compatibility-number";
import type { DailyNumberResult } from "@/lib/numerology/daily-number";
import type { DestinyNumberResult } from "@/lib/numerology/destiny-number";
import type { PersonalityNumberResult } from "@/lib/numerology/personality-number";
import type { SoulNumberResult } from "@/lib/numerology/soul-number";
import { createPracticeResult } from "@/lib/practices/results/common";

export const NUM_DAILY_READING_ID = "num-daily" as const;
export const NUM_DESTINY_READING_ID = "num-destiny" as const;
export const NUM_SOUL_READING_ID = "num-soul" as const;
export const NUM_PERSONALITY_READING_ID = "num-personality" as const;
export const NUM_COMPATIBILITY_READING_ID = "num-compatibility" as const;

export function buildNumDailyResult(
  reading: DailyNumberResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(NUM_DAILY_READING_ID, summary, { data: reading });
}

export function buildNumDestinyResult(
  reading: DestinyNumberResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(NUM_DESTINY_READING_ID, summary, { data: reading });
}

export function buildNumSoulResult(
  reading: SoulNumberResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(NUM_SOUL_READING_ID, summary, { data: reading });
}

export function buildNumPersonalityResult(
  reading: PersonalityNumberResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(NUM_PERSONALITY_READING_ID, summary, { data: reading });
}

export function buildNumCompatibilityResult(
  reading: CompatibilityResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(NUM_COMPATIBILITY_READING_ID, summary, { data: reading });
}
