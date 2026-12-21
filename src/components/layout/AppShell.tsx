"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNav } from "@/components/layout/BottomNav";
import { MobileSplash } from "@/components/layout/MobileSplash";
import { Starfield } from "@/components/background/Starfield";
import { MysticGlow } from "@/components/background/MysticGlow";
import { OverlayProvider } from "@/contexts/overlay-context";
import { AuthProviders } from "@/components/auth/AuthProviders";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobileHome = pathname === "/";

  return (
    <AuthProviders>
      <OverlayProvider>
        <Starfield />
        <MysticGlow />
        <Header />
        <div className="relative z-10 flex flex-1 flex-col">
          <div
            className={
              isMobileHome
                ? "flex h-dvh min-h-0 flex-col overflow-hidden md:h-auto md:overflow-visible"
                : "min-h-0 flex-1 pb-20 md:pb-0"
            }
          >
            {children}
          </div>
          <Footer />
        </div>
        <BottomNav />
        <MobileSplash />
      </OverlayProvider>
    </AuthProviders>
  );
}
