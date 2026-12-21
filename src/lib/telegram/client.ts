"use client";

import { isTelegramMiniAppEnabledOnClient } from "@/lib/telegram/config";

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.Telegram?.WebApp ?? null;
}

/** Контекст Mini App: Telegram передал непустой initData. */
export function isTelegramWebAppContext(): boolean {
  const webApp = getTelegramWebApp();
  return Boolean(webApp?.initData && webApp.initData.length > 0);
}

export function shouldUseTelegramAuthOnClient(): boolean {
  if (!isTelegramWebAppContext()) {
    return false;
  }

  return isTelegramMiniAppEnabledOnClient();
}