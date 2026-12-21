"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useUserStore } from "@/store/user";

type ReadingScenarioButtonProps = {
  slug: string;
  title: string;
  description: string;
  thumb: string;
};

export function ReadingScenarioButton({
  slug,
  title,
  description,
  thumb,
}: ReadingScenarioButtonProps) {
  const requestLandingReading = useUserStore((state) => state.requestLandingReading);

  return (
    <button
      type="button"
      className="glass-card group flex min-h-[94px] w-full items-center gap-3 rounded-2xl border border-[#D4A574]/12 p-2.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A574]/30 hover:shadow-lg hover:shadow-[#D4A574]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/60"
      onClick={() => {
        requestLandingReading(slug, "tarot");
      }}
    >
      <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl bg-white/5 sm:w-[72px]">
        <Image src={thumb} alt="" fill className="object-cover" sizes="72px" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-muted-foreground mt-0.5 line-clamp-2 text-sm">{description}</p>
      </div>
      <ChevronRight className="size-5 shrink-0 text-[#D4A574]/70" aria-hidden />
    </button>
  );
}