import type { ImplementedReadingId, PracticeCategory } from './implemented-readings';

export type FieldSpec =
  | { kind: 'birthDate'; key: string; label: string }
  | { kind: 'time'; key: 'birthTime'; label: string; placeholder: string }
  | { kind: 'text'; key: string; label: string; placeholder?: string; multiline?: boolean }
  | { kind: 'relationshipFocus'; key: 'focus'; label: string }
  | { kind: 'city'; key: 'cityId'; label: string };

export type PracticeDefinition = {
  id: ImplementedReadingId;
  category: PracticeCategory;
  title: string;
  hint?: string;
  fields: FieldSpec[];
};

export const PRACTICE_CATALOG: PracticeDefinition[] = [
  {
    id: 'tarot-daily',
    category: 'tarot',
    title: 'Карта дня',
    fields: [],
  },
  {
    id: 'tarot-three',
    category: 'tarot',
    title: 'Три карты',
    fields: [],
  },
  {
    id: 'tarot-yes-no',
    category: 'tarot',
    title: 'Да / нет',
    hint: 'Один вопрос с ответом «да» или «нет».',
    fields: [{ kind: 'text', key: 'question', label: 'Вопрос', placeholder: 'Ваш вопрос', multiline: true }],
  },
  {
    id: 'tarot-relationship',
    category: 'tarot',
    title: 'Отношения',
    hint: 'Кратко опишите ситуацию и выберите фокус.',
    fields: [
      { kind: 'text', key: 'context', label: 'Ситуация', placeholder: 'О чём расклад', multiline: true },
      { kind: 'relationshipFocus', key: 'focus', label: 'Фокус' },
    ],
  },
  {
    id: 'tarot-celtic',
    category: 'tarot',
    title: 'Кельтский крест',
    fields: [{ kind: 'text', key: 'question', label: 'Вопрос', placeholder: 'Главный вопрос', multiline: true }],
  },
  {
    id: 'num-daily',
    category: 'numerology',
    title: 'Число дня',
    fields: [],
  },
  {
    id: 'num-destiny',
    category: 'numerology',
    title: 'Число судьбы',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'num-soul',
    category: 'numerology',
    title: 'Число души',
    fields: [{ kind: 'text', key: 'name', label: 'Имя', placeholder: 'Как вас зовут' }],
  },
  {
    id: 'num-personality',
    category: 'numerology',
    title: 'Число личности',
    fields: [{ kind: 'text', key: 'name', label: 'Имя', placeholder: 'Как вас зовут' }],
  },
  {
    id: 'num-compatibility',
    category: 'numerology',
    title: 'Совместимость',
    fields: [
      { kind: 'text', key: 'name1', label: 'Имя 1', placeholder: 'Имя' },
      { kind: 'birthDate', key: 'birthDate1', label: 'Дата рождения 1' },
      { kind: 'text', key: 'name2', label: 'Имя 2', placeholder: 'Имя' },
      { kind: 'birthDate', key: 'birthDate2', label: 'Дата рождения 2' },
    ],
  },
  {
    id: 'astro-today',
    category: 'astrology',
    title: 'Прогноз на сегодня',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'astro-week',
    category: 'astrology',
    title: 'Прогноз на неделю',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'astro-month',
    category: 'astrology',
    title: 'Прогноз на месяц',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'astro-moon',
    category: 'astrology',
    title: 'Лунный календарь',
    fields: [],
  },
  {
    id: 'astro-compatibility',
    category: 'astrology',
    title: 'Совместимость знаков',
    fields: [
      { kind: 'text', key: 'name1', label: 'Имя 1', placeholder: 'Имя' },
      { kind: 'birthDate', key: 'birthDate1', label: 'Дата рождения 1' },
      { kind: 'text', key: 'name2', label: 'Имя 2', placeholder: 'Имя' },
      { kind: 'birthDate', key: 'birthDate2', label: 'Дата рождения 2' },
    ],
  },
  {
    id: 'astro-natal',
    category: 'astrology',
    title: 'Натальная карта',
    hint: 'Формат даты и времени как на web: ГГГГ-ММ-ДД и ЧЧ:ММ.',
    fields: [
      { kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' },
      { kind: 'time', key: 'birthTime', label: 'Время рождения', placeholder: '14:30' },
      { kind: 'city', key: 'cityId', label: 'Город рождения' },
    ],
  },
  {
    id: 'rune-daily',
    category: 'runes',
    title: 'Руна дня',
    fields: [],
  },
  {
    id: 'rune-three',
    category: 'runes',
    title: 'Три руны',
    fields: [],
  },
  {
    id: 'rune-question',
    category: 'runes',
    title: 'Вопрос рунам',
    fields: [{ kind: 'text', key: 'question', label: 'Вопрос', placeholder: 'Ваш вопрос', multiline: true }],
  },
];

export function getPracticeDefinition(id: ImplementedReadingId): PracticeDefinition | undefined {
  return PRACTICE_CATALOG.find((item) => item.id === id);
}

export function practicesByCategory(): { category: PracticeCategory; items: PracticeDefinition[] }[] {
  const order: PracticeCategory[] = ['tarot', 'numerology', 'astrology', 'runes'];
  return order.map((category) => ({
    category,
    items: PRACTICE_CATALOG.filter((p) => p.category === category),
  }));
}