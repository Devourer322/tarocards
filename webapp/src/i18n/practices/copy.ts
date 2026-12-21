import type { PracticeId } from "@/lib/practices";

export type PracticeReadingCopy = {
  id: string;
  title: string;
  description: string;
  popular?: boolean;
};

export type PracticeServiceCopy = {
  id: PracticeId;
  title: string;
  symbol: string;
  description: string;
};

export type PracticeMessages = {
  services: PracticeServiceCopy[];
  readings: Record<PracticeId, PracticeReadingCopy[]>;
};

const servicesEn: PracticeServiceCopy[] = [
  {
    id: "tarot",
    title: "Tarot",
    symbol: "☽",
    description: "Classic deck spreads. Cards reveal hidden signs and point toward answers.",
  },
  {
    id: "numerology",
    title: "Numerology",
    symbol: "∞",
    description: "Life path, soul, and personality numbers from your name and birth date.",
  },
  {
    id: "astrology",
    title: "Astrology",
    symbol: "✦",
    description: "Natal chart and transits. Stars speak of character and coming cycles.",
  },
  {
    id: "runes",
    title: "Runes",
    symbol: "ᚠ",
    description: "Ancient northern symbols. Rune spreads for clarity in hard questions.",
  },
];

const servicesRu: PracticeServiceCopy[] = [
  {
    id: "tarot",
    title: "Таро",
    symbol: "☽",
    description:
      "Расклады на классической колоде. Карты откроют скрытые знаки и направят к ответу.",
  },
  {
    id: "numerology",
    title: "Нумерология",
    symbol: "∞",
    description:
      "Число судьбы, души и личности — узнай, что шепчут цифры твоего имени и даты рождения.",
  },
  {
    id: "astrology",
    title: "Астрология",
    symbol: "✦",
    description:
      "Натальная карта и транзиты планет. Звёзды расскажут о характере и предстоящих циклах.",
  },
  {
    id: "runes",
    title: "Руны",
    symbol: "ᚠ",
    description:
      "Древние символы северной мудрости. Рунический расклад для ясности в сложных вопросах.",
  },
];

const readingsRu: PracticeMessages["readings"] = {
  tarot: [
    {
      id: "tarot-daily",
      title: "Карта дня",
      description: "Одна карта на сегодня — совет, энергия дня и на что обратить внимание.",
      popular: true,
    },
    {
      id: "tarot-three",
      title: "Три карты",
      description: "Прошлое, настоящее и будущее — классический расклад по твоему вопросу.",
    },
    {
      id: "tarot-yes-no",
      title: "Да или нет",
      description: "Быстрый ответ на конкретный вопрос, когда нужна ясность.",
    },
    {
      id: "tarot-relationship",
      title: "На отношения",
      description: "Чувства, препятствия и перспектива — расклад для пары или симпатии.",
    },
    {
      id: "tarot-celtic",
      title: "Кельтский крест",
      description: "Глубокий классический расклад из десяти карт для сложных ситуаций.",
    },
  ],
  numerology: [
    {
      id: "num-daily",
      title: "Число дня",
      description: "Энергия сегодняшней даты — что усилить и чего избегать.",
      popular: true,
    },
    {
      id: "num-destiny",
      title: "Число судьбы",
      description: "Главное число жизненного пути по дате рождения.",
    },
    {
      id: "num-soul",
      title: "Число души",
      description: "Внутренние желания и мотивация — по гласным буквам имени.",
    },
    {
      id: "num-personality",
      title: "Число личности",
      description: "Как тебя воспринимают другие — по согласным буквам имени.",
    },
    {
      id: "num-compatibility",
      title: "Совместимость",
      description: "Созвучие чисел двух людей в отношениях или партнёрстве.",
    },
  ],
  astrology: [
    {
      id: "astro-today",
      title: "Прогноз на сегодня",
      description: "Настроение и ключевые темы дня для твоего знака зодиака.",
      popular: true,
    },
    {
      id: "astro-week",
      title: "Прогноз на неделю",
      description: "Главные акценты и возможности ближайших семи дней.",
    },
    {
      id: "astro-month",
      title: "Прогноз на месяц",
      description: "Общий обзор предстоящего месяца: работа, любовь, энергия.",
    },
    {
      id: "astro-moon",
      title: "Лунный календарь",
      description: "Фаза луны сегодня и как она влияет на дела и настроение.",
    },
    {
      id: "astro-compatibility",
      title: "Совместимость знаков",
      description: "Гармония двух знаков — сильные стороны и точки роста.",
    },
    {
      id: "astro-natal",
      title: "Натальная карта",
      description: "Карта рождения: Солнце, Луна, Асцендент и ключевые аспекты.",
    },
  ],
  runes: [
    {
      id: "rune-daily",
      title: "Руна дня",
      description: "Один символ и его послание — проводник на сегодня.",
      popular: true,
    },
    {
      id: "rune-three",
      title: "Три руны",
      description: "Ситуация, действие и итог — короткий рунический расклад.",
    },
    {
      id: "rune-question",
      title: "Расклад на вопрос",
      description: "Одна руна как прямой ответ на твой вопрос.",
    },
    {
      id: "rune-five",
      title: "Пять рун",
      description: "Расширенный расклад для сложного или важного решения.",
    },
  ],
};

