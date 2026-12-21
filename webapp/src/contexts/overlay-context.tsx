"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { PracticeId } from "@/lib/practices";
import { useUserStore } from "@/store/user";

type OpenPracticePickerHandler = (practiceId?: PracticeId) => void;

type OverlayContextValue = {
  overlayOpen: boolean;
  setOverlayOpen: (open: boolean) => void;
  readingOpen: boolean;
  setReadingOpen: (open: boolean) => void;
  registerDismissHandler: (handler: (() => void) | null) => void;
  dismissOverlay: () => void;
  openPracticePicker: OpenPracticePickerHandler;
};
const OverlayContext = createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [readingOpen, setReadingOpen] = useState(false);
  const dismissHandlerRef = useRef<(() => void) | null>(null);

  const registerDismissHandler = useCallback((handler: (() => void) | null) => {
    dismissHandlerRef.current = handler;
  }, []);

  const dismissOverlay = useCallback(() => {
    dismissHandlerRef.current?.();
  }, []);

  const openPracticePicker = useCallback((practiceId?: PracticeId) => {
    useUserStore.getState().requestPracticeAccess(practiceId);
  }, []);

  return (
    <OverlayContext.Provider
      value={{
        overlayOpen,
        setOverlayOpen,
        readingOpen,
        setReadingOpen,
        registerDismissHandler,
        dismissOverlay,
        openPracticePicker,
      }}
    >
      {children}
    </OverlayContext.Provider>
  );
}

export function useOverlay() {
  const context = useContext(OverlayContext);

  if (!context) {
    throw new Error("useOverlay must be used within OverlayProvider");
  }

  return context;
}
