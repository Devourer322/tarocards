"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Sparkles, Sun, X } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ASSETS } from "@/lib/assets";
import { getPrimaryNav } from "@/lib/site-nav";
import { useUserStore } from "@/store/user";

function getHeaderDisplayName(username: string): string {
  const trimmed = username.trim();
  return trimmed.length > 0 ? trimmed : "…";
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { locale, messages, toggleLocale } = useI18n();
  const requestPracticeAccess = useUserStore((state) => state.requestPracticeAccess);
  const user = useUserStore((state) => state.user);
  const isLoading = useUserStore((state) => state.isLoading);
  const setAuthModalOpen = useUserStore((state) => state.setAuthModalOpen);

  const mainNav = getPrimaryNav(messages.nav);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="max-md:border-border/40 max-md:bg-background/80 border-b border-transparent bg-transparent backdrop-blur-md max-md:border-b">
        <div className="container">
          <div className="relative flex h-16 items-center justify-between lg:h-[72px]">
            <nav
              className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
              aria-label="Main"
            >
              <ul className="flex max-w-[min(58vw,42rem)] items-center gap-2.5 overflow-x-auto text-xs text-muted-foreground scrollbar-none xl:gap-4 xl:text-sm">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="whitespace-nowrap transition-colors hover:text-[#E8C99A]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              href="/"
              className="group -mx-2 flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/40"
            >
              <Image
                src={ASSETS.brand.logo}
                alt={messages.header.brandName}
                width={32}
                height={32}
                className="h-8 w-8 flex-shrink-0 rounded-lg"
                priority
              />
              <span className="text-gold-gradient logo-text:inline hidden truncate font-accent text-lg font-bold sm:text-xl">
                {messages.header.brandName}
              </span>
            </Link>

            <div className="flex flex-shrink-0 items-center gap-1.5 xl:gap-3">
              {!user && !isLoading ? (
                <button
                  type="button"
                  className="header-cta:inline-flex hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B8863C] to-[#D4A574] px-3 py-2 text-xs font-medium text-[#0a0118] shadow-md shadow-[#D4A574]/20 transition-all duration-300 hover:from-[#D4A574] hover:to-[#E8C99A] xl:gap-2 xl:px-5 xl:text-sm"
                  onClick={() => requestPracticeAccess("tarot")}
                >
                  <Sparkles className="size-4" aria-hidden />
                  {messages.header.getStarted}
                </button>
              ) : null}
              <button
                type="button"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-semibold uppercase text-foreground/80"
                aria-label={messages.header.languageLabel}
                onClick={toggleLocale}
              >
                {locale === "en" ? "RU" : "EN"}
              </button>
              <button
                type="button"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80"
                aria-label={messages.common.theme}
              >
                <Sun className="size-4" />
              </button>
              {user ? (
                <Link
                  href="/profile"
                  className="inline-flex max-w-[10rem] items-center gap-2 truncate rounded-full border border-[#D4A574]/35 bg-[#D4A574]/15 px-3 py-2 text-xs font-semibold text-[#E8C99A] transition hover:bg-[#D4A574]/25 sm:max-w-[12rem] sm:px-4 sm:text-sm"
                  aria-label={messages.header.openProfile}
                  title={user.username}
                >
                  {user.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.avatarUrl}
                      alt=""
                      className="size-6 shrink-0 rounded-full object-cover ring-1 ring-[#D4A574]/40"
                    />
                  ) : null}
                  <span className="truncate">{getHeaderDisplayName(user.username)}</span>
                </Link>
              ) : isLoading ? (
                <span
                  className="inline-block h-9 w-20 animate-pulse rounded-full bg-white/10"
                  aria-hidden
                />
              ) : (
                <button
                  type="button"
                  className="rounded-full bg-[#E2C29D] px-4 py-2 text-xs font-semibold text-[#0a0118] transition hover:brightness-105"
                  onClick={() => setAuthModalOpen(true)}
                >
                  {messages.header.signIn}
                </button>
              )}
              <button
                type="button"
                className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground lg:hidden"
                aria-label={open ? messages.common.closeMenu : messages.common.openMenu}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-[#050010]/95 px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {user ? (
              <li>
                <Link
                  href="/profile"
                  className="font-semibold text-[#E8C99A] hover:text-[#E8C99A]"
                  onClick={() => setOpen(false)}
                >
                  {getHeaderDisplayName(user.username)}
                </Link>
              </li>
            ) : (
              <li>
                <button
                  type="button"
                  className="font-semibold text-[#E2C29D]"
                  onClick={() => {
                    setOpen(false);
                    setAuthModalOpen(true);
                  }}
                >
                  {messages.header.signIn}
                </button>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}