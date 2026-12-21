"use client";

import { useEffect, useState } from "react";
import {
  PREPARATION_MIN_MS,
  PREPARATION_STAGE_MS,
} from "@/lib/reading/preparation";

type UseReadingPreparationOptions = {
  active: boolean;
  skip?: boolean;
  dataReady?: boolean;
};

export function useReadingPreparation({
  active,
  skip = false,
  dataReady = true,
}: UseReadingPreparationOptions) {
  const [prepStage, setPrepStage] = useState(0);
  const [minPrepDone, setMinPrepDone] = useState(false);
  const [animationStarted, setAnimationStarted] = useState(false);

  const isPreparing = active && !skip && !animationStarted;
  const waitingForResponse = minPrepDone && !dataReady;

  useEffect(() => {
    if (!active) {
      setPrepStage(0);
      setMinPrepDone(false);
      setAnimationStarted(false);
      return;
    }

    if (skip) {
      setMinPrepDone(true);
      setAnimationStarted(true);
      return;
    }

    setPrepStage(0);
    setMinPrepDone(false);
    setAnimationStarted(false);

    const stageOneTimer = window.setTimeout(() => setPrepStage(1), PREPARATION_STAGE_MS);
    const stageTwoTimer = window.setTimeout(
      () => setPrepStage(2),
      PREPARATION_STAGE_MS * 2,
    );
    const minPrepTimer = window.setTimeout(() => setMinPrepDone(true), PREPARATION_MIN_MS);

    return () => {
      window.clearTimeout(stageOneTimer);
      window.clearTimeout(stageTwoTimer);
      window.clearTimeout(minPrepTimer);
    };
  }, [active, skip]);

  useEffect(() => {
    if (!active || skip || !minPrepDone || !dataReady || animationStarted) {
      return;
    }

    setAnimationStarted(true);
  }, [active, skip, minPrepDone, dataReady, animationStarted]);

  return {
    isPreparing,
    prepStage,
    waitingForResponse,
    animationStarted,
  };
}
