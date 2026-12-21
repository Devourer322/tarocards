import {
  formatDisplayName,
  getLetterValue,
  getNameLetters,
  isValidPersonalityNameInput,
  isConsonant,
  normalizeNameInput,
  reduceNameNumber,
} from "@/lib/numerology/name-numerology";

export type PersonalityNumberResult = {
  displayName: string;
  consonants: string[];
  consonantValues: number[];
  rawSum: number;
  number: number;
  title: string;
  meaning: string;
  accent: string;
};

const PERSONALITY_NUMBER_MEANINGS: Record<
  number,
  Pick<PersonalityNumberResult, "title" | "meaning" | "accent">
> = {
  1: {
    title: "Образ лидера",
    accent: "сила · уверенность",
    meaning:
      "Окружающие видят в тебе человека решительного и самостоятельного. Ты производишь впечатление того, кто знает, чего хочет, и не боится брать инициативу.",
  },
  2: {
    title: "Образ миротворца",
    accent: "мягкость · такт",
    meaning:
      "Тебя воспринимают как чуткого и дипломатичного собеседника. Люди чувствуют рядом с тобой спокойствие и готовность слышать без осуждения.",
  },
  3: {
    title: "Образ вдохновителя",
    accent: "обаяние · лёгкость",
    meaning:
      "Ты сияешь в обществе — живой, творческий, с чувством юмора. Окружающие видят в тебе источник идей и позитивной энергии.",
  },
  4: {
    title: "Образ опоры",
    accent: "надёжность · порядок",
    meaning:
      "На тебя можно положиться — так тебя видят другие. Ты производишь впечатление собранного, практичного человека, который держит слово.",
  },
  5: {
    title: "Образ авантюриста",
    accent: "энергия · свобода",
    meaning:
      "Ты кажешься динамичным и непредсказуемым — тем, кто не застревает в рутине. Окружающие чувствуют в тебе дух приключений и лёгкость на подъём.",
  },
  6: {
    title: "Образ хранителя",
    accent: "тепло · забота",
    meaning:
      "Тебя воспринимают как человека семейного и ответственного. Рядом с тобой чувствуют защиту, уют и искреннюю заботу о близких.",
  },
  7: {
    title: "Образ мыслителя",
    accent: "глубина · загадка",
    meaning:
      "Окружающие видят в тебе интроверта с внутренним миром. Ты производишь впечатление мудрого наблюдателя, который не спешит с выводами.",
  },
  8: {
    title: "Образ власти",
    accent: "статус · влияние",
    meaning:
      "Ты выглядишь сильным и амбициозным — человеком, который умеет добиваться результата. Другие ощущают твою уверенность и организаторский дар.",
  },
  9: {
    title: "Образ мудреца",
    accent: "благородство · свет",
    meaning:
      "Тебя воспринимают как щедрого и сострадательного человека с широкой душой. Окружающие видят в тебе того, кто умеет принимать и прощать.",
  },
  11: {
    title: "Образ провидца",
    accent: "магнетизм · интуиция",
    meaning:
      "Мастер-число 11 усиливает харизму и тонкую чувствительность. Ты производишь впечатление человека, который видит больше, чем говорит.",
  },
  22: {
    title: "Образ стратега",
    accent: "масштаб · авторитет",
    meaning:
      "Мастер-число 22 делает тебя заметным и внушительным. Окружающие видят в тебе того, кто способен вести за собой и воплощать большие планы.",
  },
  33: {
    title: "Образ наставника",
    accent: "свет · принятие",
    meaning:
      "Мастер-число 33 создаёт образ исцеляющей личности. Тебя воспринимают как человека, к которому идут за поддержкой, мудростью и теплом.",
  },
};

export function isValidNameInput(value: string): boolean {
  return isValidPersonalityNameInput(value);
}

export function getPersonalityNumber(name: string): PersonalityNumberResult {
  const displayName = formatDisplayName(name);
  normalizeNameInput(name);
  const consonants: string[] = [];
  const consonantValues: number[] = [];

  for (const char of getNameLetters(name)) {
    if (!isConsonant(char)) {
      continue;
    }

    const value = getLetterValue(char);

    if (!value) {
      continue;
    }

    consonants.push(char);
    consonantValues.push(value);
  }

  const rawSum = consonantValues.reduce((total, value) => total + value, 0);
  const number = reduceNameNumber(rawSum);
  const profile = PERSONALITY_NUMBER_MEANINGS[number]!;

  return {
    displayName,
    consonants,
    consonantValues,
    rawSum,
    number,
    ...profile,
  };
}

export function buildPersonalityNumberVerdict(
  result: PersonalityNumberResult,
): string {
  return [
    `Число личности — ${result.number}. ${result.title}.`,
    `Акцент: ${result.accent}.`,
    "",
    result.meaning,
  ].join("\n");
}
