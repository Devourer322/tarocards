import type { MysticCatalogCard } from "@/lib/mystic-catalog";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { MysticFlipCard } from "./MysticFlipCard";

type Props = {
  sectionId: string;
  eyebrow: string;
  title: string;
  description: string;
  cards: MysticCatalogCard[];
  ariaTopic: string;
  gridClassName?: string;
};

export function MysticCatalogSection({
  sectionId,
  eyebrow,
  title,
  description,
  cards,
  ariaTopic,
  gridClassName = "mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-4",
}: Props) {
  return (
    <section id={sectionId} className="relative z-10 py-14 md:py-20 lg:py-24">
      <div className="container">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-[#D4A574]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </div>
        </ScrollReveal>

        <div className={gridClassName}>
          {cards.map((card, index) => (
            <ScrollReveal key={card.id} delayMs={index * 50}>
              <MysticFlipCard card={card} ariaTopic={ariaTopic} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}