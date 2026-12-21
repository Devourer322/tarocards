import {
  isValidBirthDateInput,
  parseBirthDateInput,
} from "@/lib/numerology/destiny-number";
import {
  formatDisplayName,
  isValidPersonalityNameInput,
  isValidSoulNameInput,
} from "@/lib/numerology/name-numerology";
import {
  getElementLabel,
  getZodiacSign,
  type ZodiacElement,
  type ZodiacSign,
  type ZodiacSignId,
} from "@/lib/astrology/zodiac";

export type SignCompatibilityPerson = {
  displayName: string;
  sign: ZodiacSign;
};

export type SignCompatibilityResult = {
  person1: SignCompatibilityPerson;
  person2: SignCompatibilityPerson;
  score: number;
  level: string;
  title: string;
  accent: string;
  meaning: string;
  strengths: string;
  growth: string;
  elementNote: string;
};

const PAIR_SCORES: Record<string, number> = {
  "aries-aries": 78,
  "aries-taurus": 52,
  "aries-gemini": 82,
  "aries-cancer": 58,
  "aries-leo": 90,
  "aries-virgo": 55,
  "aries-libra": 74,
  "aries-scorpio": 62,
  "aries-sagittarius": 92,
  "aries-capricorn": 48,
  "aries-aquarius": 85,
  "aries-pisces": 56,
  "taurus-taurus": 84,
  "taurus-gemini": 54,
  "taurus-cancer": 88,
  "taurus-leo": 62,
  "taurus-virgo": 91,
  "taurus-libra": 72,
  "taurus-scorpio": 86,
  "taurus-sagittarius": 50,
  "taurus-capricorn": 93,
  "taurus-aquarius": 58,
  "taurus-pisces": 89,
  "gemini-gemini": 76,
  "gemini-cancer": 60,
  "gemini-leo": 80,
  "gemini-virgo": 58,
  "gemini-libra": 88,
  "gemini-scorpio": 54,
  "gemini-sagittarius": 86,
  "gemini-capricorn": 52,
  "gemini-aquarius": 91,
  "gemini-pisces": 68,
  "cancer-cancer": 82,
  "cancer-leo": 64,
  "cancer-virgo": 76,
  "cancer-libra": 58,
  "cancer-scorpio": 94,
  "cancer-sagittarius": 52,
  "cancer-capricorn": 70,
  "cancer-aquarius": 55,
  "cancer-pisces": 90,
  "leo-leo": 80,
  "leo-virgo": 56,
  "leo-libra": 82,
  "leo-scorpio": 68,
  "leo-sagittarius": 88,
  "leo-capricorn": 54,
  "leo-aquarius": 78,
  "leo-pisces": 62,
  "virgo-virgo": 79,
  "virgo-libra": 72,
  "virgo-scorpio": 84,
  "virgo-sagittarius": 58,
  "virgo-capricorn": 87,
  "virgo-aquarius": 60,
  "virgo-pisces": 76,
  "libra-libra": 81,
  "libra-scorpio": 62,
  "libra-sagittarius": 74,
  "libra-capricorn": 56,
  "libra-aquarius": 89,
  "libra-pisces": 70,
  "scorpio-scorpio": 83,
  "scorpio-sagittarius": 55,
  "scorpio-capricorn": 78,
  "scorpio-aquarius": 52,
  "scorpio-pisces": 92,
  "sagittarius-sagittarius": 79,
  "sagittarius-capricorn": 58,
  "sagittarius-aquarius": 87,
  "sagittarius-pisces": 64,
  "capricorn-capricorn": 82,
  "capricorn-aquarius": 60,
  "capricorn-pisces": 74,
  "aquarius-aquarius": 77,
  "aquarius-pisces": 66,
  "pisces-pisces": 85,
};

const SIGN_ORDER: ZodiacSignId[] = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
];

function pairKey(a: ZodiacSignId, b: ZodiacSignId): string {
  return a <= b ? `${a}-${b}` : `${b}-${a}`;
}

function getPairScore(sign1: ZodiacSignId, sign2: ZodiacSignId): number {
  return PAIR_SCORES[pairKey(sign1, sign2)] ?? 62;
}

function isOppositeSign(sign1: ZodiacSignId, sign2: ZodiacSignId): boolean {
  const index1 = SIGN_ORDER.indexOf(sign1);
  const index2 = SIGN_ORDER.indexOf(sign2);

  return Math.abs(index1 - index2) === 6;
}

function elementPairKey(a: ZodiacElement, b: ZodiacElement): string {
  return a <= b ? `${a}-${b}` : `${b}-${a}`;
}

