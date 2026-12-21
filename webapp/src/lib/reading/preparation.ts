export type ReadingPractice = "tarot" | "numerology" | "astrology" | "runes";

export const PREPARATION_MIN_MS = 3500;
export const PREPARATION_STAGE_MS = 1200;

export function getPreparationStageText(
  practice: ReadingPractice,
  stage: number,
  waitingForResponse: boolean,
  stages: Record<ReadingPractice, readonly string[]>,
  waitingText: string,
): string {
  const practiceStages = stages[practice];

  if (waitingForResponse && stage >= practiceStages.length - 1) {
    return waitingText;
  }

  return practiceStages[Math.min(stage, practiceStages.length - 1)] ?? practiceStages[0]!;
}