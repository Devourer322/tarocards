"use client";

import { useEffect } from "react";
import type { PracticeId } from "@/lib/practices";
import { registerOpenPickerHandler } from "@/store/user";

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