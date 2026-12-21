"use client";

import { useEffect, useRef } from "react";
import type { PracticeResultPayload } from "@/lib/db/practice-category";
import { useUserStore } from "@/store/user";

type UsePersistPracticeOptions = {
  readingId: string;
  isComplete: boolean;
  buildResult: () => PracticeResultPayload | null;
  enabled?: boolean;
};

export function usePersistPractice({
  readingId,
  isComplete,
  buildResult,
  enabled = true,
}: UsePersistPracticeOptions) {
  const savedRef = useRef(false);
  const setUser = useUserStore((state) => state.setUser);
  const userId = useUserStore((state) => state.user?.id);

  useEffect(() => {
    if (!isComplete) {
      savedRef.current = false;
    }
  }, [isComplete]);

  useEffect(() => {
    if (!enabled || !isComplete || savedRef.current || !userId) {
      return;
    }

    const result = buildResult();

    if (!result) {
      return;
    }

    savedRef.current = true;

    void (async () => {
      try {
        const response = await fetch("/api/practices", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            practiceId: readingId,
            result,
          }),
        });

        if (!response.ok) {
          savedRef.current = false;
          return;
        }

        const data = (await response.json()) as {
          user: { availablePractice: number };
        };

        const currentUser = useUserStore.getState().user;

        if (currentUser) {
          setUser({
            ...currentUser,
            availablePractice: data.user.availablePractice,
          });
        }
      } catch {
        savedRef.current = false;
      }
    })();
  }, [enabled, isComplete, readingId, buildResult, userId, setUser]);
}
