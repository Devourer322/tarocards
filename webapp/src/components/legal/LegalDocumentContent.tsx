import Link from "next/link";
import type { LegalDocument } from "@/i18n/legal/types";

export function LegalDocumentContent({
  doc,
  lang,
}: {
  doc: LegalDocument;
  lang?: string;
}) {
  return (
    <main
      className="container max-w-3xl px-4 pb-16 pt-24 lg:pt-28"
      lang={lang}
    >
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="text-gold-gradient">{doc.title}</span>
      </h1>
      <p className="text-foreground/80 mt-6 text-base leading-relaxed">{doc.intro}</p>

      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="font-display text-xl font-semibold text-foreground">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p} className="text-foreground/85 mt-3 text-sm leading-relaxed">
              {p}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="text-foreground/85 mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <Link href="/" className="btn-ghost mt-12 inline-flex">
        {doc.backHome}
      </Link>
    </main>
  );
}