export type DestinyNumberResult = {
  formattedDate: string;
  digits: number[];
  rawSum: number;
  number: number;
  title: string;
  meaning: string;
  accent: string;
};

const DESTINY_NUMBER_MEANINGS: Record<
  number,
  Pick<DestinyNumberResult, "title" | "meaning" | "accent">
> = {
  1: {
    title: "Путь лидера",
    accent: "независимость · воля",
    meaning:
      "Твоё число судьбы ведёт через личную силу и смелые решения. Жизненный путь раскрывается, когда ты доверяешь своему видению и не боишься идти первым.",
  },
  2: {
    title: "Путь союза",
    accent: "чуткость · партнёрство",
    meaning:
      "Твоя судьба связана с гармонией и совместным ростом. Сила приходит через эмпатию, дипломатичность и умение слышать других.",
  },
  3: {
    title: "Путь творца",
    accent: "слово · вдохновение",
    meaning:
      "Число судьбы зовёт к самовыражению. Ты здесь, чтобы создавать, вдохновлять и делиться радостью — твоя энергия заразительна.",
  },
  4: {
    title: "Путь строителя",
    accent: "система · надёжность",
    meaning:
      "Твой путь — через труд, порядок и устойчивость. Ты создаёшь фундамент для себя и других, превращая идеи в реальность.",
  },
  5: {
    title: "Путь искателя",
    accent: "свобода · опыт",
    meaning:
      "Судьба ведёт через перемены и расширение горизонтов. Тебе важно движение, новые впечатления и смелость выходить за привычные рамки.",
  },
  6: {
    title: "Путь хранителя",
    accent: "забота · ответственность",
    meaning:
      "Твоё число судьбы связано с любовью, семьёй и служением. Гармония приходит, когда ты поддерживаешь других, не забывая о себе.",
  },
  7: {
    title: "Путь мудреца",
    accent: "поиск · интуиция",
    meaning:
      "Жизненный путь ведёт вглубь — к знанию, духовности и внутренней правде. Тишина и наблюдение для тебя важнее суеты.",
  },
  8: {
    title: "Путь силы",
    accent: "влияние · результат",
    meaning:
      "Число судьбы про реализацию и личную мощь. Ты способен управлять ресурсами и достигать больших целей, если действуешь честно и стратегично.",
  },
  9: {
    title: "Путь завершения",
    accent: "мудрость · сострадание",
    meaning:
      "Твой путь — служить большему смыслу. Ты несёшь опыт, щедрость и способность отпускать ради нового начала.",
  },
  11: {
    title: "Путь вдохновителя",
    accent: "интуиция · просветление",
    meaning:
      "Мастер-число 11 усиливает духовную чувствительность. Твоя судьба — нести свет идеями, интуицией и примером для других.",
  },
  22: {
    title: "Путь мастера",
    accent: "масштаб · воплощение",
    meaning:
      "Мастер-число 22 даёт редкий потенциал воплощать большие замыслы. Ты способен строить то, что переживёт время.",
  },
  33: {
    title: "Путь учителя",
    accent: "сострадание · служение",
    meaning:
      "Мастер-число 33 связано с глубокой заботой и исцеляющей энергией. Твой путь — через любовь, принятие и мудрое наставничество.",
  },
};

function sumDigits(value: number): number {
  return String(value)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);
}

function isMasterNumber(value: number): boolean {
  return value === 11 || value === 22 || value === 33;
}

function reduceLifePathComponent(value: number): number {
  let current = value;

  while (current > 9 && !isMasterNumber(current)) {
    current = sumDigits(current);
  }

  return current;
}

function reduceLifePathTotal(value: number): number {
  let current = value;

  while (current > 9 && !isMasterNumber(current)) {
    current = sumDigits(current);
  }

  return current;
}

export function formatBirthDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  return `${day}.${month}.${year}`;
}

export function getDestinyNumber(birthDate: Date): DestinyNumberResult {
  const day = birthDate.getDate();
  const month = birthDate.getMonth() + 1;
  const year = birthDate.getFullYear();
  const formattedDate = formatBirthDate(birthDate);
  const digits = formattedDate.replace(/\./g, "").split("").map(Number);

  const reducedDay = reduceLifePathComponent(day);
  const reducedMonth = reduceLifePathComponent(month);
  const reducedYear = reduceLifePathComponent(year);
  const rawSum = reducedDay + reducedMonth + reducedYear;
  const number = reduceLifePathTotal(rawSum);
  const profile = DESTINY_NUMBER_MEANINGS[number]!;

  return {
    formattedDate,
    digits,
    rawSum,
    number,
    ...profile,
  };
}

export function buildDestinyNumberVerdict(result: DestinyNumberResult): string {
  return [
    `Число судьбы — ${result.number}. ${result.title}.`,
    `Акцент: ${result.accent}.`,
    "",
    result.meaning,
  ].join("\n");
}

export function isValidBirthDateInput(value: string): boolean {
  if (!value) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return false;
  }

  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  return date <= today && year >= 1900;
}

export function parseBirthDateInput(value: string): Date | null {
  if (!isValidBirthDateInput(value)) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  return new Date(year!, month! - 1, day!);
}
