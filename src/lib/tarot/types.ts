export type TarotSuit = "cups" | "wands" | "swords" | "pentacles";

export type TarotCard = {
  id: string;
  image: string;
  number: number;
  name: string;
  arcana: "major" | "minor";
  suit?: TarotSuit;
  dailyMeaning: string;
};

export const TAROT_CARD_BACK = "/tarot/CardBacks.jpg";
