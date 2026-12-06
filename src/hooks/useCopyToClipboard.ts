'use client';

import { useCallback, useState } from 'react';

export function useCopyToClipboard(text: string, resetMs = 2_000) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), resetMs);
    } catch {
      setCopied(false);
    }
  }, [text, resetMs]);

  return { copied, copy };
}
