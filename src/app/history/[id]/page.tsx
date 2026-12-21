import { HistoryDetailPageCsr } from "@/components/rendering/entries/HistoryDetailPageCsr";
import { HistoryDetailSkeleton } from "@/components/rendering/route-skeletons";
import { createPrivatePageMetadata } from "@/lib/seo/site";

/** Оболочка статична; данные расклада только на клиенте. */
export const dynamic = "force-static";

export const metadata = createPrivatePageMetadata(
  "Расклад",
  "Просмотр сохранённого результата практики."
);

export default function HistoryDetailPage() {
  return <HistoryDetailPageCsr fallback={<HistoryDetailSkeleton />} />;
}