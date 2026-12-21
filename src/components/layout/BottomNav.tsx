"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileNavItems } from "@/lib/constants";
import { CrystalBallIcon, HistoryIcon } from "@/components/icons/NavIcons";
import { NavProfileAvatar } from "@/components/auth/NavProfileAvatar";
import { useOverlay } from "@/contexts/overlay-context";

const icons = {
  "crystal-ball": CrystalBallIcon,
  history: HistoryIcon,
} as const;

export function BottomNav() {
  const pathname = usePathname();
  const { overlayOpen } = useOverlay();

  if (overlayOpen) {
    return null;
  }

  return (
    <nav
      className="fixed right-0 bottom-0 left-0 z-50 border-t border-gold/15 bg-background/90 backdrop-blur-lg md:hidden"
      aria-label="Мобильная навигация"
    >
      <div className="mx-auto flex max-w-lg items-stretch">
        {mobileNavItems.map((item) => {
          const isProfile = item.icon === "profile";
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = !isProfile ? icons[item.icon] : null;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-1 py-3 transition-colors ${
                isActive ? "text-gold" : "text-foreground/45"
              }`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center overflow-hidden rounded-full transition-all ${
                  isActive && !isProfile
                    ? "bg-gold/15 glow-gold"
                    : isActive && isProfile
                      ? "ring-2 ring-gold/40"
                      : "bg-transparent"
                }`}
              >
                {isProfile ? (
                  <NavProfileAvatar className="h-8 w-8" />
                ) : (
                  Icon && <Icon className="h-5 w-5" />
                )}
              </span>
              <span className="font-display text-[10px] tracking-widest uppercase">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
