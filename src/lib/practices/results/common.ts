import type { PracticeResultPayload } from "@/lib/db/practice-category";

export const PRACTICE_RESULT_VERSION = 1 as const;

export type PracticeResultBase = {
  version: typeof PRACTICE_RESULT_VERSION;
  readingId: string;
  completedAt: string;
  summary: string;
};

export function createPracticeResult(
  readingId: string,
  summary: string,
  payload: Record<string, unknown> = {},
): PracticeResultPayload {
  return {
    version: PRACTICE_RESULT_VERSION,
    readingId,
    completedAt: new Date().toISOString(),
    summary,
    ...payload,
  };
}

export function readPracticeSummary(result: PracticeResultPayload): string | null {
  if (typeof result.summary === "string") {
    return result.summary;
  }

  return null;
}
