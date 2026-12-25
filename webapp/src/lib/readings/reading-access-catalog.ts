import type { ImplementedReadingId } from "@/lib/practices/implemented-readings";
import { IMPLEMENTED_READING_IDS } from "@/lib/practices/implemented-readings";
import type { SubscriptionPlan } from "@/lib/readings/access-tier";
import { hasPremiumSubscription, type UserAccessSnapshot } from "@/lib/readings/access-tier";

export type FreeAccessKind = "premium_only" | "free_daily" | "free_weekly" | "free_unlimited";

export type ReadingAccessUi = {
  badge: string | null;
  canStart: boolean;
  blockMessage: string | null;
  /** Практика относится к премиум-каталогу (для UI на mobile). */
  requiresPremium: boolean;
};

export const PREMIUM_BADGE = "Доступно с премиумом";
const PREMIUM_BLOCK = "Нужна подписка Plus или Pro.";

/** Правила бесплатного тарифа для каждой практики (19 id). */
export const READING_FREE_ACCESS_RULES: Record<ImplementedReadingId, FreeAccessKind> = {
  "tarot-daily": "premium_only",
  "tarot-three": "free_unlimited",
  "tarot-yes-no": "free_unlimited",
  "tarot-relationship": "premium_only",
  "tarot-celtic": "premium_only",
  "num-daily": "free_daily",
  "num-destiny": "premium_only",
  "num-soul": "premium_only",
  "num-personality": "premium_only",
  "num-compatibility": "premium_only",
  "astro-today": "free_daily",
  "astro-week": "free_weekly",
  "astro-month": "premium_only",
  "astro-moon": "free_daily",
  "astro-compatibility": "premium_only",
  "astro-natal": "premium_only",
  "rune-daily": "free_daily",
  "rune-three": "premium_only",
  "rune-question": "premium_only",
};

export function isComplimentaryReadingId(readingId: string): boolean {
  if (!(readingId in READING_FREE_ACCESS_RULES)) {
    return false;
  }
  return READING_FREE_ACCESS_RULES[readingId as ImplementedReadingId] === "free_unlimited";
}

function utcDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function isSameUtcCalendarDay(a: Date, b: Date): boolean {
  return utcDayKey(a) === utcDayKey(b);
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function isWithinRollingWeek(last: Date, now: Date): boolean {
  return now.getTime() - last.getTime() < WEEK_MS;
}

export const ONBOARDING_CEREMONY_READING_ID = "tarot-daily" as const;

/** Первая карта дня в обязательном онбординге — без Plus/Pro. */
export function isOnboardingCeremonyReadingAccess(
  readingId: string,
  user: UserAccessSnapshot,
): boolean {
  if (!user || readingId !== ONBOARDING_CEREMONY_READING_ID) {
    return false;
  }

  return user.onboardingCompletedAt == null;
}

export function getReadingAccessUi(
  readingId: string,
  user: UserAccessSnapshot,
  lastRunAt: Date | null,
): ReadingAccessUi {
  if (hasPremiumSubscription(user)) {
    return { badge: null, canStart: true, blockMessage: null, requiresPremium: false };
  }

  if (isOnboardingCeremonyReadingAccess(readingId, user)) {
    return { badge: null, canStart: true, blockMessage: null, requiresPremium: false };
  }

  const rule = READING_FREE_ACCESS_RULES[readingId as ImplementedReadingId];
  if (!rule) {
    return { badge: null, canStart: true, blockMessage: null, requiresPremium: false };
  }

  const now = new Date();

  switch (rule) {
    case "premium_only":
      return {
        badge: PREMIUM_BADGE,
        canStart: false,
        blockMessage: PREMIUM_BLOCK,
        requiresPremium: true,
      };
    case "free_unlimited":
      return {
        badge: null,
        canStart: true,
        blockMessage: null,
        requiresPremium: false,
      };
    case "free_daily":
      if (lastRunAt && isSameUtcCalendarDay(lastRunAt, now)) {
        return {
          badge: "Сегодня уже было",
          canStart: false,
          blockMessage:
            "Расклад на сегодня уже был. Завтра снова или оформите премиум.",
          requiresPremium: false,
        };
      }
      return {
        badge: "Раз в день",
        canStart: true,
        blockMessage: null,
        requiresPremium: false,
      };
    case "free_weekly":
      if (lastRunAt && isWithinRollingWeek(lastRunAt, now)) {
        return {
          badge: "На этой неделе уже было",
          canStart: false,
          blockMessage:
            "Недельный прогноз на этой неделе уже был. Подождите или оформите премиум.",
          requiresPremium: false,
        };
      }
      return {
        badge: "Раз в неделю",
        canStart: true,
        blockMessage: null,
        requiresPremium: false,
      };
    default:
      return { badge: null, canStart: true, blockMessage: null, requiresPremium: false };
  }
}

export function listImplementedReadingIds(): readonly ImplementedReadingId[] {
  return IMPLEMENTED_READING_IDS;
}

export type UserAccessInput = {
  subscriptionPlan: SubscriptionPlan;
  availablePractice: number;
};