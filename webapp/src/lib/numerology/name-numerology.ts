export const VOWELS = new Set([
  "А",
  "Е",
  "Ё",
  "И",
  "О",
  "У",
  "Ы",
  "Э",
  "Ю",
  "Я",
  "A",
  "E",
  "I",
  "O",
  "U",
  "Y",
]);

export const LETTER_VALUES: Record<string, number> = {
  А: 1,
  Б: 2,
  В: 3,
  Г: 4,
  Д: 5,
  Е: 6,
  Ё: 6,
  Ж: 7,
  З: 8,
  И: 9,
  Й: 1,
  К: 2,
  Л: 3,
  М: 4,
  Н: 5,
  О: 6,
  П: 7,
  Р: 8,
  С: 9,
  Т: 1,
  У: 2,
  Ф: 3,
  Х: 4,
  Ц: 5,
  Ч: 6,
  Ш: 7,
  Щ: 8,
  Ъ: 9,
  Ы: 1,
  Ь: 2,
  Э: 3,
  Ю: 4,
  Я: 5,
  A: 1,
  B: 2,
  C: 3,
  D: 4,
  E: 5,
  F: 6,
  G: 7,
  H: 8,
  I: 9,
  J: 1,
  K: 2,
  L: 3,
  M: 4,
  N: 5,
  O: 6,
  P: 7,
  Q: 8,
  R: 9,
  S: 1,
  T: 2,
  U: 3,
  V: 4,
  W: 5,
  X: 6,
  Y: 7,
  Z: 8,
};

function sumDigits(value: number): number {
  return String(value)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);
}

function isMasterNumber(value: number): boolean {
  return value === 11 || value === 22 || value === 33;
}

export function reduceNameNumber(value: number): number {
  let current = value;

  while (current > 9 && !isMasterNumber(current)) {
    current = sumDigits(current);
  }

  return current;
}

export function normalizeNameInput(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .toUpperCase();
}

export function formatDisplayName(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((part) => {
      const lower = part.toLocaleLowerCase("ru-RU");
      return lower.charAt(0).toLocaleUpperCase("ru-RU") + lower.slice(1);
    })
    .join(" ");
}

export function getNameLetters(value: string): string[] {
  return [...normalizeNameInput(value).replace(/[\s-]/g, "")];
}

export function getLetterValue(char: string): number | null {
  return LETTER_VALUES[char] ?? null;
}

export function isVowel(char: string): boolean {
  return VOWELS.has(char);
}

export function isConsonant(char: string): boolean {
  return !isVowel(char) && getLetterValue(char) !== null;
}

export function isValidNameFormat(value: string): boolean {
  const normalized = normalizeNameInput(value);

  if (normalized.length < 2 || normalized.length > 80) {
    return false;
  }

  if (!/^[A-ZА-ЯЁ\s-]+$/.test(normalized)) {
    return false;
  }

  return getNameLetters(value).length >= 2;
}

export function isValidSoulNameInput(value: string): boolean {
  return isValidNameFormat(value) && getNameLetters(value).some(isVowel);
}

export function isValidPersonalityNameInput(value: string): boolean {
  return isValidNameFormat(value) && getNameLetters(value).some(isConsonant);
}
