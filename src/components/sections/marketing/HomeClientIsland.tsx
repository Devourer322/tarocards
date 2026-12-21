"use client";

import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { About } from "@/components/sections/About";

export default function HomeClientIsland() {
  return (
    <main className="flex h-full min-h-0 flex-col overflow-hidden md:block md:h-auto md:min-h-0 md:overflow-visible">
      <Hero />
      <div className="hidden md:block">
        <Services />
        <HowItWorks />
        <About />
      </div>
    </main>
  );
}