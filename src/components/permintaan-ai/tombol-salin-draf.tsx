"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

/** Compact client button that copies the AI draft text cleanly. */
export function TombolSalinDraf({ teks }: { teks: string }) {
  const [salin, setSalin] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard?.writeText(teks);
      setSalin(true);
      setTimeout(() => setSalin(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure / headless test contexts
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      onClick={handleCopy}
      className="h-7 min-h-7 gap-1.5 px-2.5 text-xs"
    >
      {salin ? (
        <>
          <Check className="size-3.5 text-on-success-muted" aria-hidden="true" />
          Tersalin
        </>
      ) : (
        <>
          <Copy className="size-3.5" aria-hidden="true" />
          Salin Draf
        </>
      )}
    </Button>
  );
}
