import { useEffect, useState } from 'react';

export function useTypewriter(text: string, active: boolean, charMs = 22): string {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    if (!active || !text) {
      setDisplayed('');
      return;
    }

    setDisplayed('');
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(timer);
      }
    }, charMs);

    return () => clearInterval(timer);
  }, [text, active, charMs]);

  return displayed;
}