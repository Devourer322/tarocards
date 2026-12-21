"use client";

import type { ReactNode } from "react";
import { resolveReadingIdFromLandingSlug } from "@/lib/landing-reading-map";
import { useUserStore } from "@/store/user";

type FreeReadingCtaProps = {
  children: ReactNode;
  className?: string;
  /** Лендинговый slug → `readingId` через `landing-reading-map` */
  landingSlug?: string;
};

export function FreeReadingCta({
  children,
  className,
  landingSlug = "general",
}: FreeReadingCtaProps) {
  const requestDirectReading = useUserStore((state) => state.requestDirectReading);
  const requestPracticeAccess = useUserStore((state) => state.requestPracticeAccess);

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const readingId = resolveReadingIdFromLandingSlug(landingSlug);
        if (readingId) {
          requestDirectReading(readingId, "tarot");
          return;
        }
        requestPracticeAccess("tarot");
      }}
    >
      {children}
    </button>
  );
}