import { buildMoonCalendarVerdict, getMoonCalendar } from "@/lib/astrology/moon-calendar";
import {
  buildMonthForecastVerdict,
  getMonthForecastFromInput,
} from "@/lib/astrology/month-forecast";
import {
  buildNatalChartVerdict,
  performNatalChartReading,
} from "@/lib/astrology/natal-chart";
import {
  buildSignCompatibilityVerdict,
  performSignCompatibilityReading,
} from "@/lib/astrology/sign-compatibility";
import {
  buildTodayForecastVerdict,
  getTodayForecastFromInput,
} from "@/lib/astrology/today-forecast";
import {
  buildWeekForecastVerdict,
  getWeekForecastFromInput,
} from "@/lib/astrology/week-forecast";
import {
  ASTROLOGY_SYSTEM,
  NUMEROLOGY_SYSTEM,
  RUNES_SYSTEM,
  TAROT_SYSTEM,
  withReferenceInstruction,
} from "@/lib/ai/system-prompts";
import {
  buildCompatibilityVerdict,
  performCompatibilityReading,
} from "@/lib/numerology/compatibility-number";
import {
  buildDailyNumberVerdict,
  getDailyNumber,
} from "@/lib/numerology/daily-number";
import {
  buildDestinyNumberVerdict,
  getDestinyNumber,
  parseBirthDateInput,
} from "@/lib/numerology/destiny-number";
import {
  buildPersonalityNumberVerdict,
  getPersonalityNumber,
} from "@/lib/numerology/personality-number";
import {
  buildSoulNumberVerdict,
  getSoulNumber,
} from "@/lib/numerology/soul-number";
import { ASTRO_COMPATIBILITY_READING_ID } from "@/lib/practices/results/astrology";
import { NUM_COMPATIBILITY_READING_ID } from "@/lib/practices/results/numerology";
import { RUNE_DAILY_READING_ID } from "@/lib/practices/results/runes";
import {
  TAROT_CELTIC_READING_ID,
  TAROT_DAILY_READING_ID,
  TAROT_RELATIONSHIP_READING_ID,
  TAROT_THREE_READING_ID,
  TAROT_YES_NO_READING_ID,
} from "@/lib/practices/results/tarot";
import {
  buildDailyRuneVerdict,
  getDailyRune,
} from "@/lib/runes/daily-rune";
import {
  buildQuestionRuneVerdict,
} from "@/lib/runes/question-rune";
import {
  buildThreeRuneVerdict,
} from "@/lib/runes/three-runes";
import { getRuneById, type RuneId } from "@/lib/runes/runes";
import { THREE_RUNE_POSITIONS } from "@/lib/runes/three-runes";
import { buildCelticCrossVerdict, CELTIC_CROSS_POSITIONS } from "@/lib/tarot/celtic-cross";
import {
  buildThreeCardVerdict,
  getTarotArcanaLabel,
  getTarotCardById,
  type ThreeCardSpread,
} from "@/lib/tarot/cards";
import {
  buildRelationshipVerdict,
  getRelationshipFocusLabel,
  type RelationshipFocus,
} from "@/lib/tarot/relationship";
import type { TarotCard } from "@/lib/tarot/types";
import {
  buildYesNoVerdict,
  getYesNoAnswerLabel,
  type YesNoSpread,
} from "@/lib/tarot/yes-no";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

