import type { Rune } from "@/lib/runes/runes";
import { drawUniqueRunes } from "@/lib/runes/runes";

export const THREE_RUNE_POSITIONS = [
  { key: "situation", label: "Ситуация" },
  { key: "action", label: "Действие" },
  { key: "outcome", label: "Итог" },
] as const;

export type ThreeRunePositionKey = (typeof THREE_RUNE_POSITIONS)[number]["key"];

export type ThreeRuneSpread = Record<ThreeRunePositionKey, Rune>;

function interpretRuneForPosition(
  rune: Rune,
  position: ThreeRunePositionKey,
): string {
  switch (position) {
    case "situation":
      return `${rune.title}. ${rune.meaning}`;
    case "action":
      return `${rune.guidance} Избегай: ${rune.avoid}`;
    case "outcome":
      return `${rune.title}. Акцент: ${rune.accent}. ${rune.meaning}`;
  }
}

export function drawThreeRunes(): ThreeRuneSpread {
  const [situation, action, outcome] = drawUniqueRunes(3);

  return {
    situation: situation!,
    action: action!,
    outcome: outcome!,
  };
}

export function buildThreeRuneVerdict(spread: ThreeRuneSpread): string {
  return THREE_RUNE_POSITIONS.map(({ key, label }) => {
    const rune = spread[key];

    return `${label} — ${rune.name} (${rune.symbol}). ${interpretRuneForPosition(rune, key)}`;
  }).join("\n\n");
}
