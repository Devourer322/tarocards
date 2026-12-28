import { resolveReadingIdFromLandingSlug } from "@/lib/landing-reading-map";
import {
  getReadingAccessUi,
  isComplimentaryReadingId,
} from "@/lib/readings/reading-access-catalog";

export type ReadingAccessTier = "basic" | "advanced" | "standard";

export type SubscriptionPlan = "FREE" | "PLUS" | "PRO";

export type UserAccessSnapshot = {
  subscriptionPlan: SubscriptionPlan;
  availablePractice: number;
  /** null — онбординг не завершён (mobile: первая карта дня). */
  onboardingCompletedAt?: string | null;
} | null;

/** Базовые расклады без списания кредитов (см. reading-access-catalog). */
export const BASIC_TAROT_READING_IDS = new Set(["tarot-three", "tarot-yes-no"]);

/** Продвинутые таро-сценарии — только Plus / Pro. */
export const ADVANCED_TAROT_READING_IDS = new Set(["tarot-relationship", "tarot-daily"]);

export const BASIC_LANDING_CATEGORY_KEYS = new Set(["core"]);

export function getLandingCategoryTier(categoryKey: string): "basic" | "advanced" {
  return BASIC_LANDING_CATEGORY_KEYS.has(categoryKey) ? "basic" : "advanced";
}

export function getReadingAccessTier(readingId: string): ReadingAccessTier {
  if (BASIC_TAROT_READING_IDS.has(readingId)) {
    return "basic";
  }

  if (ADVANCED_TAROT_READING_IDS.has(readingId)) {
    return "advanced";
  }

  return "standard";
}

export function getLandingSlugAccessTier(slug: string): "basic" | "advanced" {
  const readingId = resolveReadingIdFromLandingSlug(slug);

  if (readingId) {
    return getReadingAccessTier(readingId) === "basic" ? "basic" : "advanced";
  }

  return "advanced";
}

export function hasPremiumSubscription(user: UserAccessSnapshot): boolean {
  if (!user) {
    return false;
  }

  return user.subscriptionPlan === "PLUS" || user.subscriptionPlan === "PRO";
}

export function hasUnlimitedAiReadings(user: UserAccessSnapshot): boolean {
  return hasPremiumSubscription(user);
}

export function isComplimentaryPractice(practiceId: string): boolean {
  return isComplimentaryReadingId(practiceId);
}

export type ReadingStartGate =
  | { allowed: true; needsAuth: boolean }
  | { allowed: false; reason: "auth" | "credit" | "subscription" };

export function evaluateReadingStart(
  user: UserAccessSnapshot,
  readingId: string,
  lastRunAt: Date | null = null,
): ReadingStartGate {
  const ui = getReadingAccessUi(readingId, user, lastRunAt);

  if (!ui.canStart) {
    if (ui.badge === "Plus" || ui.requiresPremium) {
      return { allowed: false, reason: "subscription" };
    }
    return { allowed: false, reason: "credit" };
  }

  return { allowed: true, needsAuth: Boolean(user) };
}