export type ResolvedReadingPrompt = {
  system: string;
  user: string;
  fallback: string;
  maxTokens: number;
  minLength?: number;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function readString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function readStringArray(value: unknown, length: number): string[] | null {
  if (!Array.isArray(value) || value.length !== length) {
    return null;
  }

  const items = value.map(readString);

  if (items.some((item) => !item)) {
    return null;
  }

  return items as string[];
}

function loadTarotCards(ids: string[]): TarotCard[] | null {
  const cards = ids.map((id) => getTarotCardById(id));

  if (cards.some((card) => !card)) {
    return null;
  }

  return cards as TarotCard[];
}

function formatToday(): string {
  return new Date().toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function resolveTarotDaily(context: unknown): ResolvedReadingPrompt | null {
  const cardId = isRecord(context) ? readString(context.cardId) : null;
  const card = cardId ? getTarotCardById(cardId) : null;

  if (!card) {
    return null;
  }

  const fallback = card.dailyMeaning;

  return {
    system: TAROT_SYSTEM,
    user: `Дата: ${formatToday()}
Карта дня: ${card.name} (${getTarotArcanaLabel(card)})

Напиши короткое послание на сегодня: 2–3 предложения. Начни с контекста дня.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 200,
  };
}

function resolveTarotThree(context: unknown): ResolvedReadingPrompt | null {
  const cardIds = isRecord(context)
    ? readStringArray(context.cardIds, 3)
    : null;
  const cards = cardIds ? loadTarotCards(cardIds) : null;

  if (!cards) {
    return null;
  }

  const spread: ThreeCardSpread = {
    past: cards[0]!,
    present: cards[1]!,
    future: cards[2]!,
  };
  const fallback = buildThreeCardVerdict(spread);

  return {
    system: TAROT_SYSTEM,
    user: `Расклад «Три карты»:
Прошлое — ${spread.past.name}
Настоящее — ${spread.present.name}
Будущее — ${spread.future.name}

Напиши связный вердикт: три абзаца (прошлое, настоящее, будущее), по 1–2 предложения в каждом.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 480,
  };
}

function resolveTarotYesNo(
  context: unknown,
  locale: Locale,
): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const question = readString(context.question);
  const answer = readString(context.answer);
  const cardIds = readStringArray(context.cardIds, 3);
  const primaryIndex = typeof context.primaryIndex === "number" ? context.primaryIndex : null;

  if (!question || !answer || !cardIds || primaryIndex === null) {
    return null;
  }

  const cards = loadTarotCards(cardIds);

  if (!cards) {
    return null;
  }

  const spread: YesNoSpread = {
    question,
    answer: answer as YesNoSpread["answer"],
    cards: cards as YesNoSpread["cards"],
    primaryIndex,
  };
  const fallback = buildYesNoVerdict(spread, locale);
  const primary = cards[primaryIndex]!;

  return {
    system: TAROT_SYSTEM,
    user: `Вопрос: «${question}»
Вердикт карт: ${getYesNoAnswerLabel(spread.answer, locale)}
Ключевая карта: ${primary.name}

Напиши толкование: 3–4 абзаца, объясни ответ через символику карт.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 420,
  };
}

function resolveTarotRelationship(context: unknown): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const spreadContext = readString(context.context);
  const focus = readString(context.focus) as RelationshipFocus | null;
  const cardIds = isRecord(context.cardIds) ? context.cardIds : null;

  if (!spreadContext || !focus || !cardIds) {
    return null;
  }

  const feelingsId = readString(cardIds.feelings);
  const obstaclesId = readString(cardIds.obstacles);
  const perspectiveId = readString(cardIds.perspective);
  const cards = loadTarotCards([feelingsId!, obstaclesId!, perspectiveId!]);

  if (!cards) {
    return null;
  }

  const spread = {
    context: spreadContext,
    focus,
    feelings: cards[0]!,
    obstacles: cards[1]!,
    perspective: cards[2]!,
  };
  const fallback = buildRelationshipVerdict(spread);

  return {
    system: TAROT_SYSTEM,
    user: `Контекст: «${spreadContext}»
Фокус: ${getRelationshipFocusLabel(focus)}
Чувства — ${spread.feelings.name}
Препятствия — ${spread.obstacles.name}
Перспектива — ${spread.perspective.name}

Напиши толкование расклада на отношения: 4–5 абзацев.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 480,
  };
}

function resolveTarotCeltic(context: unknown): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const question = readString(context.question);
  const positions = context.positions;

  if (!question || !Array.isArray(positions) || positions.length !== 10) {
    return null;
  }

  const parsedPositions = positions.map((item) => {
    if (!isRecord(item)) {
      return null;
    }

    const key = readString(item.key);
    const label = readString(item.label);
    const cardId = readString(item.cardId);

    if (!key || !label || !cardId) {
      return null;
    }

    const card = getTarotCardById(cardId);

    if (!card) {
      return null;
    }

    const meta = CELTIC_CROSS_POSITIONS.find((item) => item.key === key);

    return {
      key: key as (typeof CELTIC_CROSS_POSITIONS)[number]["key"],
      label,
      shortLabel: meta?.shortLabel ?? label,
      card,
    };
  });

  if (parsedPositions.some((item) => !item)) {
    return null;
  }

  const spread = {
    question,
    positions: parsedPositions as import("@/lib/tarot/celtic-cross").CelticCrossSpread["positions"],
  };
  const fallback = buildCelticCrossVerdict(spread);
  const cardsList = spread.positions
    .map((position) => `${position.label} — ${position.card.name}`)
    .join("\n");

  return {
    system: TAROT_SYSTEM,
    user: `Вопрос: «${question}»
Кельтский крест:
${cardsList}

Напиши цельное толкование расклада: краткое вступление и связный текст по позициям (без нумерованных списков).${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 900,
    minLength: 80,
  };
}

function resolveNumDaily(): ResolvedReadingPrompt {
  const reading = getDailyNumber();
  const fallback = buildDailyNumberVerdict(reading);

  return {
    system: NUMEROLOGY_SYSTEM,
    user: `Дата: ${reading.formattedDate}
Число дня: ${reading.number} (${reading.title})
Акцент: ${reading.accent}

Напиши послание числа дня: 3–4 предложения.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 220,
  };
}

