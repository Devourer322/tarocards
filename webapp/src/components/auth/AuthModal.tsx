"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useIsTelegramMiniApp } from "@/hooks/useIsTelegramMiniApp";
import { useI18n } from "@/i18n/I18nProvider";
import { shouldUseTelegramAuthOnClient } from "@/lib/telegram/client";
import { useUserStore } from "@/store/user";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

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
                <button
                  type="button"
                  onClick={() => {
                    clearAuthError();
                    void beginGoogleSignIn(pendingPracticeId);
                  }}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#dadce0] bg-white px-6 py-3.5 text-base font-semibold text-[#202124] shadow-sm transition hover:bg-[#f8f9fa]"
                >
                  <GoogleIcon />
                  <span>{messages.auth.google}</span>
                </button>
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