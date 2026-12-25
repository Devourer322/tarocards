import { isImplementedReadingId } from "@/lib/practices/implemented-readings";
import { performQuestionRuneReading } from "@/lib/runes/question-rune";
import { drawThreeRunes, THREE_RUNE_POSITIONS } from "@/lib/runes/three-runes";
import { drawDailyCard, drawUniqueCards, getTarotCardById } from "@/lib/tarot/cards";
import { performCelticCrossReading } from "@/lib/tarot/celtic-cross";
import { performRelationshipReading, type RelationshipFocus } from "@/lib/tarot/relationship";
import { performYesNoReading } from "@/lib/tarot/yes-no";

export type BuildReadingContextInput = Record<string, unknown>;

export type BuildReadingContextResult = {
  context: Record<string, unknown>;
  headline?: string;
  resultExtras?: Record<string, unknown>;
};

function readString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

const RELATIONSHIP_FOCUSES = new Set<RelationshipFocus>(["pair", "crush", "uncertain"]);

export function buildReadingContext(
  readingId: string,
  input: BuildReadingContextInput,
): BuildReadingContextResult | null {
  if (!isImplementedReadingId(readingId)) {
    return null;
  }

  switch (readingId) {
    case "tarot-daily": {
      const requestedId = readString(input.cardId);
      const card = requestedId ? getTarotCardById(requestedId) : drawDailyCard();
      if (!card) {
        return null;
      }
      return {
        context: { cardId: card.id },
        headline: card.name,
        resultExtras: {
          cards: [{ cardId: card.id, cardName: card.name, meaning: card.dailyMeaning }],
        },
      };
    }
    case "tarot-three": {
      const [past, present, future] = drawUniqueCards(3);
      const cardIds = [past!.id, present!.id, future!.id] as [string, string, string];
      return {
        context: { cardIds },
        headline: [past!.name, present!.name, future!.name].join(" · "),
        resultExtras: {
          cards: [
            { cardId: past!.id, cardName: past!.name, meaning: past!.dailyMeaning, position: "past", positionLabel: "Прошлое" },
            { cardId: present!.id, cardName: present!.name, meaning: present!.dailyMeaning, position: "present", positionLabel: "Настоящее" },
            { cardId: future!.id, cardName: future!.name, meaning: future!.dailyMeaning, position: "future", positionLabel: "Будущее" },
          ],
        },
      };
    }
    case "tarot-yes-no": {
      const question = readString(input.question);
      if (!question) return null;
      const spread = performYesNoReading(question);
      return {
        context: {
          question: spread.question,
          answer: spread.answer,
          cardIds: spread.cards.map((c) => c.id),
          primaryIndex: spread.primaryIndex,
        },
        headline: spread.answer,
        resultExtras: {
          question: spread.question,
          answer: spread.answer,
          primaryIndex: spread.primaryIndex,
          cards: spread.cards.map((card, index) => ({
            cardId: card.id,
            cardName: card.name,
            meaning: card.dailyMeaning,
            position: String(index),
            positionLabel: `Карта ${index + 1}`,
          })),
        },
      };
    }
    case "tarot-relationship": {
      const contextText = readString(input.context);
      const focusRaw = readString(input.focus);
      if (!contextText || !focusRaw || !RELATIONSHIP_FOCUSES.has(focusRaw as RelationshipFocus)) {
        return null;
      }
      const spread = performRelationshipReading(contextText, focusRaw as RelationshipFocus);
      return {
        context: {
          context: spread.context,
          focus: spread.focus,
          cardIds: {
            feelings: spread.feelings.id,
            obstacles: spread.obstacles.id,
            perspective: spread.perspective.id,
          },
        },
        headline: spread.feelings.name,
        resultExtras: {
          context: spread.context,
          focus: spread.focus,
          cards: [
            { cardId: spread.feelings.id, cardName: spread.feelings.name, meaning: spread.feelings.dailyMeaning, position: "feelings", positionLabel: "Чувства" },
            { cardId: spread.obstacles.id, cardName: spread.obstacles.name, meaning: spread.obstacles.dailyMeaning, position: "obstacles", positionLabel: "Препятствия" },
            { cardId: spread.perspective.id, cardName: spread.perspective.name, meaning: spread.perspective.dailyMeaning, position: "perspective", positionLabel: "Перспектива" },
          ],
        },
      };
    }
    case "tarot-celtic": {
      const question = readString(input.question);
      if (!question) return null;
      const spread = performCelticCrossReading(question);
      return {
        context: {
          question: spread.question,
          positions: spread.positions.map((p) => ({
            key: p.key,
            label: p.label,
            cardId: p.card.id,
          })),
        },
        headline: spread.positions[0]?.card.name,
        resultExtras: {
          question: spread.question,
          positions: spread.positions.map((p) => ({
            key: p.key,
            label: p.label,
            cardId: p.card.id,
            cardName: p.card.name,
          })),
        },
      };
    }
    case "num-daily":
    case "rune-daily":
    case "astro-moon":
      return { context: {} };
    case "num-destiny": {
      const birthDate = readString(input.birthDate);
      if (!birthDate) return null;
      return { context: { birthDate } };
    }
    case "num-soul":
    case "num-personality": {
      const name = readString(input.name);
      if (!name) return null;
      return { context: { name }, headline: name };
    }
    case "num-compatibility":
    case "astro-compatibility": {
      const name1 = readString(input.name1);
      const birthDate1 = readString(input.birthDate1);
      const name2 = readString(input.name2);
      const birthDate2 = readString(input.birthDate2);
      if (!name1 || !birthDate1 || !name2 || !birthDate2) return null;
      return {
        context: { name1, birthDate1, name2, birthDate2 },
        headline: `${name1} · ${name2}`,
      };
    }
    case "astro-today":
    case "astro-week":
    case "astro-month": {
      const birthDate = readString(input.birthDate);
      if (!birthDate) return null;
      return { context: { birthDate } };
    }
    case "astro-natal": {
      const birthDate = readString(input.birthDate);
      const birthTime = readString(input.birthTime);
      const cityId = readString(input.cityId);
      if (!birthDate || !birthTime || !cityId) return null;
      return { context: { birthDate, birthTime, cityId } };
    }
    case "rune-three": {
      const spread = drawThreeRunes();
      const runeIds = THREE_RUNE_POSITIONS.map(({ key }) => spread[key].id);
      return {
        context: { runeIds },
        headline: spread.situation.name,
        resultExtras: {
          runes: THREE_RUNE_POSITIONS.map(({ key, label }) => ({
            runeId: spread[key].id,
            name: spread[key].name,
            symbol: spread[key].symbol,
            position: key,
            positionLabel: label,
          })),
        },
      };
    }
    case "rune-question": {
      const question = readString(input.question);
      if (!question) return null;
      const reading = performQuestionRuneReading(question);
      return {
        context: { question: reading.question, runeId: reading.rune.id },
        headline: reading.rune.name,
        resultExtras: {
          question: reading.question,
          rune: {
            runeId: reading.rune.id,
            symbol: reading.rune.symbol,
            name: reading.rune.name,
          },
        },
      };
    }
    default:
      return null;
  }
}