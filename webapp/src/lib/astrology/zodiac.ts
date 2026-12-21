export type ZodiacSignId =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type ZodiacElement = "fire" | "earth" | "air" | "water";

export type ZodiacSign = {
  id: ZodiacSignId;
  name: string;
  symbol: string;
  element: ZodiacElement;
  dateRange: string;
};

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    id: "aries",
    name: "Овен",
    symbol: "♈",
    element: "fire",
    dateRange: "21 мар — 19 апр",
  },
  {
    id: "taurus",
    name: "Телец",
    symbol: "♉",
    element: "earth",
    dateRange: "20 апр — 20 мая",
  },
  {
    id: "gemini",
    name: "Близнецы",
    symbol: "♊",
    element: "air",
    dateRange: "21 мая — 20 июн",
  },
  {
    id: "cancer",
    name: "Рак",
    symbol: "♋",
    element: "water",
    dateRange: "21 июн — 22 июл",
  },
  {
    id: "leo",
    name: "Лев",
    symbol: "♌",
    element: "fire",
    dateRange: "23 июл — 22 авг",
  },
  {
    id: "virgo",
    name: "Дева",
    symbol: "♍",
    element: "earth",
    dateRange: "23 авг — 22 сен",
  },
  {
    id: "libra",
    name: "Весы",
    symbol: "♎",
    element: "air",
    dateRange: "23 сен — 22 окт",
  },
  {
    id: "scorpio",
    name: "Скорпион",
    symbol: "♏",
    element: "water",
    dateRange: "23 окт — 21 ноя",
  },
  {
    id: "sagittarius",
    name: "Стрелец",
    symbol: "♐",
    element: "fire",
    dateRange: "22 ноя — 21 дек",
  },
  {
    id: "capricorn",
    name: "Козерог",
    symbol: "♑",
    element: "earth",
    dateRange: "22 дек — 19 янв",
  },
  {
    id: "aquarius",
    name: "Водолей",
    symbol: "♒",
    element: "air",
    dateRange: "20 янв — 18 фев",
  },
  {
    id: "pisces",
    name: "Рыбы",
    symbol: "♓",
    element: "water",
    dateRange: "19 фев — 20 мар",
  },
];

const SIGN_BY_ID = Object.fromEntries(
  ZODIAC_SIGNS.map((sign) => [sign.id, sign]),
) as Record<ZodiacSignId, ZodiacSign>;

function isInRange(
  month: number,
  day: number,
  startMonth: number,
  startDay: number,
  endMonth: number,
  endDay: number,
): boolean {
  const value = month * 100 + day;
  const start = startMonth * 100 + startDay;
  const end = endMonth * 100 + endDay;

  if (start <= end) {
    return value >= start && value <= end;
  }

  return value >= start || value <= end;
}

export function getZodiacSign(date: Date): ZodiacSign {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (isInRange(month, day, 3, 21, 4, 19)) return SIGN_BY_ID.aries!;
  if (isInRange(month, day, 4, 20, 5, 20)) return SIGN_BY_ID.taurus!;
  if (isInRange(month, day, 5, 21, 6, 20)) return SIGN_BY_ID.gemini!;
  if (isInRange(month, day, 6, 21, 7, 22)) return SIGN_BY_ID.cancer!;
  if (isInRange(month, day, 7, 23, 8, 22)) return SIGN_BY_ID.leo!;
  if (isInRange(month, day, 8, 23, 9, 22)) return SIGN_BY_ID.virgo!;
  if (isInRange(month, day, 9, 23, 10, 22)) return SIGN_BY_ID.libra!;
  if (isInRange(month, day, 10, 23, 11, 21)) return SIGN_BY_ID.scorpio!;
  if (isInRange(month, day, 11, 22, 12, 21)) return SIGN_BY_ID.sagittarius!;
  if (isInRange(month, day, 12, 22, 1, 19)) return SIGN_BY_ID.capricorn!;
  if (isInRange(month, day, 1, 20, 2, 18)) return SIGN_BY_ID.aquarius!;

  return SIGN_BY_ID.pisces!;
}

export function formatForecastDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  return `${day}.${month}.${year}`;
}

export function getElementLabel(element: ZodiacElement): string {
  const labels: Record<ZodiacElement, string> = {
    fire: "огонь",
    earth: "земля",
    air: "воздух",
    water: "вода",
  };

  return labels[element];
}
