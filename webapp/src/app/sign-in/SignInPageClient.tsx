"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useUserStore } from "@/store/user";

export function SignInPageClient() {
  const { messages } = useI18n();
  const router = useRouter();
  const setAuthModalOpen = useUserStore((state) => state.setAuthModalOpen);
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (user) {
      router.replace("/profile");
      return;
    }

    setAuthModalOpen(true);
  }, [setAuthModalOpen, user, router]);

  return (
    <main className="container flex min-h-[60vh] flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        <span className="text-gold-gradient">{messages.signInPage.title}</span>
      </h1>
      <p className="text-muted-foreground mt-4 max-w-md text-base">
        {messages.signInPage.subtitle}
      </p>
      <Link href="/" className="btn-ghost mt-10">
        {messages.signInPage.backHome}
      </Link>
    </main>
  );
}