import { services } from "@/lib/constants";
import {
  aboutCopy,
  heroCopy,
  howItWorksSteps,
} from "@/lib/content/marketing-home";
import { TAROT_CARD_COUNT } from "@/lib/tarot/cards";

const heroStats = [
  `${TAROT_CARD_COUNT} карт`,
  "9 чисел",
  "12 знаков",
  "24 руны",
] as const;

/** HTML-слой для SSG и SEO; показывается до гидратации CSR-острова. */
export function HomeStaticShell() {
  return (
    <main className="flex h-full min-h-0 flex-col overflow-hidden md:block md:h-auto md:min-h-0 md:overflow-visible">
      <section
        className="relative flex flex-1 min-h-0 items-center justify-center px-6 pb-20 md:min-h-screen md:flex-none md:pb-0 md:pt-24"
        aria-label="Главный экран"
      >
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-4 font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
            {heroCopy.eyebrow}
          </p>
          <h1 className="font-display text-5xl leading-tight font-semibold tracking-wide md:text-7xl">
            <span className="mystic-gradient-text">{heroCopy.titleLead}</span>
            <br />
            <span className="text-foreground">{heroCopy.titleRest}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-foreground/70 md:text-2xl">
            {heroCopy.subtitle}
          </p>
          <ul className="mt-16 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-display text-sm tracking-widest text-foreground/40 md:gap-8">
            {heroStats.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="hidden md:block">
        <section id="services" className="relative z-10 scroll-mt-28 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <header className="mb-16 text-center">
              <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
                Практики
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide md:text-5xl">
                Выбери свой <span className="mystic-gradient-text">путь</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-foreground/60">
                Каждая практика — ключ к другому измерению знаний о себе и судьбе
              </p>
            </header>
            <ul className="grid list-none gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="mystic-border rounded-2xl p-8 text-left"
                >
                  <span className="font-display text-5xl text-gold/60">
                    {service.symbol}
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-wide text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-foreground/60">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="how-it-works"
          className="relative z-10 scroll-mt-28 px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <header className="mb-16 text-center">
              <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
                Путь искателя
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide md:text-5xl">
                Как это <span className="mystic-gradient-text">работает</span>
              </h2>
            </header>
            <ol className="grid list-none gap-8 md:grid-cols-3">
              {howItWorksSteps.map((step) => (
                <li
                  key={step.number}
                  className="mystic-border rounded-2xl p-8 text-center"
                >
                  <span className="text-2xl text-gold" aria-hidden>
                    {step.icon}
                  </span>
                  <p className="font-display text-xs tracking-[0.3em] text-gold/50">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-wide">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground/60">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="relative scroll-mt-28 px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
              {aboutCopy.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide">
              <span className="mystic-gradient-text">Аркана</span> — где древнее
              встречает современное
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-foreground/60">
              {aboutCopy.body}
            </p>
            <ul className="mt-10 flex list-none flex-wrap items-center justify-center gap-6">
              {aboutCopy.tags.map((tag) => (
                <li
                  key={tag}
                  className="mystic-border rounded-full px-5 py-2 font-display text-xs tracking-widest text-foreground/70 uppercase"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}