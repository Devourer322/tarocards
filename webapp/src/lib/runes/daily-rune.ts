import { formatDailyDate } from "@/lib/numerology/daily-number";
import { getRuneByIndex, RUNES, type Rune } from "@/lib/runes/runes";

export type DailyRuneResult = {
  formattedDate: string;
  rune: Rune;
  index: number;
};

function hashDateSeed(formattedDate: string): number {
  let hash = 0;

  for (let index = 0; index < formattedDate.length; index += 1) {
    hash = (hash * 31 + formattedDate.charCodeAt(index)) >>> 0;
  }

  return hash;
}

export function getDailyRune(date = new Date()): DailyRuneResult {
  const formattedDate = formatDailyDate(date);
  const index = hashDateSeed(formattedDate) % RUNES.length;
  const rune = getRuneByIndex(index);

  return {
    formattedDate,
    rune,
    index,
  };
}

export function buildDailyRuneVerdict(result: DailyRuneResult): string {
  const { rune } = result;

  return [
    `Руна дня — ${rune.name} (${rune.symbol}). ${rune.title}.`,
    `Акцент: ${rune.accent}.`,
    "",
    rune.meaning,
    "",
    `Совет: ${rune.guidance}`,
    `Избегай: ${rune.avoid}.`,
  ].join("\n");
}

export const RUNE_CYCLE = RUNES.map((rune) => rune.symbol);
