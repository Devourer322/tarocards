export type RuneId =
  | "fehu"
  | "uruz"
  | "thurisaz"
  | "ansuz"
  | "raidho"
  | "kenaz"
  | "gebo"
  | "wunjo"
  | "hagalaz"
  | "nauthiz"
  | "isa"
  | "jera"
  | "eihwaz"
  | "perthro"
  | "algiz"
  | "sowilo"
  | "tiwaz"
  | "berkano"
  | "ehwaz"
  | "mannaz"
  | "laguz"
  | "ingwaz"
  | "dagaz"
  | "othala";

export type Rune = {
  id: RuneId;
  symbol: string;
  name: string;
  title: string;
  accent: string;
  meaning: string;
  guidance: string;
  avoid: string;
};
