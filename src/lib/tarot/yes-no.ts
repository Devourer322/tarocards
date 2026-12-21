import { drawUniqueCards } from "@/lib/tarot/cards";
import type { TarotCard } from "@/lib/tarot/types";

export type YesNoPolarity = "yes" | "no" | "neutral";

export type YesNoSpread = {
  question: string;
  answer: YesNoPolarity;
  cards: [TarotCard, TarotCard, TarotCard];
  primaryIndex: number;
};

const MAJOR_POLARITY: Record<string, YesNoPolarity> = {
  fool: "yes",
  magician: "yes",
  "high-priestess": "neutral",
  empress: "yes",
  emperor: "yes",
  hierophant: "neutral",
  lovers: "yes",
  chariot: "yes",
  strength: "yes",
  hermit: "neutral",
  "wheel-of-fortune": "yes",
  justice: "neutral",
  "hanged-man": "neutral",
  death: "neutral",
  temperance: "yes",
  devil: "no",
  tower: "no",
  star: "yes",
  moon: "neutral",
  sun: "yes",
  judgement: "yes",
  world: "yes",
};

export function getCardPolarity(card: TarotCard): YesNoPolarity {
  if (card.arcana === "major") {
    return MAJOR_POLARITY[card.id] ?? "neutral";
  }

  const { suit, number } = card;

  if (suit === "swords" && (number === 5 || number === 9 || number === 10)) {
    return "no";
  }

  if (suit === "wands" && number === 5) {
    return "no";
  }

  if (suit === "cups" && number === 5) {
    return "neutral";
  }

  if (number === 1 || number === 6 || number === 9 || number === 10) {
    return "yes";
  }

  if (number === 2 || number === 3 || number === 4) {
    return suit === "swords" ? "neutral" : "yes";
  }

  if (number === 7 || number === 8) {
    return suit === "swords" ? "no" : "neutral";
  }

  return "neutral";
}

export function getYesNoAnswerLabel(answer: YesNoPolarity): string {
  if (answer === "yes") {
    return "Да";
  }

  if (answer === "no") {
    return "Нет";
  }

  return "Пока нет ясности";
}

function resolveAnswer(polarities: YesNoPolarity[]): YesNoPolarity {
  const yesCount = polarities.filter((polarity) => polarity === "yes").length;
  const noCount = polarities.filter((polarity) => polarity === "no").length;

  if (yesCount >= 2) {
    return "yes";
  }

  if (noCount >= 2) {
    return "no";
  }

  if (yesCount === 1 && noCount === 0) {
    return "yes";
  }

  if (noCount === 1 && yesCount === 0) {
    return "no";
  }

  return "neutral";
}

export function performYesNoReading(question: string): YesNoSpread {
  const drawn = drawUniqueCards(3);
  const cards = [drawn[0]!, drawn[1]!, drawn[2]!] as [
    TarotCard,
    TarotCard,
    TarotCard,
  ];
  const polarities = cards.map(getCardPolarity);
  const answer = resolveAnswer(polarities);

  const matchingIndex = polarities.findIndex((polarity) => polarity === answer);
  const strongestIndex = polarities.reduce<number>(
    (bestIndex, polarity, index) => {
      if (polarity !== answer) {
        return bestIndex;
      }

      if (polarity === "neutral") {
        return bestIndex;
      }

      return index;
    },
    -1,
  );

  const primaryIndex =
    strongestIndex >= 0 ? strongestIndex : matchingIndex >= 0 ? matchingIndex : 0;

  return {
    question: question.trim(),
    answer,
    cards,
    primaryIndex,
  };
}

export function buildYesNoVerdict(spread: YesNoSpread): string {
  const primary = spread.cards[spread.primaryIndex]!;
  const associated = spread.cards.filter(
    (_, index) => index !== spread.primaryIndex,
  );

  const lead =
    spread.answer === "yes"
      ? "Карты склоняются к ответу «да»."
      : spread.answer === "no"
        ? "Карты склоняются к ответу «нет»."
        : "Ответ пока не определён — вселенная советует наблюдать и не торопиться.";

  return [
    lead,
    "",
    `Ключевая карта — ${primary.name}. ${primary.dailyMeaning}`,
    "",
    `С ней резонируют ${associated.map((card) => card.name).join(" и ")} — они подчёркивают оттенок ответа на твой вопрос.`,
  ].join("\n");
}
