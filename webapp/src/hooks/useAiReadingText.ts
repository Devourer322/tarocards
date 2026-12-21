"use client";

import { useEffect, useState } from "react";
import { useUserStore } from "@/store/user";
import { useI18n } from "@/i18n/I18nProvider";

type UseAiReadingTextOptions = {
  readingId: string;
  active: boolean;
  context: unknown;
  fallback: string;
  skip?: boolean;
};

type AiReadingTextResult = {
  text: string;
  ready: boolean;
  source: "ai" | "static" | null;
};

export function useAiReadingText({
  readingId,
  active,
  context,
  fallback,
  skip = false,
}: UseAiReadingTextOptions): AiReadingTextResult {
  const { locale } = useI18n();
  const userId = useUserStore((state) => state.user?.id);
  const [text, setText] = useState<string | null>(null);
  const [ready, setReady] = useState(skip);
  const [source, setSource] = useState<"ai" | "static" | null>(skip ? "static" : null);

  useEffect(() => {
    if (!active) {
      setText(null);
      setReady(skip);
      setSource(skip ? "static" : null);
      return;
    }

    if (skip) {
      setText(fallback);
      setReady(true);
      setSource("static");
      return;
    }

    setText(null);
    setReady(false);
    setSource(null);

    if (!userId) {
      setText(fallback);
      setReady(true);
      setSource("static");
      return;
    }

    const controller = new AbortController();

    void (async () => {
      try {
        const response = await fetch("/api/readings/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ readingId, context, locale }),
          signal: controller.signal,
        });

        if (response.ok) {
          const data = (await response.json()) as {
            text: string;
            source: "ai" | "static";
          };
          setText(data.text);
          setSource(data.source);
        } else {
          setText(fallback);
          setSource("static");
        }
      } catch {
        if (!controller.signal.aborted) {
          setText(fallback);
          setSource("static");
        }
      } finally {
        if (!controller.signal.aborted) {
          setReady(true);
        }
      }
    })();

    return () => {
      controller.abort();
    };
  }, [active, skip, userId, readingId, fallback, context, locale]);

  return {
    text: text ?? (ready ? fallback : ""),
    ready,
    source,
  };
}
