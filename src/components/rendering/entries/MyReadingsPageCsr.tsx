"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

export function MyReadingsPageCsr({ fallback }: { fallback: ReactNode }) {
  const Client = dynamic(() => import("@/app/my-readings/MyReadingsPageClient"), {
    ssr: false,
    loading: () => <>{fallback}</>,
  });

  return <Client />;
}