"use client";

import { useEffect } from "react";
import { useOverlay } from "@/contexts/overlay-context";

type OverlayDismissBridgeProps = {
  onDismiss: () => void;
};

export function OverlayDismissBridge({ onDismiss }: OverlayDismissBridgeProps) {
  const { registerDismissHandler } = useOverlay();

  useEffect(() => {
    registerDismissHandler(onDismiss);

    return () => {
      registerDismissHandler(null);
    };
  }, [onDismiss, registerDismissHandler]);

  return null;
}
