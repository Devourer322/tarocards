import { drawUniqueCards } from "@/lib/tarot/cards";
import type { TarotCard } from "@/lib/tarot/types";

export type CelticCrossPositionKey =
  | "present"
  | "challenge"
  | "foundation"
  | "past"
  | "crown"
  | "future"
  | "self"
  | "environment"
  | "hopes"
  | "outcome";

export type CelticCrossPosition = {
  key: CelticCrossPositionKey;
  label: string;
  shortLabel: string;
  card: TarotCard;
};

export type CelticCrossSpread = {
  question: string;
  positions: CelticCrossPosition[];
};

export const CELTIC_CROSS_POSITIONS: {
  key: CelticCrossPositionKey;
  label: string;
  shortLabel: string;
}[] = [
  { key: "present", label: "Ситуация", shortLabel: "Сейчас" },
  { key: "challenge", label: "Препятствие", shortLabel: "Крест" },
  { key: "foundation", label: "Основа", shortLabel: "Корень" },
  { key: "past", label: "Недавнее прошлое", shortLabel: "Прошлое" },
  { key: "crown", label: "Сознательная цель", shortLabel: "Цель" },
  { key: "future", label: "Ближайшее будущее", shortLabel: "Будущее" },
  { key: "self", label: "Твоё отношение", shortLabel: "Ты" },
  { key: "environment", label: "Окружение", shortLabel: "Среда" },
  { key: "hopes", label: "Надежды и страхи", shortLabel: "Надежды" },
  { key: "outcome", label: "Итог", shortLabel: "Итог" },
];

export function performCelticCrossReading(question: string): CelticCrossSpread {
  const drawn = drawUniqueCards(10);

  return {
    question: question.trim(),
    positions: CELTIC_CROSS_POSITIONS.map((position, index) => ({
      ...position,
      card: drawn[index]!,
    })),
  };
}

export function buildCelticCrossVerdict(spread: CelticCrossSpread): string {
  const intro =
    "Кельтский крест раскрывает ситуацию слоями — от центра к итогу.";

  const body = spread.positions
    .map(
      (position) =>
        `${position.label} — ${position.card.name}. ${position.card.dailyMeaning}`,
    )
    .join("\n\n");

  return [intro, "", body].join("\n");
}

export function getCelticCrossCard(
  spread: CelticCrossSpread,
  key: CelticCrossPositionKey,
): CelticCrossPosition {
  return spread.positions.find((position) => position.key === key)!;
}
