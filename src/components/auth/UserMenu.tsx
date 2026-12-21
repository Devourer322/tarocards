"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useUserStore } from "@/store/user";

function getInitials(username: string): string {
  const trimmed = username.trim();

  return trimmed.length > 0 ? trimmed.slice(0, 1).toUpperCase() : "✦";
}

export function UserMenu() {
  const user = useUserStore((state) => state.user);
  const isLoading = useUserStore((state) => state.isLoading);
  const logout = useUserStore((state) => state.logout);
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current?.contains(event.target as Node)) {
        return;
      }

      setMenuOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [menuOpen]);

  if (isLoading && !user) {
    return (
      <div className="h-10 w-32 animate-pulse rounded-full bg-gold/10" aria-hidden />
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        onClick={() => setMenuOpen((open) => !open)}
        className="flex items-center gap-3 rounded-full border border-gold/25 bg-background/50 py-1 pr-4 pl-1.5 transition-colors hover:border-gold/45 hover:bg-gold/5"
      >
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt=""
            className="h-9 w-9 rounded-full object-cover ring-1 ring-gold/30"
          />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 font-display text-sm text-gold">
            {getInitials(user.username)}
          </span>
        )}

        <span className="max-w-[160px] truncate font-display text-xs tracking-wide text-foreground/90">
          {user.username}
        </span>
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute top-[calc(100%+0.5rem)] right-0 z-20 min-w-[180px] overflow-hidden rounded-2xl border border-gold/20 bg-background/95 py-1 shadow-xl backdrop-blur-md"
        >
          <Link
            href="/my-readings"
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="block w-full px-4 py-2.5 text-left font-display text-xs tracking-wide text-foreground/80 transition-colors hover:bg-gold/10 hover:text-gold"
          >
            Мои расклады
          </Link>
          <button
            type="button"
            role="menuitem"
            className="w-full px-4 py-2.5 text-left font-display text-xs tracking-wide text-foreground/60 transition-colors hover:bg-gold/10 hover:text-gold"
            onClick={() => {
              setMenuOpen(false);
              void logout();
            }}
          >
            Выйти
          </button>
        </div>
      )}
    </div>
  );
}
