import type { PracticeResultPayload } from "@/lib/db/practice-category";
import type { CelticCrossSpread } from "@/lib/tarot/celtic-cross";
import {
  buildThreeCardVerdict,
  type ThreeCardSpread,
} from "@/lib/tarot/cards";
import type { RelationshipSpread } from "@/lib/tarot/relationship";
import type { TarotCard } from "@/lib/tarot/types";
import type { YesNoSpread } from "@/lib/tarot/yes-no";
import { createPracticeResult } from "@/lib/practices/results/common";

export const TAROT_DAILY_READING_ID = "tarot-daily" as const;
export const TAROT_THREE_READING_ID = "tarot-three" as const;
export const TAROT_YES_NO_READING_ID = "tarot-yes-no" as const;
export const TAROT_RELATIONSHIP_READING_ID = "tarot-relationship" as const;
export const TAROT_CELTIC_READING_ID = "tarot-celtic" as const;

export type TarotCardSnapshot = {
  cardId: string;
  cardName: string;
  meaning: string;
  position?: string;
  positionLabel?: string;
};

export type TarotDailyResult = PracticeResultPayload & {
  readingId: typeof TAROT_DAILY_READING_ID;
  cards: [TarotCardSnapshot];
};

function snapshotTarotCard(
  card: TarotCard,
  meaning: string,
  position?: string,
  positionLabel?: string,
): TarotCardSnapshot {
  return {
    cardId: card.id,
    cardName: card.name,
    meaning,
    ...(position ? { position } : {}),
    ...(positionLabel ? { positionLabel } : {}),
  };
}

export function buildTarotDailyResult(
  card: TarotCard,
  meaning?: string,
): TarotDailyResult {
  const resolvedMeaning = meaning ?? card.dailyMeaning;

  return createPracticeResult(TAROT_DAILY_READING_ID, resolvedMeaning, {
    cards: [snapshotTarotCard(card, resolvedMeaning)],
  }) as TarotDailyResult;
}

export function buildTarotThreeResult(
  spread: ThreeCardSpread,
  summary?: string,
): PracticeResultPayload {
  const resolvedSummary = summary ?? buildThreeCardVerdict(spread);

  return createPracticeResult(TAROT_THREE_READING_ID, resolvedSummary, {
    cards: [
      snapshotTarotCard(spread.past, spread.past.dailyMeaning, "past", "Прошлое"),
      snapshotTarotCard(
        spread.present,
        spread.present.dailyMeaning,
        "present",
        "Настоящее",
      ),
      snapshotTarotCard(spread.future, spread.future.dailyMeaning, "future", "Будущее"),
    ],
  });
}

export function buildTarotYesNoResult(
  spread: YesNoSpread,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(TAROT_YES_NO_READING_ID, summary, {
    question: spread.question,
    answer: spread.answer,
    primaryIndex: spread.primaryIndex,
    cards: spread.cards.map((card, index) =>
      snapshotTarotCard(card, card.dailyMeaning, String(index), `Карта ${index + 1}`),
    ),
  });
}

export function buildTarotRelationshipResult(
  spread: RelationshipSpread,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(TAROT_RELATIONSHIP_READING_ID, summary, {
    context: spread.context,
    focus: spread.focus,
    cards: [
      snapshotTarotCard(
        spread.feelings,
        spread.feelings.dailyMeaning,
        "feelings",
        "Чувства",
      ),
      snapshotTarotCard(
        spread.obstacles,
        spread.obstacles.dailyMeaning,
        "obstacles",
        "Препятствия",
      ),
      snapshotTarotCard(
        spread.perspective,
        spread.perspective.dailyMeaning,
        "perspective",
        "Перспектива",
      ),
    ],
  });
}

export function buildTarotCelticResult(
  spread: CelticCrossSpread,
  summary: string,
): PracticeResultPayload {
  return createPracticeResult(TAROT_CELTIC_READING_ID, summary, {
    question: spread.question,
    cards: spread.positions.map((position) =>
      snapshotTarotCard(
        position.card,
        position.card.dailyMeaning,
        position.key,
        position.label,
      ),
    ),
  });
}

export function isTarotDailyResult(value: unknown): value is TarotDailyResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const record = value as Partial<TarotDailyResult>;

  return (
    record.version === 1 &&
    record.readingId === TAROT_DAILY_READING_ID &&
    typeof record.summary === "string" &&
    Array.isArray(record.cards) &&
    record.cards.length === 1 &&
    typeof record.cards[0]?.cardId === "string"
  );
}
