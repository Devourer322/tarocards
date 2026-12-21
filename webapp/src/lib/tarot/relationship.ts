import { drawUniqueCards } from "@/lib/tarot/cards";
import type { TarotCard } from "@/lib/tarot/types";

export type RelationshipFocus = "pair" | "crush" | "uncertain";

export type RelationshipSpread = {
  context: string;
  focus: RelationshipFocus;
  feelings: TarotCard;
  obstacles: TarotCard;
  perspective: TarotCard;
};

const FOCUS_INTRO: Record<RelationshipFocus, string> = {
  pair: "В раскладе для пары карты показывают общую динамику связи.",
  crush: "В раскладе на симпатию карты отражают притяжение и скрытые сигналы.",
  uncertain:
    "В раскладе при неопределённости карты подсвечивают, что важно заметить сейчас.",
};

export function getRelationshipFocusLabel(focus: RelationshipFocus): string {
  if (focus === "pair") {
    return "Пара";
  }

  if (focus === "crush") {
    return "Симпатия";
  }

  return "Неопределённость";
}

export function performRelationshipReading(
  context: string,
  focus: RelationshipFocus,
): RelationshipSpread {
  const drawn = drawUniqueCards(3);

  return {
    context: context.trim(),
    focus,
    feelings: drawn[0]!,
    obstacles: drawn[1]!,
    perspective: drawn[2]!,
  };
}

export function buildRelationshipVerdict(spread: RelationshipSpread): string {
  return [
    FOCUS_INTRO[spread.focus],
    "",
    `Чувства — ${spread.feelings.name}. ${spread.feelings.dailyMeaning}`,
    `Препятствия — ${spread.obstacles.name}. ${spread.obstacles.dailyMeaning}`,
    `Перспектива — ${spread.perspective.name}. ${spread.perspective.dailyMeaning}`,
  ].join("\n\n");
}
