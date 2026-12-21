"use client";

import { motion } from "framer-motion";
import type { ProfileRecommendation } from "@/lib/profile/dashboard";
import { getReadingTitle } from "@/lib/practices";
import type { Messages } from "@/i18n/messages";
import { useI18n } from "@/i18n/I18nProvider";
import { useUserStore } from "@/store/user";

type ProfileRecommendationCardProps = {
  recommendation: ProfileRecommendation;
};

function recoCopy(
  kind: ProfileRecommendation["kind"],
  messages: Messages,
): { title: string; body: string } {
  const reco = messages.profile.recommendation;
  switch (kind) {
    case "start_first":
      return { title: reco.startFirstTitle, body: reco.startFirstBody };
    case "try_numerology":
      return { title: reco.tryNumerologyTitle, body: reco.tryNumerologyBody };
    case "try_astrology":
      return { title: reco.tryAstrologyTitle, body: reco.tryAstrologyBody };
    case "try_runes":
      return { title: reco.tryRunesTitle, body: reco.tryRunesBody };
    case "add_birth_date":
      return { title: reco.addBirthDateTitle, body: reco.addBirthDateBody };
    case "daily_ritual":
      return { title: reco.dailyRitualTitle, body: reco.dailyRitualBody };
    default:
      return { title: reco.dailyRitualTitle, body: reco.dailyRitualBody };
  }
}

export function ProfileRecommendationCard({ recommendation }: ProfileRecommendationCardProps) {
  const { locale, messages } = useI18n();
  const requestDirectReading = useUserStore((state) => state.requestDirectReading);
  const { title, body } = recoCopy(recommendation.kind, messages);
  const readingTitle = getReadingTitle(recommendation.readingId, locale);

  return (
    <motion.section
      className="glass-card rounded-3xl border border-[#D4A574]/25 bg-gradient-to-br from-[#D4A574]/10 to-transparent px-6 py-8"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
    >
      <p className="font-display text-xs tracking-[0.35em] text-[#D4A574]/80 uppercase">
        {messages.profile.recommendation.eyebrow}
      </p>
      <h2 className="mt-3 font-display text-xl font-semibold tracking-wide md:text-2xl">{title}</h2>
      <p className="text-muted-foreground mt-2 max-w-xl text-base leading-relaxed">{body}</p>
      <p className="mt-4 font-display text-sm tracking-wide text-[#D4A574]/90">{readingTitle}</p>
      <button
        type="button"
        className="btn-gold mt-6 w-full sm:w-auto sm:min-w-[12rem]"
        onClick={() => requestDirectReading(recommendation.readingId, recommendation.practiceId)}
      >
        {messages.profile.recommendation.cta}
      </button>
    </motion.section>
  );
}