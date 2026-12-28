import type { Metadata } from "next";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { deleteAccountPageEn, deleteAccountPageRu } from "@/i18n/legal/delete-account";
import { siteConfig } from "@/lib/seo/site";
import { getPublicSupportEmail } from "@/lib/support-email";
import { DeleteAccountLegalContent } from "./DeleteAccountLegalContent";

export const dynamic = "force-static";

const canonicalUrl = `${siteConfig.url.replace(/\/$/, "")}/account/delete`;

export const metadata: Metadata = {
  title: deleteAccountPageEn.metaTitle,
  description: deleteAccountPageEn.metaDescription,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: deleteAccountPageEn.metaTitle,
    description: deleteAccountPageEn.metaDescription,
    url: canonicalUrl,
  },
  robots: { index: true, follow: true },
};

export default function DeleteAccountPage() {
  const supportEmail = getPublicSupportEmail();

  return (
    <>
      <SiteHeader />
      <DeleteAccountLegalContent
        copy={deleteAccountPageEn}
        supportEmail={supportEmail}
        lang="en"
      />
      <ChecklistDivider />
      <DeleteAccountLegalContent
        copy={deleteAccountPageRu}
        supportEmail={supportEmail}
        lang="ru"
      />
      <SiteFooter />
    </>
  );
}

function ChecklistDivider() {
  return <div className="container max-w-3xl border-t border-white/10 px-4" />;
}