import type { ImplementedReadingId } from "@/lib/practices/implemented-readings";
import { useI18n } from "@/i18n/I18nProvider";

export function useReadingScreen(readingId: ImplementedReadingId) {
  const { messages } = useI18n();
  const { common, preparation, screens } = messages.readingsUi;

  return {
    common,
    preparation,
    screen: screens[readingId],
  };
}