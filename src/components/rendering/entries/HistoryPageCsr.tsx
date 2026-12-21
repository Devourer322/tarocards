"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

export function HistoryPageCsr({ fallback }: { fallback: ReactNode }) {
  const Client = dynamic(() => import("@/app/history/HistoryPageClient"), {
    ssr: false,
    loading: () => <>{fallback}</>,
  });

  return <Client />;
}