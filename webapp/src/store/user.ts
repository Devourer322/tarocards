import { create } from "zustand";
import { apiGet, ApiError } from "@/lib/api/client";
import type { PublicUser } from "@/lib/db/users";
import type { PracticeId } from "@/lib/practices";
import { services } from "@/lib/constants";
import {
  evaluateReadingStart,
  getLandingSlugAccessTier,
  hasPremiumSubscription,
} from "@/lib/readings/access-tier";
import { resolveReadingIdFromLandingSlug } from "@/lib/landing-reading-map";

function isPracticeId(value: string | null | undefined): value is PracticeId {
  if (!value) {
    return false;
  }

  return services.some((service) => service.id === value);
}

export type { PublicUser as User };

const PENDING_PRACTICE_KEY = "arcana_pending_practice";
const PENDING_READING_KEY = "arcana_pending_reading";
const AUTH_RETURN_KEY = "arcana_auth_return";

type OpenPickerHandler = (practiceId?: PracticeId) => void;
type DirectReadingHandler = (readingId: string) => void;

let openPickerHandler: OpenPickerHandler | null = null;
let directReadingHandler: DirectReadingHandler | null = null;

function readPendingPracticeId(): PracticeId | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  const stored = window.localStorage.getItem(PENDING_PRACTICE_KEY);
  return isPracticeId(stored) ? stored : undefined;
}

function writePendingPracticeId(practiceId?: PracticeId) {
  if (typeof window === "undefined") {
    return;
  }

  if (practiceId) {
    window.localStorage.setItem(PENDING_PRACTICE_KEY, practiceId);
  } else {
    window.localStorage.removeItem(PENDING_PRACTICE_KEY);
  }
}

function clearPendingPracticeId() {
  writePendingPracticeId(undefined);
}

export function registerOpenPickerHandler(handler: OpenPickerHandler | null) {
  openPickerHandler = handler;
}

export function registerDirectReadingHandler(handler: DirectReadingHandler | null) {
  directReadingHandler = handler;
}

function readPendingReadingId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(PENDING_READING_KEY);
}

function clearPendingReadingId() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(PENDING_READING_KEY);
}

export type AuthErrorCode = "database" | "sign_in";

