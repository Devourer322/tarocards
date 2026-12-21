import { create } from "zustand";
import type { PublicUser } from "@/lib/db/users";
import type { PracticeId } from "@/lib/practices";
import { services } from "@/lib/constants";

export type { PublicUser as User };

const PENDING_PRACTICE_KEY = "arcana_pending_practice";
const AUTH_RETURN_KEY = "arcana_auth_return";

type OpenPickerHandler = (practiceId?: PracticeId) => void;

let openPickerHandler: OpenPickerHandler | null = null;

function isPracticeId(value: string | null): value is PracticeId {
  if (!value) {
    return false;
  }

  return services.some((service) => service.id === value);
}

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

type UserStore = {
  user: PublicUser | null;
  isLoading: boolean;
  authModalOpen: boolean;
  practiceLimitModalOpen: boolean;
  pendingPracticeId: PracticeId | undefined;
  setUser: (user: PublicUser | null) => void;
  setAuthModalOpen: (open: boolean) => void;
  setPracticeLimitModalOpen: (open: boolean) => void;
  fetchMe: () => Promise<PublicUser | null>;
  requestPracticeAccess: (practiceId?: PracticeId) => void;
  beginGoogleSignIn: (practiceId?: PracticeId) => Promise<void>;
  beginTelegramSignIn: (practiceId?: PracticeId) => Promise<void>;
  completePostLoginFlow: () => void;
  logout: () => Promise<void>;
};

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  isLoading: true,
  authModalOpen: false,
  practiceLimitModalOpen: false,
  pendingPracticeId: undefined,

  setUser(user) {
    set({ user });
  },

  setAuthModalOpen(open) {
    set({ authModalOpen: open });
  },

  setPracticeLimitModalOpen(open) {
    set({ practiceLimitModalOpen: open });
  },

  async fetchMe() {
    set({ isLoading: true });

    try {
      const response = await fetch("/api/users/me", {
        credentials: "include",
      });

      if (!response.ok) {
        set({ user: null, isLoading: false });
        return null;
      }

      const data = (await response.json()) as { user: PublicUser };
      set({ user: data.user, isLoading: false });
      return data.user;
    } catch {
      set({ user: null, isLoading: false });
      return null;
    }
  },

  requestPracticeAccess(practiceId) {
    const { user } = get();

    if (user) {
      if (user.availablePractice <= 0) {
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

  async beginGoogleSignIn(practiceId) {
    writePendingPracticeId(practiceId ?? get().pendingPracticeId);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_RETURN_KEY, "1");
    }

    set({ authModalOpen: false });

    const { signIn } = await import("next-auth/react");
    await signIn("google", { callbackUrl: "/" });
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

    const shouldOpenPicker = window.localStorage.getItem(AUTH_RETURN_KEY) === "1";

    window.localStorage.removeItem(AUTH_RETURN_KEY);

    if (!shouldOpenPicker) {
      return;
    }

    const pendingPracticeId = readPendingPracticeId();

    clearPendingPracticeId();
    set({ authModalOpen: false, pendingPracticeId: undefined });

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
    set({ user: null, authModalOpen: false, practiceLimitModalOpen: false, pendingPracticeId: undefined });
    await signOut({ callbackUrl: "/" });
  },
}));
