"use client";

import { useSyncExternalStore } from "react";
import { isTelegramWebAppContext } from "@/lib/telegram/client";

function subscribeToTelegramContext(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("focus", onStoreChange);
  return () => window.removeEventListener("focus", onStoreChange);
}

function getTelegramSnapshot(): boolean {
  return isTelegramWebAppContext();
}

export function useIsTelegramMiniApp(): boolean {
  return useSyncExternalStore(subscribeToTelegramContext, getTelegramSnapshot, () => false);
}