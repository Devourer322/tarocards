import { HistoryPageCsr } from "@/components/rendering/entries/HistoryPageCsr";
import { PageHeaderSkeleton } from "@/components/rendering/route-skeletons";
import { createPrivatePageMetadata } from "@/lib/seo/site";

export const dynamic = "force-static";

export const metadata = createPrivatePageMetadata(
  "История",
  "Архив сохранённых раскладов и толкований."
);

export default function HistoryPage() {
  return <HistoryPageCsr fallback={<PageHeaderSkeleton />} />;
}