function getElementPairNote(
  element1: ZodiacElement,
  element2: ZodiacElement,
  opposite: boolean,
): string {
  if (element1 === element2) {
    const label = getElementLabel(element1);

    return `Оба знака — стихия ${label}. Вы понимаете ритм друг друга, но важно не застрять в одном сценарии.`;
  }

  const pair = elementPairKey(element1, element2);

  if (pair === "air-fire" || pair === "earth-water") {
    return "Стихии дополняют друг друга: один вдохновляет, другой заземляет — при уважении различий это сильный союз.";
  }

  if (opposite) {
    return "Противоположные знаки на зодиакальном круге — магнитное притяжение. Различия яркие, но именно они дают рост.";
  }

  if (pair === "earth-fire" || pair === "air-water") {
    return "Стихии говорят на разных языках — один про стабильность, другой про импульс. Потребуется терпение и ясные договорённости.";
  }

  return "Энергии знаков переплетаются неочевидно — союз раскрывается через любопытство, а не через ожидания.";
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
  SignCompatibilityResult,
  "title" | "accent" | "meaning" | "strengths" | "growth"
> {
  if (score >= 90) {
    return {
      title: "Звёздное созвучие",
      accent: "притяжение · поток",
      meaning:
        "Знаки складываются естественно — будто вы говорите на одном языке энергий. Между вами легко возникает доверие и общий ритм.",
      strengths:
        "Вы усиливаете друг друга без лишних усилий: один чувствует намерения другого, а совместные решения даются легче.",
      growth:
        "Даже в гармонии важно не растворяться полностью — сохраняйте личное пространство, чтобы союз оставался живым.",
    };
  }

  if (score >= 80) {
    return {
      title: "Прочная связь",
      accent: "опора · доверие",
      meaning:
        "Знаки поддерживают друг друга — есть прочный фундамент для отношений или партнёрства. Различия скорее дополняют, чем мешают.",
      strengths:
        "Вы можете опираться друг на друга в важных решениях. Один даёт то, чего не хватает другому, и наоборот.",
      growth:
        "Следите, чтобы привычная стабильность не превратилась в застой — периодически добавляйте новизну.",
    };
  }

  if (score >= 70) {
    return {
      title: "Динамика притяжения",
      accent: "искра · движение",
      meaning:
        "Между вами живой обмен энергиями — союз развивается через диалог, общие цели и взаимное любопытство.",
      strengths:
        "Вы не даёте друг другу заскучать: различия знаков создают притяжение и повод учиться друг у друга.",
      growth:
        "Договаривайтесь о правилах заранее — тогда разница темпераментов станет ресурсом, а не источником напряжения.",
    };
  }

  if (score >= 60) {
    return {
      title: "Путь взаимного роста",
      accent: "урок · терпение",
      meaning:
        "Знаки не совпадают идеально — и в этом смысл. Такой союз учит терпению, честности и умению видеть ценность в отличиях.",
      strengths:
        "Вместе вы расширяете картину мира: то, что одному даётся легко, другому открывает новый навык или взгляд.",
      growth:
        "Не пытайтесь переделать друг друга. Уважайте разные ритмы и ищите точки соприкосновения.",
    };
  }

  return {
    title: "Союз испытаний",
    accent: "честность · выбор",
    meaning:
      "Энергии знаков сталкиваются сильнее обычного — союз потребует осознанности. Но через преодоление различий рождается глубокая связь.",
    strengths:
      "Если оба готовы работать над отношениями, вы получите редкий опыт — настоящую близость, выстраданную через понимание.",
    growth:
      "Говорите прямо о потребностях, не копите обиды. Иногда пауза полезнее, чем попытка силой сблизиться.",
  };
}

export function isValidSignCoupleInput(
  name1: string,
  birthDate1: string,
  name2: string,
  birthDate2: string,
): boolean {
  return (
    isValidSoulNameInput(name1) &&
    isValidPersonalityNameInput(name1) &&
    isValidBirthDateInput(birthDate1) &&
    isValidSoulNameInput(name2) &&
    isValidPersonalityNameInput(name2) &&
    isValidBirthDateInput(birthDate2)
  );
}

export function performSignCompatibilityReading(
  name1: string,
  birthDate1: string,
  name2: string,
  birthDate2: string,
): SignCompatibilityResult {
  const birthDateValue1 = parseBirthDateInput(birthDate1)!;
  const birthDateValue2 = parseBirthDateInput(birthDate2)!;
  const sign1 = getZodiacSign(birthDateValue1);
  const sign2 = getZodiacSign(birthDateValue2);

  const person1: SignCompatibilityPerson = {
    displayName: formatDisplayName(name1),
    sign: sign1,
  };

  const person2: SignCompatibilityPerson = {
    displayName: formatDisplayName(name2),
    sign: sign2,
  };

  const score = getPairScore(sign1.id, sign2.id);
  const profile = getCompatibilityProfile(score);
  const opposite = isOppositeSign(sign1.id, sign2.id);
  const elementNote = getElementPairNote(sign1.element, sign2.element, opposite);

  return {
    person1,
    person2,
    score,
    level: getCompatibilityLevel(score),
    elementNote,
    ...profile,
  };
}

export function buildSignCompatibilityVerdict(
  result: SignCompatibilityResult,
): string {
  const { person1, person2 } = result;

  return [
    `${person1.displayName} · ${person1.sign.symbol} ${person1.sign.name} (${getElementLabel(person1.sign.element)})`,
    `${person2.displayName} · ${person2.sign.symbol} ${person2.sign.name} (${getElementLabel(person2.sign.element)})`,
    "",
    `Совместимость — ${result.score}%. ${result.level}. ${result.title}.`,
    `Акцент: ${result.accent}.`,
    "",
    result.elementNote,
    "",
    result.meaning,
    "",
    `Сильные стороны: ${result.strengths}`,
    "",
    `На что обратить внимание: ${result.growth}`,
  ].join("\n");
}
