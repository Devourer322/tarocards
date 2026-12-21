"use client";

import { SessionProvider } from "next-auth/react";
import { AuthModal } from "@/components/auth/AuthModal";
import { PracticeLimitModal } from "@/components/auth/PracticeLimitModal";
import { SubscriptionUpsellModal } from "@/components/auth/SubscriptionUpsellModal";
import { UserProvider } from "@/components/auth/UserProvider";
import { TelegramWebAppProvider } from "@/components/telegram/TelegramWebAppProvider";

export function AuthProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <TelegramWebAppProvider>
        <UserProvider>
          {children}
          <AuthModal />
          <PracticeLimitModal />
          <SubscriptionUpsellModal />
        </UserProvider>
      </TelegramWebAppProvider>
    </SessionProvider>
  );
}