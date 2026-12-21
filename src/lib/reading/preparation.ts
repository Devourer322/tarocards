export type ReadingPractice = "tarot" | "numerology" | "astrology" | "runes";

export const PREPARATION_MIN_MS = 3500;
export const PREPARATION_STAGE_MS = 1200;

export const PREPARATION_WAITING_TEXT = "Слушаем ответ вселенной…";

export const PREPARATION_STAGES: Record<ReadingPractice, readonly string[]> = {
  tarot: [
    "Раскладываем карты…",
    "Читаем символы колоды…",
    "Готовим послание для вас…",
  ],
  numerology: [
    "Считаем числа…",
    "Настраиваем вибрации…",
    "Готовим послание для вас…",
  ],
  astrology: [
    "Смотрим на звёзды…",
    "Соединяем созвездия…",
    "Готовим прогноз для вас…",
  ],
  runes: [
    "Тянем руны…",
    "Читаем древние знаки…",
    "Готовим послание для вас…",
  ],
};

export function getPreparationStageText(
  practice: ReadingPractice,
  stage: number,
  waitingForResponse: boolean,
): string {
  const stages = PREPARATION_STAGES[practice];

  if (waitingForResponse && stage >= stages.length - 1) {
    return PREPARATION_WAITING_TEXT;
  }

  return stages[Math.min(stage, stages.length - 1)] ?? stages[0]!;
}
