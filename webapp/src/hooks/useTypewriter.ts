"use client";

import { useEffect, useState } from "react";

export function useTypewriter(text: string, active: boolean, speedMs = 32) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed("");
      setDone(false);
      return;
    }

    setDisplayed("");
    setDone(false);

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(interval);
        setDone(true);
      }
    }, speedMs);

    return () => {
      window.clearInterval(interval);
    };
  }, [text, active, speedMs]);

  return { displayed, done };
}
