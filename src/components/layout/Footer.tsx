"use client";

import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  const hideOnMobileHome = pathname === "/";

  return (
    <footer
      className={`relative z-10 border-t border-gold/10 bg-purple-deep/30 py-10 ${
        hideOnMobileHome ? "hidden md:block" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="font-display text-sm tracking-widest text-gold/60 uppercase">
          ✦ Аркана ✦
        </p>
        <p className="mt-3 text-lg text-foreground/50">
          Древние знания для современного искателя
        </p>
        <p className="mt-6 text-sm text-foreground/30">
          © {new Date().getFullYear()} Аркана. Таро · Нумерология · Астрология
        </p>
      </div>
    </footer>
  );
}
