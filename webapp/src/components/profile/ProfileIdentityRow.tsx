"use client";

import { motion } from "framer-motion";
import type { PublicUser } from "@/lib/db/users";
import { useI18n } from "@/i18n/I18nProvider";

type ProfileIdentityRowProps = {
  user: PublicUser;
  birthLabel: string | null;
  onLogout: () => void;
};

function getInitials(username: string): string {
  const trimmed = username.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 1).toUpperCase() : "✦";
}

function formatMemberSince(iso: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-US", {
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function ProfileIdentityRow({ user, birthLabel, onLogout }: ProfileIdentityRowProps) {
  const { locale, messages } = useI18n();
  const memberSince = formatMemberSince(user.createdAt, locale);

  return (
    <motion.div
      className="glass-card flex flex-col gap-6 rounded-3xl border border-[#D4A574]/20 px-6 py-6 sm:flex-row sm:items-center sm:justify-between"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-5">
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt=""
            className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-[#D4A574]/30"
          />
        ) : (
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#D4A574]/15 font-display text-3xl text-[#D4A574]">
            {getInitials(user.username)}
          </span>
        )}
        <div className="min-w-0 text-left">
          <p className="font-display text-2xl tracking-wide">{user.username}</p>
          {user.email && (
            <p className="text-muted-foreground mt-1 truncate text-sm">{user.email}</p>
          )}
          {birthLabel && (
            <p className="text-muted-foreground mt-1 text-sm">
              {messages.profile.birthDate}: {birthLabel}
            </p>
          )}
          {memberSince && (
            <p className="text-muted-foreground mt-1 text-xs">
              {messages.profile.memberSince}: {memberSince}
            </p>
          )}
        </div>
      </div>
      <button type="button" onClick={onLogout} className="btn-ghost shrink-0 sm:px-6">
        {messages.profile.logout}
      </button>
    </motion.div>
  );
}