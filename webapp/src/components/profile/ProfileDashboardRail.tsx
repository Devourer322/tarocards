"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PublicUser } from "@/lib/db/users";
import type { ProfileStats } from "@/lib/profile/dashboard";
import { getPracticeTabs } from "@/lib/practices";
import { hasPremiumSubscription } from "@/lib/readings/access-tier";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";
import { useUserStore } from "@/store/user";
import type { PracticeId } from "@/lib/practices";

type ProfileDashboardRailProps = {
  user: PublicUser;
  stats: ProfileStats;
  className?: string;
  layout?: "rail" | "strip";
};

function planLabel(plan: PublicUser["subscriptionPlan"], messages: Messages): string {
  switch (plan) {
    case "PLUS":
      return messages.profile.planPlus;
    case "PRO":
      return messages.profile.planPro;
    default:
      return messages.profile.planFree;
  }
}

export function ProfileDashboardRail({
  user,
  stats,
  className = "",
  layout = "rail",
}: ProfileDashboardRailProps) {
  const { locale, messages } = useI18n();
  const requestPracticeAccess = useUserStore((state) => state.requestPracticeAccess);
  const setSubscriptionUpsellModalOpen = useUserStore((state) => state.setSubscriptionUpsellModalOpen);
  const tabs = getPracticeTabs(locale);
  const premium = hasPremiumSubscription({
    subscriptionPlan: user.subscriptionPlan,
    availablePractice: user.availablePractice,
  });

  const creditsLine = premium
    ? messages.profile.readingsUnlimited
    : `${messages.profile.readingsLeft}: ${user.availablePractice}`;

  const isStrip = layout === "strip";

  return (
    <motion.aside
      className={`space-y-4 ${isStrip ? "" : "lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto"} ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 }}
    >
      <div className="glass-card rounded-2xl border border-[#D4A574]/20 px-4 py-4">
        <p className="font-display text-[10px] tracking-[0.3em] text-[#D4A574]/70 uppercase">
          {messages.profile.planLabel}
        </p>
        <p className="mt-2 font-display text-lg tracking-wide">{planLabel(user.subscriptionPlan, messages)}</p>
        <p className="mt-2 font-display text-xs tracking-widest text-[#D4A574]/80 uppercase">{creditsLine}</p>
      </div>

      <div className="glass-card rounded-2xl border border-white/10 px-4 py-4">
        <p className="font-display text-[10px] tracking-[0.3em] text-[#D4A574]/70 uppercase">
          {messages.profile.quickActions}
        </p>
        <div
          className={`mt-3 gap-2 ${isStrip ? "flex overflow-x-auto pb-1" : "grid grid-cols-2"}`}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => requestPracticeAccess(tab.id as PracticeId)}
              className={`rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left transition hover:border-[#D4A574]/35 hover:bg-white/[0.06] ${
                isStrip ? "min-w-[7.5rem] shrink-0" : ""
              }`}
            >
              <span className="font-display text-lg leading-none text-[#D4A574]/90">{tab.symbol}</span>
              <span className="mt-1 block font-display text-xs tracking-wide">{tab.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-2xl border border-white/10 px-4 py-4">
        <p className="font-display text-[10px] tracking-[0.3em] text-[#D4A574]/70 uppercase">
          {messages.profile.statsSection}
        </p>
        <p className="mt-2 font-display text-2xl tracking-wide">{stats.total}</p>
        <p className="text-muted-foreground text-xs">{messages.profile.statsTotal}</p>
        <ul className="text-muted-foreground mt-4 space-y-1.5 text-sm">
          {(
            [
              ["TAROT", messages.profile.statsTypes.tarot],
              ["NUMEROLOGY", messages.profile.statsTypes.numerology],
              ["ASTROLOGY", messages.profile.statsTypes.astrology],
              ["RUNES", messages.profile.statsTypes.runes],
            ] as const
          ).map(([type, label]) => (
            <li key={type} className="flex justify-between gap-2">
              <span>{label}</span>
              <span className="font-display text-foreground/90">{stats.byType[type]}</span>
            </li>
          ))}
        </ul>
      </div>

      {!premium && (
        <div className="glass-card rounded-2xl border border-[#D4A574]/15 px-4 py-4 text-center">
          <p className="text-muted-foreground text-sm">{messages.profile.upgradeHint}</p>
          <button
            type="button"
            className="btn-gold mt-4 w-full"
            onClick={() => setSubscriptionUpsellModalOpen(true)}
          >
            {messages.profile.upgradeCta}
          </button>
          <Link
            href="/#pricing"
            className="text-muted-foreground mt-3 block text-xs underline-offset-2 hover:underline"
          >
            {messages.subscriptionUpsell.ctaLabel}
          </Link>
        </div>
      )}
    </motion.aside>
  );
}