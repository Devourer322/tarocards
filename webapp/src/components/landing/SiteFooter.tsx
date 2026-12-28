"use client";

import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/lib/assets";
import { FOOTER_COLUMN_LINK_HREFS, FOOTER_LEGAL_LINK_HREFS } from "@/lib/footer-link-hrefs";
import { useI18n } from "@/i18n/I18nProvider";

export function SiteFooter() {
  const { messages } = useI18n();
  const footer = messages.landing.footer;

  return (
    <footer
      id="footer"
      className="relative z-[46] overflow-hidden border-t border-white/[0.06] bg-[#070116]/[0.97] py-16 shadow-[0_-18px_60px_rgba(0,0,0,0.12)] backdrop-blur-2xl sm:py-20"
    >
      <div
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4A574]/20 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-900/5 to-transparent"
        aria-hidden
      />

      <div className="container relative z-10">
        <div className="grid min-w-0 gap-10 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 space-y-6 md:col-span-4">
            <Link
              href="/"
              className="-mx-2 inline-flex min-h-11 items-center gap-2.5 rounded-lg px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/40"
            >
              <Image
                src={ASSETS.brand.logo}
                alt={messages.header.brandName}
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg"
              />
              <span className="text-gold-gradient font-accent text-2xl font-bold">
                {messages.header.brandName}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-foreground/75">
              {footer.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="https://github.com/"
                className="flex size-11 items-center justify-center rounded-lg border border-white/[0.06] bg-white/5 text-muted-foreground transition-all duration-300 hover:border-[#D4A574]/20 hover:bg-white/10 hover:text-[#D4A574]"
                aria-label={footer.githubLabel}
              >
                GH
              </Link>
              <Link
                href="https://x.com/"
                className="flex size-11 items-center justify-center rounded-lg border border-white/[0.06] bg-white/5 text-muted-foreground transition-all duration-300 hover:border-[#D4A574]/20 hover:bg-white/10 hover:text-[#D4A574]"
                aria-label={footer.xLabel}
              >
                X
              </Link>
            </div>
          </div>

          <nav
            className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-8 md:col-span-8 xl:grid-cols-4"
            aria-label="Footer"
          >
            {footer.columns.map((col, colIndex) => {
              const hrefs = FOOTER_COLUMN_LINK_HREFS[colIndex] ?? [];

              return (
                <div key={col.title} className="min-w-0 space-y-4 text-sm">
                  <p className="font-semibold text-foreground">{col.title}</p>
                  <ul className="space-y-2 text-muted-foreground">
                    {col.links.map((link, linkIndex) => (
                      <li key={link}>
                        <Link
                          href={hrefs[linkIndex] ?? "#"}
                          className="hover:text-[#E8C99A]"
                        >
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {footer.legal.map((item, index) => (
              <li key={item}>
                <Link
                  href={FOOTER_LEGAL_LINK_HREFS[index] ?? "#"}
                  className="hover:text-foreground"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}