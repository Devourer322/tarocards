import type { PracticeType } from "@prisma/client";
import type { PublicUser } from "@/lib/db/users";
import type { PracticeId } from "@/lib/practices";
import type { PublicPractice } from "@/lib/practices/types";
import { hasPremiumSubscription } from "@/lib/readings/access-tier";

const PRACTICE_TYPES: PracticeType[] = ["TAROT", "NUMEROLOGY", "ASTROLOGY", "RUNES"];

export type ProfileStats = {
  total: number;
  byType: Record<PracticeType, number>;
  lastPractice: PublicPractice | null;
  triedTypes: Set<PracticeType>;
};

export type ProfileRecommendationKind =
  | "start_first"
  | "try_numerology"
  | "try_astrology"
  | "try_runes"
  | "add_birth_date"
  | "daily_ritual";

export type ProfileRecommendation = {
  kind: ProfileRecommendationKind;
  readingId: string;
  practiceId: PracticeId;
};

function emptyByType(): Record<PracticeType, number> {
  return { TAROT: 0, NUMEROLOGY: 0, ASTROLOGY: 0, RUNES: 0 };
}

export function deriveProfileStats(practices: PublicPractice[]): ProfileStats {
  const byType = emptyByType();

  for (const practice of practices) {
    byType[practice.type] += 1;
  }

  const sorted = [...practices].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const triedTypes = new Set<PracticeType>();
  for (const type of PRACTICE_TYPES) {
    if (byType[type] > 0) {
      triedTypes.add(type);
    }
  }

  return {
    total: practices.length,
    byType,
    lastPractice: sorted[0] ?? null,
    triedTypes,
  };
}

export function pickNextRecommendation(
  stats: ProfileStats,
  user: Pick<PublicUser, "birthDate" | "subscriptionPlan" | "availablePractice">,
): ProfileRecommendation {
  if (stats.total === 0) {
    return { kind: "start_first", readingId: "tarot-three", practiceId: "tarot" };
  }

  if (!stats.triedTypes.has("NUMEROLOGY")) {
    return { kind: "try_numerology", readingId: "num-destiny", practiceId: "numerology" };
  }

  if (!stats.triedTypes.has("ASTROLOGY")) {
    return { kind: "try_astrology", readingId: "astro-today", practiceId: "astrology" };
  }

  if (!stats.triedTypes.has("RUNES")) {
    return { kind: "try_runes", readingId: "rune-daily", practiceId: "runes" };
  }

  if (!user.birthDate) {
    return { kind: "add_birth_date", readingId: "num-destiny", practiceId: "numerology" };
  }

  const premium = hasPremiumSubscription({
    subscriptionPlan: user.subscriptionPlan,
    availablePractice: user.availablePractice,
  });

  return {
    kind: "daily_ritual",
    readingId: premium ? "tarot-daily" : "num-daily",
    practiceId: premium ? "tarot" : "numerology",
  };
}