function resolveNumDestiny(context: unknown): ResolvedReadingPrompt | null {
  const birthDate = isRecord(context) ? readString(context.birthDate) : null;
  const parsed = birthDate ? parseBirthDateInput(birthDate) : null;

  if (!parsed) {
    return null;
  }

  const reading = getDestinyNumber(parsed);
  const fallback = buildDestinyNumberVerdict(reading);

  return {
    system: NUMEROLOGY_SYSTEM,
    user: `Число судьбы: ${reading.number} (${reading.title})

Напиши персональное толкование: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 320,
  };
}

function resolveNumSoul(context: unknown): ResolvedReadingPrompt | null {
  const name = isRecord(context) ? readString(context.name) : null;

  if (!name) {
    return null;
  }

  const reading = getSoulNumber(name);
  const fallback = buildSoulNumberVerdict(reading);

  return {
    system: NUMEROLOGY_SYSTEM,
    user: `Имя: ${reading.displayName}
Число души: ${reading.number} (${reading.title})

Напиши толкование: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 320,
  };
}

function resolveNumPersonality(context: unknown): ResolvedReadingPrompt | null {
  const name = isRecord(context) ? readString(context.name) : null;

  if (!name) {
    return null;
  }

  const reading = getPersonalityNumber(name);
  const fallback = buildPersonalityNumberVerdict(reading);

  return {
    system: NUMEROLOGY_SYSTEM,
    user: `Имя: ${reading.displayName}
Число личности: ${reading.number} (${reading.title})

Напиши толкование: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 320,
  };
}

function resolveNumCompatibility(context: unknown): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const name1 = readString(context.name1);
  const birthDate1 = readString(context.birthDate1);
  const name2 = readString(context.name2);
  const birthDate2 = readString(context.birthDate2);

  if (!name1 || !birthDate1 || !name2 || !birthDate2) {
    return null;
  }

  const reading = performCompatibilityReading(name1, birthDate1, name2, birthDate2);
  const fallback = buildCompatibilityVerdict(reading);

  return {
    system: NUMEROLOGY_SYSTEM,
    user: `Пара: ${reading.person1.displayName} и ${reading.person2.displayName}
Совместимость: ${reading.score}% (${reading.level})

Напиши толкование совместимости: 5–6 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 420,
  };
}

function resolveAstroToday(context: unknown): ResolvedReadingPrompt | null {
  const birthDate = isRecord(context) ? readString(context.birthDate) : null;

  if (!birthDate) {
    return null;
  }

  const reading = getTodayForecastFromInput(birthDate);

  if (!reading) {
    return null;
  }

  const fallback = buildTodayForecastVerdict(reading);

  return {
    system: ASTROLOGY_SYSTEM,
    user: `Знак: ${reading.sign.name}
Прогноз на сегодня (${reading.formattedDate})

Напиши прогноз: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 380,
  };
}

function resolveAstroWeek(context: unknown): ResolvedReadingPrompt | null {
  const birthDate = isRecord(context) ? readString(context.birthDate) : null;

  if (!birthDate) {
    return null;
  }

  const reading = getWeekForecastFromInput(birthDate);

  if (!reading) {
    return null;
  }

  const fallback = buildWeekForecastVerdict(reading);

  return {
    system: ASTROLOGY_SYSTEM,
    user: `Знак: ${reading.sign.name}
Неделя: ${reading.weekRange}

Напиши прогноз на неделю: 5–6 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 450,
  };
}

function resolveAstroMonth(context: unknown): ResolvedReadingPrompt | null {
  const birthDate = isRecord(context) ? readString(context.birthDate) : null;

  if (!birthDate) {
    return null;
  }

  const reading = getMonthForecastFromInput(birthDate);

  if (!reading) {
    return null;
  }

  const fallback = buildMonthForecastVerdict(reading);

  return {
    system: ASTROLOGY_SYSTEM,
    user: `Знак: ${reading.sign.name}
Месяц: ${reading.monthLabel}

Напиши прогноз на месяц: 6–7 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 500,
  };
}

function resolveAstroMoon(): ResolvedReadingPrompt {
  const reading = getMoonCalendar();
  const fallback = buildMoonCalendarVerdict(reading);

  return {
    system: ASTROLOGY_SYSTEM,
    user: `Дата: ${reading.formattedDate}
Фаза: ${reading.phaseName}

Напиши послание лунного календаря: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 320,
  };
}

