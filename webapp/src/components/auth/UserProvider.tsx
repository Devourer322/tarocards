"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import type { Session } from "next-auth";
import { isGuestUser, type PublicUser } from "@/lib/db/users";
import { useUserStore } from "@/store/user";

function mapSessionToUser(session: Session): PublicUser | null {
  if (!session.user?.id) {
    return null;
  }

  const birthDate =
    session.user.birthDate instanceof Date
      ? session.user.birthDate.toISOString()
      : null;

  const createdAt =
    session.user.createdAt instanceof Date
      ? session.user.createdAt.toISOString()
      : new Date().toISOString();

  const googleId = session.user.googleId ?? null;
  const email = session.user.email ?? null;
  const telegramId = session.user.telegramId ?? null;

  return {
    id: session.user.id,
    username: session.user.username ?? session.user.name ?? "Seeker",
    email,
    googleId,
    avatarUrl: session.user.avatarUrl ?? session.user.image ?? null,
    telegramId,
    availablePractice: session.user.availablePractice ?? 2,
    subscriptionPlan: session.user.subscriptionPlan ?? "FREE",
    birthDate,
    birthTimeApprox: null,
    onboardingCompletedAt: null,
    createdAt,
    isGuest: isGuestUser({ email, googleId, appleId: null, telegramId }),
  };
}

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const fetchMe = useUserStore((state) => state.fetchMe);
  const setUser = useUserStore((state) => state.setUser);
  const completePostLoginFlow = useUserStore((state) => state.completePostLoginFlow);

  useEffect(() => {
    if (status === "loading") {
      return;
    }

    if (status === "authenticated" && session) {
      const sessionUser = mapSessionToUser(session);

      if (sessionUser) {
        setUser(sessionUser);
      }

      void fetchMe().then((user) => {
        if (user) {
          completePostLoginFlow();
        }
      });
      return;
    }

    setUser(null);
    useUserStore.setState({ isLoading: false });
  }, [status, session, fetchMe, setUser, completePostLoginFlow]);

  return children;
}