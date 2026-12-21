"use client";

import { useEffect } from "react";
import { registerOpenPickerHandler } from "@/store/user";
import type { PracticeId } from "@/lib/practices";

type PracticePickerBridgeProps = {
  onOpen: (practiceId?: PracticeId) => void;
};

export function PracticePickerBridge({ onOpen }: PracticePickerBridgeProps) {
  useEffect(() => {
    registerOpenPickerHandler(onOpen);

    return () => {
      registerOpenPickerHandler(null);
    };
  }, [onOpen]);

  return null;
}
