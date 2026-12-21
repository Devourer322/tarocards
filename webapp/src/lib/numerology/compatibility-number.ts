import {
  getDestinyNumber,
  parseBirthDateInput,
  isValidBirthDateInput,
} from "@/lib/numerology/destiny-number";
import { isValidSoulNameInput, isValidPersonalityNameInput, formatDisplayName } from "@/lib/numerology/name-numerology";
import { getPersonalityNumber } from "@/lib/numerology/personality-number";
import { getSoulNumber } from "@/lib/numerology/soul-number";

export type CompatibilityPerson = {
  displayName: string;
  destinyNumber: number;
  soulNumber: number;
  personalityNumber: number;
};

export type CompatibilityResult = {
  person1: CompatibilityPerson;
  person2: CompatibilityPerson;
  score: number;
  level: string;
  title: string;
  accent: string;
  meaning: string;
  strengths: string;
  growth: string;
};

const PAIR_SCORES: Record<string, number> = {
  "1-1": 92,
  "1-2": 72,
  "1-3": 78,
  "1-4": 54,
  "1-5": 88,
  "1-6": 70,
  "1-7": 84,
  "1-8": 58,
  "1-9": 76,
  "2-2": 90,
  "2-3": 74,
  "2-4": 80,
  "2-5": 68,
  "2-6": 94,
  "2-7": 72,
  "2-8": 86,
  "2-9": 79,
  "3-3": 88,
  "3-4": 62,
  "3-5": 74,
  "3-6": 91,
  "3-7": 70,
  "3-8": 64,
  "3-9": 93,
  "4-4": 85,
  "4-5": 52,
  "4-6": 82,
  "4-7": 68,
  "4-8": 89,
  "4-9": 66,
  "5-5": 84,
  "5-6": 71,
  "5-7": 83,
  "5-8": 60,
  "5-9": 77,
  "6-6": 92,
  "6-7": 74,
  "6-8": 81,
  "6-9": 90,
  "7-7": 86,
  "7-8": 65,
  "7-9": 80,
  "8-8": 88,
  "8-9": 72,
  "9-9": 91,
  "1-11": 82,
  "2-11": 88,
  "3-11": 85,
  "4-11": 60,
  "5-11": 80,
  "6-11": 90,
  "7-11": 92,
  "8-11": 62,
  "9-11": 86,
  "11-11": 94,
  "2-22": 84,
  "4-22": 90,
  "6-22": 88,
  "8-22": 86,
  "22-22": 93,
  "6-33": 95,
  "9-33": 92,
  "11-33": 94,
  "33-33": 96,
};

function pairKey(a: number, b: number): string {
  return a <= b ? `${a}-${b}` : `${b}-${a}`;
}

function getPairScore(a: number, b: number): number {
  const key = pairKey(a, b);

  if (PAIR_SCORES[key]) {
    return PAIR_SCORES[key]!;
  }

  const diff = Math.abs(normalizeNumber(a) - normalizeNumber(b));

  if (diff === 0) {
    return 92;
  }

  if (diff === 1) {
    return 78;
  }

  if (diff === 2) {
    return 70;
  }

  if (diff === 3) {
    return 64;
  }

  if (diff === 4) {
    return 58;
  }

  return 62;
}

function normalizeNumber(value: number): number {
  if (value === 11) {
    return 2;
  }

  if (value === 22) {
    return 4;
  }

  if (value === 33) {
    return 6;
  }

  return value;
}

function getCompatibilityLevel(score: number): string {
  if (score >= 90) {
    return "Редкая гармония";
  }

  if (score >= 80) {
    return "Сильный союз";
  }

  if (score >= 70) {
    return "Живой союз";
  }

  if (score >= 60) {
    return "Союз роста";
  }

  return "Союз уроков";
}

function getCompatibilityProfile(score: number): Pick<
  CompatibilityResult,
  "title" | "accent" | "meaning" | "strengths" | "growth"
