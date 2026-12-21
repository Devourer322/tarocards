"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";

const HOME_STATIC_ID = "home-marketing-static";

const HomeClientIsland = dynamic(
  () => import("@/components/sections/marketing/HomeClientIsland"),
  { ssr: false }
);

export function HomeInteractiveCsr() {
  useEffect(() => {
    const staticRoot = document.getElementById(HOME_STATIC_ID);
    if (staticRoot) {
      staticRoot.style.display = "none";
    }
  }, []);

  return <HomeClientIsland />;
}

export const homeMarketingStaticId = HOME_STATIC_ID;