import type { Metadata } from "next";
import localFont from "next/font/local";
import { CosmicBackdrop } from "@/components/landing/CosmicBackdrop";
import { AppProviders } from "@/components/providers/AppProviders";
import { ASSETS } from "@/lib/assets";
import "./globals.css";

const dmSans = localFont({
  src: [
    {
      path: "./fonts/dm-sans-latin.woff2",
      weight: "100 700",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const cinzel = localFont({
  src: [
    {
      path: "./fonts/cinzel-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/cinzel-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/cinzel-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cinzel",
  display: "swap",
});

const playfair = localFont({
  src: [
    {
      path: "./fonts/playfair-latin.woff2",
      weight: "100 700",
      style: "normal",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Arcana: Free Tarot Reading Online",
  description:
    "Free AI tarot reading, personalized daily horoscope, birth chart insights, and zodiac compatibility in one mystical experience.",
  openGraph: {
    images: [{ url: ASSETS.brand.preview }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${cinzel.variable} ${playfair.variable} bg-[#050010] text-foreground antialiased`}
      >
        <CosmicBackdrop />
        <div className="relative z-10 min-h-[100dvh] w-full">
          <AppProviders>{children}</AppProviders>
        </div>
      </body>
    </html>
  );
}