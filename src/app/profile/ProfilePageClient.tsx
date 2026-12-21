"use client";

import { motion } from "framer-motion";
import { MysticButton } from "@/components/ui/MysticButton";
import { useUserStore } from "@/store/user";

function getInitials(username: string): string {
  const trimmed = username.trim();

  return trimmed.length > 0 ? trimmed.slice(0, 1).toUpperCase() : "✦";
}

export default function ProfilePageClient() {
  const user = useUserStore((state) => state.user);
  const isLoading = useUserStore((state) => state.isLoading);
  const setAuthModalOpen = useUserStore((state) => state.setAuthModalOpen);
  const requestPracticeAccess = useUserStore((state) => state.requestPracticeAccess);
  const logout = useUserStore((state) => state.logout);

  return (
    <main className="px-6 pt-16 pb-12 md:pt-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
            Личное
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-wide">
            <span className="mystic-gradient-text">Профиль</span>
          </h1>
        </motion.div>

        {isLoading && !user ? (
          <div className="mx-auto h-40 max-w-sm animate-pulse rounded-2xl bg-gold/10" />
        ) : user ? (
          <motion.div
            className="mystic-border glow-gold mx-auto max-w-sm rounded-3xl px-6 py-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {user.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatarUrl}
                alt=""
                className="mx-auto h-24 w-24 rounded-full object-cover ring-2 ring-gold/30"
              />
            ) : (
              <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gold/15 font-display text-3xl text-gold">
                {getInitials(user.username)}
              </span>
            )}

            <p className="mt-6 font-display text-2xl tracking-wide text-foreground/90">
              {user.username}
            </p>

            {user.email && (
              <p className="mt-2 text-base text-foreground/50">{user.email}</p>
            )}

            <p className="mt-4 font-display text-xs tracking-widest text-gold/70 uppercase">
              Доступно раскладов: {user.availablePractice}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <MysticButton
                className="w-full rounded-full"
                onClick={() => requestPracticeAccess()}
              >
                Новый расклад
              </MysticButton>
              <button
                type="button"
                onClick={() => void logout()}
                className="rounded-full border border-gold/20 px-6 py-3 font-display text-xs tracking-widest text-gold/70 uppercase transition-colors hover:border-gold/40 hover:text-gold"
              >
                Выйти
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="mystic-border mx-auto max-w-sm rounded-3xl px-6 py-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <span className="font-display text-5xl text-gold/30">✦</span>
            <p className="mt-6 font-display text-lg tracking-wide text-foreground/70">
              Войди, чтобы открыть профиль
            </p>
            <MysticButton
              className="mt-8 w-full rounded-full"
              onClick={() => setAuthModalOpen(true)}
            >
              Войти
            </MysticButton>
          </motion.div>
        )}
      </div>
    </main>
  );
}