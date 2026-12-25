import { isValidBirthDateInput } from '../numerology/destiny-number';

export type BirthDateParts = {
  day: string;
  month: string;
  year: string;
};

export function digitsOnly(value: string, maxLength: number): string {
  return value.replace(/\D/g, '').slice(0, maxLength);
}

const MAX_BIRTH_DAY = 31;
const MAX_BIRTH_MONTH = 12;

function sanitizeBoundedDayMonth(
  nextRaw: string,
  previous: string,
  max: number,
): string {
  const next = digitsOnly(nextRaw, 2);
  if (!next) {
    return '';
  }

  const n = Number(next);
  if (n > max) {
    return previous;
  }

  if (n < 1) {
    return next === '0' ? '0' : previous;
  }

  return next;
}

/** День 1–31; лишние цифры не принимаются. */
export function sanitizeBirthDayInput(nextRaw: string, previousDay: string): string {
  return sanitizeBoundedDayMonth(nextRaw, previousDay, MAX_BIRTH_DAY);
}

/** Месяц 1–12; лишние цифры не принимаются. */
export function sanitizeBirthMonthInput(nextRaw: string, previousMonth: string): string {
  return sanitizeBoundedDayMonth(nextRaw, previousMonth, MAX_BIRTH_MONTH);
}

export function splitBirthDateInput(isoLike: string): BirthDateParts {
  const [year, month, day] = isoLike.split('-');
  if (!year || !month || !day) {
    return { day: '', month: '', year: '' };
  }

  return {
    day: String(Number(day)),
    month: String(Number(month)),
    year,
  };
}

/** Собирает YYYY-MM-DD для API из частей (допускает неполный ввод). */
export function composeBirthDateInput(parts: BirthDateParts): string {
  const year = parts.year.trim();
  const month = parts.month.trim();
  const day = parts.day.trim();

  if (year.length !== 4 || !month || !day) {
    return '';
  }

  const mm = month.padStart(2, '0');
  const dd = day.padStart(2, '0');

  return `${year}-${mm}-${dd}`;
}

export function isCompleteBirthDateParts(parts: BirthDateParts): boolean {
  return getBirthDatePartsError(parts) === null;
}

export function getBirthDatePartsError(parts: BirthDateParts): string | null {
  const day = parts.day.trim();
  const month = parts.month.trim();
  const year = parts.year.trim();

  if (!day || !month || !year) {
    return 'Заполните день, месяц и год';
  }

  if (day === '0' || Number(day) < 1) {
    return 'День — от 1 до 31';
  }

  if (month === '0' || Number(month) < 1) {
    return 'Месяц — от 1 до 12';
  }

  if (year.length !== 4) {
    return 'Год введите четырьмя цифрами (например 1995)';
  }

  const composed = composeBirthDateInput(parts);
  if (!composed) {
    return 'Проверьте дату рождения';
  }

  if (isValidBirthDateInput(composed)) {
    return null;
  }

  const [y, m, d] = composed.split('-').map(Number);
  const date = new Date(y!, m! - 1, d!);

  if (date.getFullYear() !== y || date.getMonth() !== m! - 1 || date.getDate() !== d!) {
    return 'Такой даты не существует — проверьте день и месяц';
  }

  if (y! < 1900) {
    return 'Год не раньше 1900';
  }

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  if (date > today) {
    return 'Дата не может быть в будущем';
  }

  return 'Проверьте дату рождения';
}