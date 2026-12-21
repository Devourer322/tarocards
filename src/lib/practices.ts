import { services } from "@/lib/constants";

export type PracticeId = (typeof services)[number]["id"];

export type ReadingOption = {
  id: string;
  title: string;
  description: string;
  popular?: boolean;
};

export const practiceReadings: Record<PracticeId, ReadingOption[]> = {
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

export const practiceTabs = services.map((service) => ({
  id: service.id,
  title: service.title,
  symbol: service.symbol,
}));

export function getReadingTitle(practiceId: string): string {
  for (const readings of Object.values(practiceReadings)) {
    const match = readings.find((reading) => reading.id === practiceId);

    if (match) {
      return match.title;
    }
  }

  return practiceId;
}
