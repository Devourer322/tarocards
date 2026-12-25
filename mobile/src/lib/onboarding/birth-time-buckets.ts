export type BirthTimeBucket = {
  id: string;
  label: string;
  time: string;
};

/** Выбран по умолчанию на онбординге — можно сразу нажать «Далее» после даты. */
export const DEFAULT_BIRTH_TIME_BUCKET_ID = 'morning';

export const BIRTH_TIME_BUCKETS: BirthTimeBucket[] = [
  { id: 'night', label: 'Ночь (00:00–06:00)', time: '03:00' },
  { id: 'morning', label: 'Утро (06:00–12:00)', time: '09:00' },
  { id: 'afternoon', label: 'День (12:00–18:00)', time: '15:00' },
  { id: 'evening', label: 'Вечер (18:00–00:00)', time: '21:00' },
];