> {
  if (score >= 90) {
    return {
      title: "Созвучные пути",
      accent: "понимание · поток",
      meaning:
        "Числа двух людей складываются естественно — будто вы говорите на одном языке энергий. Между вами легко возникает доверие, общий ритм и ощущение «мы на одной волне».",
      strengths:
        "Вы усиливаете друг друга без лишних усилий: один чувствует намерения другого, а совместные решения даются легче, чем в одиночку.",
      growth:
        "Даже в гармонии важно не растворяться полностью — сохраняйте личное пространство, чтобы союз оставался живым.",
    };
  }

  if (score >= 80) {
    return {
      title: "Прочная связь",
      accent: "опора · доверие",
      meaning:
        "Ваши числа поддерживают друг друга — есть прочный фундамент для отношений или партнёрства. Различия скорее дополняют, чем мешают.",
      strengths:
        "Вы можете опираться друг на друга в важных решениях. Один даёт то, чего не хватает другому, и наоборот.",
      growth:
        "Следите за тем, чтобы привычная стабильность не превратилась в застой — периодически добавляйте новизну.",
    };
  }

  if (score >= 70) {
    return {
      title: "Динамика притяжения",
      accent: "искра · движение",
      meaning:
        "Между вами есть живой обмен энергиями — союз развивается через диалог, общие цели и взаимное любопытство друг к другу.",
      strengths:
        "Вы не даёте друг другу заскучать: различия чисел создают притяжение и повод учиться друг у друга.",
      growth:
        "Договаривайтесь о правилах заранее — тогда разница темпераментов станет ресурсом, а не источником напряжения.",
    };
  }

  if (score >= 60) {
    return {
      title: "Путь взаимного роста",
      accent: "урок · терпение",
      meaning:
        "Числа не совпадают идеально — и в этом смысл. Такой союз учит терпению, честности и умению видеть ценность в отличиях.",
      strengths:
        "Вместе вы расширяете картину мира: то, что одному даётся легко, другому открывает новый навык или взгляд.",
      growth:
        "Не пытайтесь переделать друг друга. Уважайте разные ритмы и ищите точки соприкосновения, а не полное совпадение.",
    };
  }

  return {
    title: "Союз испытаний",
    accent: "честность · выбор",
    meaning:
      "Энергии чисел сталкиваются сильнее обычного — союз потребует осознанности. Но именно через преодоление различий рождается глубокая связь.",
    strengths:
      "Если оба готовы работать над отношениями, вы получите редкий опыт — настоящую близость, выстраданную через понимание.",
    growth:
      "Говорите прямо о потребностях, не копите обиды. Иногда пауза и дистанция полезнее, чем попытка силой сблизиться.",
  };
}

export function isValidCoupleName(value: string): boolean {
  return isValidSoulNameInput(value) && isValidPersonalityNameInput(value);
}

export function isValidCoupleInput(
  name1: string,
  birthDate1: string,
  name2: string,
  birthDate2: string,
): boolean {
  return (
    isValidCoupleName(name1) &&
    isValidBirthDateInput(birthDate1) &&
    isValidCoupleName(name2) &&
    isValidBirthDateInput(birthDate2)
  );
}

export function performCompatibilityReading(
  name1: string,
  birthDate1: string,
  name2: string,
  birthDate2: string,
): CompatibilityResult {
  const birthDateValue1 = parseBirthDateInput(birthDate1)!;
  const birthDateValue2 = parseBirthDateInput(birthDate2)!;

  const person1: CompatibilityPerson = {
    displayName: formatDisplayName(name1),
    destinyNumber: getDestinyNumber(birthDateValue1).number,
    soulNumber: getSoulNumber(name1).number,
    personalityNumber: getPersonalityNumber(name1).number,
  };

  const person2: CompatibilityPerson = {
    displayName: formatDisplayName(name2),
    destinyNumber: getDestinyNumber(birthDateValue2).number,
    soulNumber: getSoulNumber(name2).number,
    personalityNumber: getPersonalityNumber(name2).number,
  };

  const destinyScore = getPairScore(person1.destinyNumber, person2.destinyNumber);
  const soulScore = getPairScore(person1.soulNumber, person2.soulNumber);
  const personalityScore = getPairScore(
    person1.personalityNumber,
    person2.personalityNumber,
  );

  const score = Math.round(
    destinyScore * 0.5 + soulScore * 0.25 + personalityScore * 0.25,
  );
  const profile = getCompatibilityProfile(score);

  return {
    person1,
    person2,
    score,
    level: getCompatibilityLevel(score),
    ...profile,
  };
}

export function buildCompatibilityVerdict(result: CompatibilityResult): string {
  const { person1, person2 } = result;

  return [
    `${person1.displayName} · судьба ${person1.destinyNumber}, душа ${person1.soulNumber}, личность ${person1.personalityNumber}`,
    `${person2.displayName} · судьба ${person2.destinyNumber}, душа ${person2.soulNumber}, личность ${person2.personalityNumber}`,
    "",
    `Совместимость — ${result.score}%. ${result.level}. ${result.title}.`,
    `Акцент: ${result.accent}.`,
    "",
    result.meaning,
    "",
    `Сильные стороны: ${result.strengths}`,
    "",
    `На что обратить внимание: ${result.growth}`,
  ].join("\n");
}
