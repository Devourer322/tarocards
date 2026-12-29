"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useIsTelegramMiniApp } from "@/hooks/useIsTelegramMiniApp";
import { useI18n } from "@/i18n/I18nProvider";
import { shouldUseTelegramAuthOnClient } from "@/lib/telegram/client";
import {
  AppleSignInBrandButton,
  GoogleSignInBrandButton,
} from "@/components/auth/OAuthBrandButtons";
import { useUserStore } from "@/store/user";

export function AuthModal() {
  const { messages } = useI18n();
  const inTelegramMiniApp = useIsTelegramMiniApp();
  const telegramAuthEnabled = shouldUseTelegramAuthOnClient();
  const authModalOpen = useUserStore((state) => state.authModalOpen);
  const authError = useUserStore((state) => state.authError);
  const clearAuthError = useUserStore((state) => state.clearAuthError);
  const setAuthModalOpen = useUserStore((state) => state.setAuthModalOpen);
  const beginGoogleSignIn = useUserStore((state) => state.beginGoogleSignIn);
  const beginDevSignIn = useUserStore((state) => state.beginDevSignIn);
  const beginTelegramSignIn = useUserStore((state) => state.beginTelegramSignIn);
  const showDevLogin = process.env.NEXT_PUBLIC_AUTH_DEV_LOGIN === "true";
  const pendingPracticeId = useUserStore((state) => state.pendingPracticeId);

  return (
    <AnimatePresence>
      {authModalOpen && (
        <div className="fixed inset-0 z-[115] md:flex md:items-center md:justify-center md:p-6">
          <motion.button
            type="button"
            className="absolute inset-0 bg-[#050010]/80 backdrop-blur-sm"
            aria-label={messages.auth.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAuthModalOpen(false)}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            className="glass-card fixed inset-x-4 top-[18vh] z-10 rounded-3xl border border-[#D4A574]/25 px-6 py-10 text-center md:relative md:inset-auto md:w-full md:max-w-md"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35 }}
          >
            <h2
              id="auth-modal-title"
              className="font-display text-2xl font-semibold leading-snug tracking-wide"
            >
              <span className="text-gold-gradient">{messages.auth.title}</span>
            </h2>

            {inTelegramMiniApp && telegramAuthEnabled ? (
              <div className="mt-8 space-y-4">
                <p className="text-sm text-muted-foreground">{messages.auth.telegramHint}</p>
                <button
                  type="button"
                  onClick={() => void beginTelegramSignIn(pendingPracticeId)}
                  className="btn-ghost w-full"
                >
                  {messages.auth.telegramButton}
                </button>
              </div>
            ) : (
              <div className="mt-8 space-y-3">
                {authError ? (
                  <p
                    role="alert"
                    className="rounded-2xl border border-red-400/30 bg-red-950/40 px-4 py-3 text-left text-sm text-red-200"
                  >
                    {authError === "database"
                      ? messages.auth.databaseUnavailable
                      : messages.auth.signInFailed}
                  </p>
                ) : null}
                <GoogleSignInBrandButton
                  label={messages.auth.google}
                  onClick={() => {
                    clearAuthError();
                    void beginGoogleSignIn(pendingPracticeId);
                  }}
                />
                <AppleSignInBrandButton label={messages.auth.apple} disabled />
                {showDevLogin ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearAuthError();
                      void beginDevSignIn(pendingPracticeId);
                    }}
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#D4A574]/40 bg-[#D4A574]/10 px-6 py-3 text-sm font-semibold text-[#E8C99A] transition hover:bg-[#D4A574]/20"
                  >
                    {messages.auth.devLogin}
                  </button>
                ) : null}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}