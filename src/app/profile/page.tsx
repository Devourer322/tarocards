import { ProfilePageCsr } from "@/components/rendering/entries/ProfilePageCsr";
import { PageHeaderSkeleton } from "@/components/rendering/route-skeletons";
import { createPrivatePageMetadata } from "@/lib/seo/site";

export const dynamic = "force-static";

export const metadata = createPrivatePageMetadata(
  "Профиль",
  "Личный кабинет: доступ к раскладам и настройкам аккаунта."
);

export default function ProfilePage() {
  return <ProfilePageCsr fallback={<PageHeaderSkeleton />} />;
}