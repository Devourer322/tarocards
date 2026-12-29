"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PracticeHistoryPreview } from "@/components/profile/PracticeHistoryPreview";
import { ProfileDashboardRail } from "@/components/profile/ProfileDashboardRail";
import { ProfileIdentityRow } from "@/components/profile/ProfileIdentityRow";
import { ProfileRecommendationCard } from "@/components/profile/ProfileRecommendationCard";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api/client";
import { fetchPractices } from "@/lib/api/practices";
import { deriveProfileStats, pickNextRecommendation } from "@/lib/profile/dashboard";
import type { PublicPractice } from "@/lib/practices/types";
import {
  AppleSignInBrandButton,
  GoogleSignInBrandButton,
} from "@/components/auth/OAuthBrandButtons";
import { useUserStore } from "@/store/user";

function formatBirthDate(iso: string | null, locale: string): string | null {
  if (!iso) {
    return null;
  }

  try {
    return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return null;
  }
}

export function ProfilePageClient() {
  const { locale, messages } = useI18n();
  const user = useUserStore((state) => state.user);
  const isLoadingUser = useUserStore((state) => state.isLoading);
  const beginGoogleSignIn = useUserStore((state) => state.beginGoogleSignIn);
  const clearAuthError = useUserStore((state) => state.clearAuthError);
  const logout = useUserStore((state) => state.logout);

  const [practices, setPractices] = useState<PublicPractice[]>([]);
  const [practicesLoading, setPracticesLoading] = useState(false);
  const [practicesError, setPracticesError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setPractices([]);
      setPracticesError(null);
      setPracticesLoading(false);
      return;
    }

    setPracticesLoading(true);
    setPracticesError(null);

    void fetchPractices()
      .then((data) => setPractices(data.practices))
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 401) {
          setPracticesError(messages.history.signInRequired);
          return;
        }

        setPracticesError(messages.history.loadError);
      })
      .finally(() => setPracticesLoading(false));
  }, [user, messages.history.loadError, messages.history.signInRequired]);

  const birthLabel = user ? formatBirthDate(user.birthDate, locale) : null;

  const stats = useMemo(() => deriveProfileStats(practices), [practices]);
  const recommendation = useMemo(
    () => (user ? pickNextRecommendation(stats, user) : null),
    [stats, user],
  );

  return (
    <main className="container px-4 pb-12 pt-24 md:pt-28">
      <motion.div
        className="mb-8 text-center lg:mb-10 lg:text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-xs tracking-[0.4em] text-[#D4A574]/80 uppercase">
          {messages.profile.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-wide">
          <span className="text-gold-gradient">{messages.profile.title}</span>
        </h1>
        {user && (
          <p className="text-muted-foreground mt-3 text-base lg:max-w-xl">{messages.profile.dashboardIntro}</p>
        )}
      </motion.div>

      {isLoadingUser && !user ? (
        <div className="mx-auto h-48 max-w-6xl animate-pulse rounded-2xl bg-white/5" />
      ) : user && recommendation ? (
        <div className="mx-auto max-w-6xl space-y-6 lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 lg:space-y-0">
          <div className="space-y-8">
            <ProfileDashboardRail
              user={user}
              stats={stats}
              layout="strip"
              className="lg:hidden"
            />
            <ProfileIdentityRow
              user={user}
              birthLabel={birthLabel}
              onLogout={() => void logout()}
            />
            <ProfileRecommendationCard recommendation={recommendation} />
            <PracticeHistoryPreview
              practices={practices}
              isLoading={practicesLoading}
              error={practicesError}
            />
            <div className="text-center lg:hidden">
              <Link href="/#tarot-readings" className="btn-gold inline-flex min-w-[12rem] justify-center">
                {messages.profile.newReading}
              </Link>
            </div>
          </div>
          <ProfileDashboardRail user={user} stats={stats} layout="rail" className="hidden lg:block" />
        </div>
      ) : (
        <motion.div
          className="glass-card mx-auto max-w-sm rounded-3xl border border-white/10 px-6 py-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="font-display text-5xl text-[#D4A574]/30">✦</span>
          <p className="mt-6 font-display text-lg tracking-wide text-muted-foreground">
            {messages.profile.signInPrompt}
          </p>
          <div className="mt-8 w-full space-y-3 text-left">
            <GoogleSignInBrandButton
              label={messages.auth.google}
              onClick={() => {
                clearAuthError();
                void beginGoogleSignIn();
              }}
            />
            <AppleSignInBrandButton label={messages.auth.apple} disabled />
          </div>
        </motion.div>
      )}
    </main>
  );
}