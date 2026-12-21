"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

export function ProfilePageCsr({ fallback }: { fallback: ReactNode }) {
  const Client = dynamic(() => import("@/app/profile/ProfilePageClient"), {
    ssr: false,
    loading: () => <>{fallback}</>,
  });

  return <Client />;
}