type UserStore = {
  user: PublicUser | null;
  isLoading: boolean;
  authModalOpen: boolean;
  authError: AuthErrorCode | null;
  practiceLimitModalOpen: boolean;
  subscriptionUpsellModalOpen: boolean;
  pendingPracticeId: PracticeId | undefined;
  setUser: (user: PublicUser | null) => void;
  setAuthModalOpen: (open: boolean) => void;
  clearAuthError: () => void;
  setPracticeLimitModalOpen: (open: boolean) => void;
  setSubscriptionUpsellModalOpen: (open: boolean) => void;
  fetchMe: () => Promise<PublicUser | null>;
  requestPracticeAccess: (practiceId?: PracticeId) => void;
  requestDirectReading: (readingId: string, practiceId?: PracticeId) => void;
  requestLandingReading: (slug: string, practiceId?: PracticeId) => void;
  beginGoogleSignIn: (practiceId?: PracticeId) => Promise<void>;
  beginDevSignIn: (practiceId?: PracticeId) => Promise<void>;
  beginTelegramSignIn: (practiceId?: PracticeId) => Promise<void>;
  completePostLoginFlow: () => void;
  logout: () => Promise<void>;
};

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  isLoading: true,
  authModalOpen: false,
  authError: null,
  practiceLimitModalOpen: false,
  subscriptionUpsellModalOpen: false,
  pendingPracticeId: undefined,

  setUser(user) {
    set({ user });
  },

  setAuthModalOpen(open) {
    set({ authModalOpen: open, authError: open ? get().authError : null });
  },

  clearAuthError() {
    set({ authError: null });
  },

  setPracticeLimitModalOpen(open) {
    set({ practiceLimitModalOpen: open });
  },

  setSubscriptionUpsellModalOpen(open) {
    set({ subscriptionUpsellModalOpen: open });
  },

  async fetchMe() {
    set({ isLoading: true });

    try {
      const data = await apiGet<{ user: PublicUser }>("/api/users/me");
      set({ user: data.user, isLoading: false });
      return data.user;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        set({ user: null, isLoading: false });
        return null;
      }

      set({ user: null, isLoading: false });
      return null;
    }
  },

  requestPracticeAccess(practiceId) {
    const { user } = get();

    if (user) {
      if (
        !hasPremiumSubscription({
          subscriptionPlan: user.subscriptionPlan,
          availablePractice: user.availablePractice,
        }) &&
        user.availablePractice <= 0
      ) {
        set({ practiceLimitModalOpen: true });
        return;
      }

      openPickerHandler?.(practiceId);
      return;
    }

    writePendingPracticeId(practiceId);
    set({
      authModalOpen: true,
      pendingPracticeId: practiceId,
    });
  },

  requestDirectReading(readingId, practiceId = "tarot") {
    const gate = evaluateReadingStart(
      get().user
        ? {
            subscriptionPlan: get().user!.subscriptionPlan,
            availablePractice: get().user!.availablePractice,
          }
        : null,
      readingId,
    );

    if (gate.allowed) {
      directReadingHandler?.(readingId);
      return;
    }

    if (gate.reason === "subscription") {
      set({ subscriptionUpsellModalOpen: true });
      return;
    }

    if (gate.reason === "credit") {
      set({ practiceLimitModalOpen: true });
      return;
    }

    if (typeof window !== "undefined") {
      window.localStorage.setItem(PENDING_READING_KEY, readingId);
      window.localStorage.setItem(AUTH_RETURN_KEY, "1");
    }

    writePendingPracticeId(practiceId);
    set({
      authModalOpen: true,
      pendingPracticeId: practiceId,
    });
  },

  requestLandingReading(slug: string, practiceId = "tarot") {
    const tier = getLandingSlugAccessTier(slug);

    if (tier === "advanced") {
      const user = get().user;
      const premium = hasPremiumSubscription(
        user
          ? {
              subscriptionPlan: user.subscriptionPlan,
              availablePractice: user.availablePractice,
            }
          : null,
      );

      if (!premium) {
        set({ subscriptionUpsellModalOpen: true });
        return;
      }
    }

    const readingId = resolveReadingIdFromLandingSlug(slug);

    if (readingId) {
      get().requestDirectReading(readingId, practiceId);
      return;
    }

    if (tier === "advanced") {
      set({ subscriptionUpsellModalOpen: true });
      return;
    }

    get().requestPracticeAccess(practiceId);
  },

  async beginGoogleSignIn(practiceId) {
    writePendingPracticeId(practiceId ?? get().pendingPracticeId);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_RETURN_KEY, "1");
    }

    set({ authModalOpen: false });

    const { signIn } = await import("next-auth/react");
    await signIn("google", { callbackUrl: "/" });
  },

  async beginDevSignIn(practiceId) {
    writePendingPracticeId(practiceId ?? get().pendingPracticeId);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_RETURN_KEY, "1");
    }

    set({ authModalOpen: false, authError: null });

    const { signIn } = await import("next-auth/react");
    const result = await signIn("dev", { redirect: false, callbackUrl: "/" });

    if (!result?.ok) {
      set({
        authModalOpen: true,
        authError: "database",
      });
      return;
    }

    const me = await get().fetchMe();
    if (!me) {
      set({
        authModalOpen: true,
        authError: "database",
      });
      return;
    }

    get().completePostLoginFlow();
  },

  async beginTelegramSignIn(practiceId) {
    writePendingPracticeId(practiceId ?? get().pendingPracticeId);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_RETURN_KEY, "1");
    }

    const initData = window.Telegram?.WebApp?.initData;
    if (!initData) {
      return;
    }

    set({ authModalOpen: false });

    const { signIn } = await import("next-auth/react");
    await signIn("telegram", { initData, redirect: false });
  },

  completePostLoginFlow() {
    if (typeof window === "undefined") {
      return;
    }

    const shouldContinue = window.localStorage.getItem(AUTH_RETURN_KEY) === "1";
    window.localStorage.removeItem(AUTH_RETURN_KEY);

    if (!shouldContinue) {
      return;
    }

    const pendingReadingId = readPendingReadingId();
    clearPendingReadingId();
    set({ authModalOpen: false, pendingPracticeId: undefined });

    if (pendingReadingId) {
      const tryDirect = (attempt = 0) => {
        if (directReadingHandler) {
          get().requestDirectReading(pendingReadingId);
          return;
        }

        if (attempt < 12) {
          window.setTimeout(() => tryDirect(attempt + 1), 50);
        }
      };

      tryDirect();
      return;
    }

    const pendingPracticeId = readPendingPracticeId();
    clearPendingPracticeId();

    const tryOpenPicker = (attempt = 0) => {
      if (openPickerHandler) {
        get().requestPracticeAccess(pendingPracticeId);
        return;
      }

      if (attempt < 12) {
        window.setTimeout(() => tryOpenPicker(attempt + 1), 50);
      }
    };

    tryOpenPicker();
  },

  async logout() {
    const { signOut } = await import("next-auth/react");
    clearPendingPracticeId();
    set({
      user: null,
      authModalOpen: false,
      practiceLimitModalOpen: false,
      subscriptionUpsellModalOpen: false,
      pendingPracticeId: undefined,
    });
    await signOut({ callbackUrl: "/" });
  },
}));