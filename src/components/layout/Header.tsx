"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { navLinks } from "@/lib/constants";
import { MysticButton } from "@/components/ui/MysticButton";
import { UserMenu } from "@/components/auth/UserMenu";
import { useOverlay } from "@/contexts/overlay-context";
import { useUserStore } from "@/store/user";

export function Header() {
  const { overlayOpen, readingOpen, dismissOverlay, openPracticePicker } = useOverlay();
  const user = useUserStore((state) => state.user);
  const isLoading = useUserStore((state) => state.isLoading);
  const isAuthenticated = Boolean(user);

  const logoText = (
    <span className="font-display text-xl font-semibold tracking-widest text-gold transition-colors group-hover:text-gold-light">
      ✦ АРКАНА
    </span>
  );

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (overlayOpen && !readingOpen) {
      event.preventDefault();
      dismissOverlay();
    }
  };

  return (
    <motion.header
      className="fixed top-0 z-[120] hidden w-full border-b border-gold/10 bg-background/60 backdrop-blur-md md:block"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {readingOpen ? (
          <span className="flex items-center gap-2">{logoText}</span>
        ) : (
          <Link
            href="/"
            onClick={handleLogoClick}
            className="group flex items-center gap-2"
          >
            {logoText}
          </Link>
        )}

        {!overlayOpen && (
          <nav className="flex items-center gap-8">
            {!isAuthenticated &&
              navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-xs tracking-widest text-foreground/70 uppercase transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            {isAuthenticated || isLoading ? (
              <UserMenu />
            ) : (
              <MysticButton
                onClick={() => openPracticePicker()}
                className="rounded-full px-6 py-2 text-xs"
              >
                Начать
              </MysticButton>
            )}
          </nav>
        )}
      </div>
    </motion.header>
  );
}
