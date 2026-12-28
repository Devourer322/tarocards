import Link from "next/link";
import type { DeleteAccountPageMessages } from "@/i18n/legal/delete-account";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="text-foreground/85 mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

type Props = {
  copy: DeleteAccountPageMessages;
  supportEmail: string | null;
  lang?: string;
};

/** Статический HTML для краулеров (Google Play Data safety). */
export function DeleteAccountLegalContent({ copy, supportEmail, lang }: Props) {
  const mailtoHref =
    supportEmail &&
    `mailto:${encodeURIComponent(supportEmail)}?subject=${encodeURIComponent(copy.emailSubject)}`;

  return (
    <main
      className="container max-w-3xl px-4 pb-16 pt-24 lg:pt-28"
      lang={lang}
      id={lang ? `delete-account-${lang}` : "delete-account"}
    >
      <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
        {copy.appNameLabel}
      </p>
      <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="text-gold-gradient">{copy.title}</span>
      </h1>
      <p className="text-foreground/80 mt-6 text-base leading-relaxed">{copy.intro}</p>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.stepsTitle}</h2>
        <BulletList items={copy.steps} />
        <p className="text-muted-foreground mt-4 text-sm italic">{copy.emailBodyHint}</p>
        {mailtoHref ? (
          <a href={mailtoHref} className="btn-primary mt-6 inline-flex">
            {supportEmail}
          </a>
        ) : null}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.webTitle}</h2>
        <BulletList items={copy.webSteps} />
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.mobileTitle}</h2>
        <BulletList items={copy.mobileSteps} />
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.deletedTitle}</h2>
        <BulletList items={copy.deletedItems} />
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.keptTitle}</h2>
        <BulletList items={copy.keptItems} />
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.retentionTitle}</h2>
        <p className="text-foreground/85 mt-3 text-sm leading-relaxed">{copy.retentionBody}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.partialTitle}</h2>
        <p className="text-foreground/85 mt-3 text-sm leading-relaxed">{copy.partialBody}</p>
      </section>

      <section className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="font-display text-xl font-semibold text-foreground">{copy.contactTitle}</h2>
        {supportEmail ? (
          <a
            href={mailtoHref!}
            className="text-gold-gradient mt-3 inline-block text-lg font-medium underline-offset-4 hover:underline"
          >
            {supportEmail}
          </a>
        ) : (
          <p className="text-foreground/85 mt-3 text-sm leading-relaxed">{copy.contactNoEmail}</p>
        )}
      </section>

      <Link href="/" className="btn-ghost mt-12 inline-flex">
        {copy.backHome}
      </Link>
    </main>
  );
}