function resolveAstroCompatibility(context: unknown): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const name1 = readString(context.name1);
  const birthDate1 = readString(context.birthDate1);
  const name2 = readString(context.name2);
  const birthDate2 = readString(context.birthDate2);

  if (!name1 || !birthDate1 || !name2 || !birthDate2) {
    return null;
  }

  const reading = performSignCompatibilityReading(name1, birthDate1, name2, birthDate2);
  const fallback = buildSignCompatibilityVerdict(reading);

  return {
    system: ASTROLOGY_SYSTEM,
    user: `Пара: ${reading.person1.displayName} (${reading.person1.sign.name}) и ${reading.person2.displayName} (${reading.person2.sign.name})
Совместимость: ${reading.score}%

Напиши толкование: 5–6 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 420,
  };
}

function resolveAstroNatal(context: unknown): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const birthDate = readString(context.birthDate);
  const birthTime = readString(context.birthTime);
  const cityId = readString(context.cityId);

  if (!birthDate || !birthTime || !cityId) {
    return null;
  }

  const reading = performNatalChartReading(birthDate, birthTime, cityId);

  if (!reading) {
    return null;
  }

  const fallback = buildNatalChartVerdict(reading);

  return {
    system: ASTROLOGY_SYSTEM,
    user: `Натальная карта:
Дата: ${reading.formattedBirthDate}, ${reading.formattedBirthTime}
Место: ${reading.birthPlace}
Солнце: ${reading.sun.title}
Луна: ${reading.moon.title}
Асцендент: ${reading.ascendant.title}

Напиши цельное толкование карты рождения: 8–10 предложений, связный текст.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 900,
    minLength: 80,
  };
}

function resolveRuneDaily(): ResolvedReadingPrompt {
  const reading = getDailyRune();
  const fallback = buildDailyRuneVerdict(reading);

  return {
    system: RUNES_SYSTEM,
    user: `Дата: ${reading.formattedDate}
Руна дня: ${reading.rune.name} (${reading.rune.symbol}) — ${reading.rune.title}

Напиши послание руны дня: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 280,
  };
}

function resolveRuneThree(context: unknown): ResolvedReadingPrompt | null {
  const runeIds = isRecord(context) ? readStringArray(context.runeIds, 3) : null;

  if (!runeIds) {
    return null;
  }

  const runes = runeIds.map((id) => getRuneById(id as RuneId));
  const spread = {
    situation: runes[0]!,
    action: runes[1]!,
    outcome: runes[2]!,
  };
  const fallback = buildThreeRuneVerdict(spread);
  const labels = THREE_RUNE_POSITIONS.map(
    (position) => `${position.label} — ${spread[position.key].name}`,
  ).join("\n");

  return {
    system: RUNES_SYSTEM,
    user: `Расклад из трёх рун:
${labels}

Напиши связный вердикт: три абзаца.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 450,
  };
}

function resolveRuneQuestion(context: unknown): ResolvedReadingPrompt | null {
  if (!isRecord(context)) {
    return null;
  }

  const question = readString(context.question);
  const runeId = readString(context.runeId);

  if (!question || !runeId) {
    return null;
  }

  const rune = getRuneById(runeId as RuneId);
  const reading = { question, rune };
  const fallback = buildQuestionRuneVerdict(reading);

  return {
    system: RUNES_SYSTEM,
    user: `Вопрос: «${question}»
Руна: ${rune.name} (${rune.symbol}) — ${rune.title}

Напиши ответ руны: 4–5 предложений.${withReferenceInstruction(fallback)}`,
    fallback,
    maxTokens: 320,
  };
}

export function resolveReadingPrompt(
  readingId: string,
  context: unknown,
  locale: Locale = defaultLocale,
): ResolvedReadingPrompt | null {
  switch (readingId) {
    case TAROT_DAILY_READING_ID:
      return resolveTarotDaily(context);
    case TAROT_THREE_READING_ID:
      return resolveTarotThree(context);
    case TAROT_YES_NO_READING_ID:
      return resolveTarotYesNo(context, locale);
    case TAROT_RELATIONSHIP_READING_ID:
      return resolveTarotRelationship(context);
    case TAROT_CELTIC_READING_ID:
      return resolveTarotCeltic(context);
    case "num-daily":
      return resolveNumDaily();
    case "num-destiny":
      return resolveNumDestiny(context);
    case "num-soul":
      return resolveNumSoul(context);
    case "num-personality":
      return resolveNumPersonality(context);
    case NUM_COMPATIBILITY_READING_ID:
      return resolveNumCompatibility(context);
    case "astro-today":
      return resolveAstroToday(context);
    case "astro-week":
      return resolveAstroWeek(context);
    case "astro-month":
      return resolveAstroMonth(context);
    case "astro-moon":
      return resolveAstroMoon();
    case ASTRO_COMPATIBILITY_READING_ID:
      return resolveAstroCompatibility(context);
    case "astro-natal":
      return resolveAstroNatal(context);
    case RUNE_DAILY_READING_ID:
      return resolveRuneDaily();
    case "rune-three":
      return resolveRuneThree(context);
    case "rune-question":
      return resolveRuneQuestion(context);
    default:
      return null;
  }
}
