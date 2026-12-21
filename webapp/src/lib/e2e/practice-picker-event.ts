import type { PracticeId } from "@/lib/practices";

/** Событие для Playwright smoke (открывает picker без входа). */
export const E2E_OPEN_PICKER_EVENT = "arcana:e2e-open-picker";

export type E2EOpenPickerDetail = {
  practiceId?: PracticeId;
};

export function dispatchE2EOpenPracticePicker(practiceId?: PracticeId) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent<E2EOpenPickerDetail>(E2E_OPEN_PICKER_EVENT, {
      detail: { practiceId },
    }),
  );
}