import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ProfilePageClient } from "@/app/profile/ProfilePageClient";
import { createPrivatePageMetadata } from "@/lib/seo/private-page";

export const metadata = createPrivatePageMetadata(
  "Profile",
  "Account settings and reading allowance.",
);

export default function ProfilePage() {
  return (
    <>
      <SiteHeader />
      <ProfilePageClient />
      <SiteFooter />
    </>
  );
}