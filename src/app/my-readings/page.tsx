import { MyReadingsPageCsr } from "@/components/rendering/entries/MyReadingsPageCsr";
import { PageHeaderSkeleton } from "@/components/rendering/route-skeletons";
import { createPrivatePageMetadata } from "@/lib/seo/site";

export const dynamic = "force-static";

export const metadata = createPrivatePageMetadata(
  "Мои расклады",
  "Список пройденных практик и сохранённых толкований."
);

export default function MyReadingsPage() {
  return <MyReadingsPageCsr fallback={<PageHeaderSkeleton />} />;
}