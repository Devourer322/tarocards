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
  /** Одна строка в списке категории (коротко, как на web-каталоге). */
  subtitle: string;
  /** Подсказка на экране практики (поля, формат). */
  hint?: string;
  fields: FieldSpec[];
};

export const PRACTICE_CATALOG: PracticeDefinition[] = [
  {
    id: 'tarot-daily',
    category: 'tarot',
    title: 'Карта дня',
    subtitle: 'Совет и энергия дня в одной карте',
    fields: [],
  },
  {
    id: 'tarot-three',
    category: 'tarot',
    title: 'Три карты',
    subtitle: 'Прошлое, настоящее и будущее',
    fields: [],
  },
  {
    id: 'tarot-yes-no',
    category: 'tarot',
    title: 'Да / нет',
    subtitle: 'Быстрый ответ на один вопрос',
    hint: 'Один вопрос с ответом «да» или «нет».',
    fields: [{ kind: 'text', key: 'question', label: 'Вопрос', placeholder: 'Ваш вопрос', multiline: true }],
  },
  {
    id: 'tarot-relationship',
    category: 'tarot',
    title: 'Отношения',
    subtitle: 'Чувства, препятствия и перспектива',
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
    subtitle: 'Классический расклад из десяти карт',
    fields: [{ kind: 'text', key: 'question', label: 'Вопрос', placeholder: 'Главный вопрос', multiline: true }],
  },
  {
    id: 'num-daily',
    category: 'numerology',
    title: 'Число дня',
    subtitle: 'Энергия сегодняшней даты',
    fields: [],
  },
  {
    id: 'num-destiny',
    category: 'numerology',
    title: 'Число судьбы',
    subtitle: 'Число жизненного пути по дате',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'num-soul',
    category: 'numerology',
    title: 'Число души',
    subtitle: 'Внутренние желания по имени',
    fields: [{ kind: 'text', key: 'name', label: 'Имя', placeholder: 'Как вас зовут' }],
  },
  {
    id: 'num-personality',
    category: 'numerology',
    title: 'Число личности',
    subtitle: 'Как вас воспринимают окружающие',
    fields: [{ kind: 'text', key: 'name', label: 'Имя', placeholder: 'Как вас зовут' }],
  },
  {
    id: 'num-compatibility',
    category: 'numerology',
    title: 'Совместимость',
    subtitle: 'Созвучие чисел двух людей',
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
    subtitle: 'Темы дня для вашего знака',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'astro-week',
    category: 'astrology',
    title: 'Прогноз на неделю',
    subtitle: 'Акценты ближайших семи дней',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'astro-month',
    category: 'astrology',
    title: 'Прогноз на месяц',
    subtitle: 'Обзор месяца: дела и отношения',
    fields: [{ kind: 'birthDate', key: 'birthDate', label: 'Дата рождения' }],
  },
  {
    id: 'astro-moon',
    category: 'astrology',
    title: 'Лунный календарь',
    subtitle: 'Фаза луны и влияние на дела',
    fields: [],
  },
  {
    id: 'astro-compatibility',
    category: 'astrology',
    title: 'Совместимость знаков',
    subtitle: 'Гармония двух знаков зодиака',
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
    subtitle: 'Солнце, Луна и асцендент',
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
    subtitle: 'Послание одной руны на сегодня',
    fields: [],
  },
  {
    id: 'rune-three',
    category: 'runes',
    title: 'Три руны',
    subtitle: 'Ситуация, действие и итог',
    fields: [],
  },
  {
    id: 'rune-question',
    category: 'runes',
    title: 'Вопрос рунам',
    subtitle: 'Прямой ответ руны на вопрос',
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