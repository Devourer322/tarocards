import type { MoonCalendarResult } from "@/lib/astrology/moon-calendar";
import type { MonthForecastResult } from "@/lib/astrology/month-forecast";
import type { NatalChartResult } from "@/lib/astrology/natal-chart";
import type { SignCompatibilityResult } from "@/lib/astrology/sign-compatibility";
import type { TodayForecastResult } from "@/lib/astrology/today-forecast";
import type { WeekForecastResult } from "@/lib/astrology/week-forecast";
import type { PracticeResultPayload } from "@/lib/db/practice-category";
import { createPracticeResult } from "@/lib/practices/results/common";

export const ASTRO_TODAY_READING_ID = "astro-today" as const;
export const ASTRO_WEEK_READING_ID = "astro-week" as const;
export const ASTRO_MONTH_READING_ID = "astro-month" as const;
export const ASTRO_MOON_READING_ID = "astro-moon" as const;
export const ASTRO_COMPATIBILITY_READING_ID = "astro-compatibility" as const;
export const ASTRO_NATAL_READING_ID = "astro-natal" as const;

export function buildAstroTodayResult(
  reading: TodayForecastResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(ASTRO_TODAY_READING_ID, summary, { data: reading });
}

export function buildAstroWeekResult(
  reading: WeekForecastResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(ASTRO_WEEK_READING_ID, summary, { data: reading });
}

export function buildAstroMonthResult(
  reading: MonthForecastResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(ASTRO_MONTH_READING_ID, summary, { data: reading });
}

export function buildAstroMoonResult(
  reading: MoonCalendarResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(ASTRO_MOON_READING_ID, summary, { data: reading });
}

export function buildAstroCompatibilityResult(
  reading: SignCompatibilityResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(ASTRO_COMPATIBILITY_READING_ID, summary, { data: reading });
}

export function buildAstroNatalResult(
  reading: NatalChartResult,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(ASTRO_NATAL_READING_ID, summary, { data: reading });
}
