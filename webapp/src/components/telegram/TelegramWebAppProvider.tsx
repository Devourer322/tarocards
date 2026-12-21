"use client";

import { useEffect, useRef } from "react";
import { signIn, useSession } from "next-auth/react";
import {
  getTelegramWebApp,
  isTelegramWebAppContext,
  shouldUseTelegramAuthOnClient,
} from "@/lib/telegram/client";

function applyTelegramTheme(webApp: TelegramWebApp) {
  const { themeParams } = webApp;
  const root = document.documentElement;

  const mapping: Array<[keyof TelegramThemeParams, string]> = [
    ["bg_color", "--tg-theme-bg-color"],
    ["text_color", "--tg-theme-text-color"],
    ["hint_color", "--tg-theme-hint-color"],
    ["button_color", "--tg-theme-button-color"],
    ["button_text_color", "--tg-theme-button-text-color"],
    ["secondary_bg_color", "--tg-theme-secondary-bg-color"],
  ];

  for (const [param, cssVar] of mapping) {
    const value = themeParams[param];
    if (typeof value === "string" && value.length > 0) {
      root.style.setProperty(cssVar, value);
    }
  }
}

export function TelegramWebAppProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const signInAttempted = useRef(false);

  useEffect(() => {
    if (!isTelegramWebAppContext()) {
      return;
    }

    const webApp = getTelegramWebApp();
    if (!webApp) {
      return;
    }

    document.body.classList.add("telegram-mini-app");
    webApp.ready();
    webApp.expand();
    applyTelegramTheme(webApp);

    return () => {
      document.body.classList.remove("telegram-mini-app");
    };
  }, []);

  useEffect(() => {
    if (!shouldUseTelegramAuthOnClient()) {
      return;
    }

    if (status === "loading" || status === "authenticated") {
      return;
    }

    if (signInAttempted.current) {
      return;
    }

    const initData = getTelegramWebApp()?.initData;
    if (!initData) {
      return;
    }

    signInAttempted.current = true;

    void signIn("telegram", {
      initData,
      redirect: false,
    });
  }, [status]);

  return children;
}