import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SignInPageClient } from "@/app/sign-in/SignInPageClient";

export default function SignInPage() {
  return (
    <>
      <SiteHeader />
      <SignInPageClient />
      <SiteFooter />
    </>
  );
}