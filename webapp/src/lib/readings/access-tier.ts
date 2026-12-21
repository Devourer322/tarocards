import { resolveReadingIdFromLandingSlug } from "@/lib/landing-reading-map";

export type ReadingAccessTier = "basic" | "advanced" | "standard";

export type SubscriptionPlan = "FREE" | "PLUS" | "PRO";

export type UserAccessSnapshot = {
  subscriptionPlan: SubscriptionPlan;
  availablePractice: number;
} | null;

/** Базовые расклады лендинга (категория core) — без лимита и без входа. */
export const BASIC_TAROT_READING_IDS = new Set([
  "tarot-three",
  "tarot-yes-no",
  "tarot-celtic",
]);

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
  return getReadingAccessTier(practiceId) === "basic";
}

export type ReadingStartGate =
  | { allowed: true; needsAuth: boolean }
  | { allowed: false; reason: "auth" | "credit" | "subscription" };

export function evaluateReadingStart(
  user: UserAccessSnapshot,
  readingId: string,
): ReadingStartGate {
  const tier = getReadingAccessTier(readingId);

  if (tier === "basic") {
    return { allowed: true, needsAuth: false };
  }

  if (tier === "advanced") {
    if (!user) {
      return { allowed: false, reason: "subscription" };
    }

    if (!hasPremiumSubscription(user)) {
      return { allowed: false, reason: "subscription" };
    }

    return { allowed: true, needsAuth: true };
  }

  if (!user) {
    return { allowed: false, reason: "auth" };
  }

  if (hasUnlimitedAiReadings(user)) {
    return { allowed: true, needsAuth: true };
  }

  if (user.availablePractice <= 0) {
    return { allowed: false, reason: "credit" };
  }

  return { allowed: true, needsAuth: true };
}