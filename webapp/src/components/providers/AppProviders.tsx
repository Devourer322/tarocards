"use client";

import { AuthProviders } from "@/components/auth/AuthProviders";
import { HomePracticeOrchestrator } from "@/components/home/HomeTarotOrchestrator";
import { OverlayProvider } from "@/contexts/overlay-context";
import { I18nProvider } from "@/i18n/I18nProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <OverlayProvider>
        <AuthProviders>
          <HomePracticeOrchestrator />
          {children}
        </AuthProviders>
      </OverlayProvider>
    </I18nProvider>
  );
}