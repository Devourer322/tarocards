export type DailyNumberResult = {
  formattedDate: string;
  digits: number[];
  rawSum: number;
  number: number;
  title: string;
  meaning: string;
  accent: string;
};

const DAILY_NUMBER_MEANINGS: Record<
  number,
  Pick<DailyNumberResult, "title" | "meaning" | "accent">
> = {
  1: {
    title: "Импульс начала",
    accent: "действие · инициатива",
    meaning:
      "Энергия дня толкает к первому шагу. Не жди идеального момента — смелое «да» сегодня открывает новую линию событий.",
  },
  2: {
    title: "Гармония и диалог",
    accent: "партнёрство · терпение",
    meaning:
      "День просит мягкости и внимания к другим. Лучшие решения приходят через разговор, а не через напор.",
  },
  3: {
    title: "Поток творчества",
    accent: "самовыражение · радость",
    meaning:
      "Число дня усиливает вдохновение и лёгкость. Делись идеями, пробуй новое — вселенная поддерживает твою искру.",
  },
  4: {
    title: "Опора и порядок",
    accent: "структура · труд",
    meaning:
      "Сегодня сила в дисциплине и конкретных шагах. Закрепи фундамент — маленькие системные действия дадут большой результат.",
  },
  5: {
    title: "Ветер перемен",
    accent: "свобода · движение",
    meaning:
      "День несёт неожиданные повороты. Будь гибким, не цепляйся за старое — перемены несут возможности.",
  },
  6: {
    title: "Тепло заботы",
    accent: "семья · ответственность",
    meaning:
      "Энергия дня про близких и равновесие. Поддержи тех, кто рядом, и создай вокруг себя пространство доверия.",
  },
  7: {
    title: "Тишина интуиции",
    accent: "анализ · глубина",
    meaning:
      "Сегодня важнее слушать, чем спешить. Ответы приходят в паузе — дай себе время уйти от шума и услышать внутренний голос.",
  },
  8: {
    title: "Сила проявления",
    accent: "результат · влияние",
    meaning:
      "Число дня усиливает амбиции и материальную энергию. Действуй уверенно, но помни о балансе между силой и мудростью.",
  },
  9: {
    title: "Завершение цикла",
    accent: "отпускание · мудрость",
    meaning:
      "День подводит черту и освобождает место для нового. Отпусти лишнее с благодарностью — ты готов к следующей главе.",
  },
};

function sumDigits(value: number): number {
  return String(value)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);
}

function reduceToDailyNumber(value: number): number {
  let current = value;

  while (current > 9) {
    current = sumDigits(current);
  }

  return current;
}

export function formatDailyDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  return `${day}.${month}.${year}`;
}

export function getDailyNumber(date = new Date()): DailyNumberResult {
  const formattedDate = formatDailyDate(date);
  const digits = formattedDate.replace(/\./g, "").split("").map(Number);
  const rawSum = digits.reduce((total, digit) => total + digit, 0);
  const number = reduceToDailyNumber(rawSum);
  const profile = DAILY_NUMBER_MEANINGS[number]!;

  return {
    formattedDate,
    digits,
    rawSum,
    number,
    ...profile,
  };
}

export function buildDailyNumberVerdict(result: DailyNumberResult): string {
  return [
    `Число дня — ${result.number}. ${result.title}.`,
    `Акцент: ${result.accent}.`,
    "",
    result.meaning,
  ].join("\n");
}