const readingsEn: PracticeMessages["readings"] = {
  tarot: [
    {
      id: "tarot-daily",
      title: "Daily card",
      description: "One card for today — advice, energy, and what to watch for.",
      popular: true,
    },
    {
      id: "tarot-three",
      title: "Three cards",
      description: "Past, present, and future — a classic spread for your question.",
    },
    {
      id: "tarot-yes-no",
      title: "Yes or no",
      description: "A quick answer when you need clarity.",
    },
    {
      id: "tarot-relationship",
      title: "Relationships",
      description: "Feelings, blocks, and outlook — for couples or crushes.",
    },
    {
      id: "tarot-celtic",
      title: "Celtic cross",
      description: "Deep ten-card classic for complex situations.",
    },
  ],
  numerology: [
    {
      id: "num-daily",
      title: "Number of the day",
      description: "Today's date energy — what to lean into and what to avoid.",
      popular: true,
    },
    {
      id: "num-destiny",
      title: "Life path",
      description: "Your main life-path number from birth date.",
    },
    {
      id: "num-soul",
      title: "Soul urge",
      description: "Inner drive from the vowels in your name.",
    },
    {
      id: "num-personality",
      title: "Personality",
      description: "How others see you — from consonants in your name.",
    },
    {
      id: "num-compatibility",
      title: "Compatibility",
      description: "How two people's numbers harmonize.",
    },
  ],
  astrology: [
    {
      id: "astro-today",
      title: "Today",
      description: "Mood and themes for your zodiac sign today.",
      popular: true,
    },
    {
      id: "astro-week",
      title: "This week",
      description: "Key themes for the next seven days.",
    },
    {
      id: "astro-month",
      title: "This month",
      description: "Overview of work, love, and energy ahead.",
    },
    {
      id: "astro-moon",
      title: "Moon calendar",
      description: "Today's moon phase and its effect on mood and tasks.",
    },
    {
      id: "astro-compatibility",
      title: "Sign compatibility",
      description: "Harmony between two signs — strengths and growth edges.",
    },
    {
      id: "astro-natal",
      title: "Natal chart",
      description: "Birth chart: Sun, Moon, Ascendant, and major aspects.",
    },
  ],
  runes: [
    {
      id: "rune-daily",
      title: "Rune of the day",
      description: "One symbol and its message as a guide for today.",
      popular: true,
    },
    {
      id: "rune-three",
      title: "Three runes",
      description: "Situation, action, and outcome.",
    },
    {
      id: "rune-question",
      title: "Question spread",
      description: "One rune as a direct answer.",
    },
    {
      id: "rune-five",
      title: "Five runes",
      description: "Expanded spread for important decisions.",
    },
  ],
};

export const practicesEn: PracticeMessages = {
  services: servicesEn,
  readings: readingsEn,
};

export const practicesRu: PracticeMessages = {
  services: servicesRu,
  readings: readingsRu,
};