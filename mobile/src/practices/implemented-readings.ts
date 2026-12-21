/** Синхронно с webapp/src/lib/practices/implemented-readings.ts */
export const IMPLEMENTED_READING_IDS = [
  'tarot-daily',
  'tarot-three',
  'tarot-yes-no',
  'tarot-relationship',
  'tarot-celtic',
  'num-daily',
  'num-destiny',
  'num-soul',
  'num-personality',
  'num-compatibility',
  'astro-today',
  'astro-week',
  'astro-month',
  'astro-moon',
  'astro-compatibility',
  'astro-natal',
  'rune-daily',
  'rune-three',
  'rune-question',
] as const;

export type ImplementedReadingId = (typeof IMPLEMENTED_READING_IDS)[number];

export type PracticeCategory = 'tarot' | 'numerology' | 'astrology' | 'runes';

export const CATEGORY_LABELS: Record<PracticeCategory, string> = {
  tarot: 'Таро',
  numerology: 'Нумерология',
  astrology: 'Астрология',
  runes: 'Руны',
};