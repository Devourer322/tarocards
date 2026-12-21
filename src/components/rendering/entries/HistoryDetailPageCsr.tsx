"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

export function HistoryDetailPageCsr({ fallback }: { fallback: ReactNode }) {
  const Client = dynamic(
    () => import("@/app/history/[id]/HistoryDetailPageClient"),
    {
      ssr: false,
      loading: () => <>{fallback}</>,
    }
  );

  return <Client />;
}