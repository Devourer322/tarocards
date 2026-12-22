import type { PracticeCategory } from '../../practices/implemented-readings';

export const PREPARATION_MIN_MS = 3600;
export const PREPARATION_STAGE_MS = 1200;
export const SPIN_PHASE_MS = 1600;

export const PREPARATION_WAITING = 'Слушаем ответ вселенной…';

export const PREPARATION_STAGES: Record<PracticeCategory, readonly string[]> = {
  tarot: ['Раскладываем карты…', 'Читаем символы колоды…', 'Готовим послание для вас…'],
  numerology: ['Считаем числа…', 'Настраиваем вибрации…', 'Готовим послание для вас…'],
  astrology: ['Смотрим на звёзды…', 'Соединяем созвездия…', 'Готовим прогноз для вас…'],
  runes: ['Тянем руны…', 'Читаем древние знаки…', 'Готовим послание для вас…'],
};

export function getStageMessage(
  category: PracticeCategory,
  stage: number,
  waitingForApi: boolean,
): string {
  const stages = PREPARATION_STAGES[category];
  if (waitingForApi && stage >= stages.length - 1) {
    return PREPARATION_WAITING;
  }
  return stages[Math.min(stage, stages.length - 1)] ?? stages[0];
}