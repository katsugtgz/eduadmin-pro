"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { TRANSIT_LINES, type TransitLineId } from "./transit-line-meta";

export interface JumpLinkItem {
  readonly href: string;
  readonly label: string;
}

const JUMP_INDEX_FG_CLASS: Record<TransitLineId, string> = {
  ops: "text-line-ops-fg",
  academic: "text-line-academic-fg",
  docs: "text-line-docs-fg",
  gov: "text-line-gov-fg dark:text-[#c084fc]",
};

/**
 * Interactive station section jump-link strip with uniform capsule radii and
 * active hash highlighting tied to the active transit line palette.
 */
export function StationJumpNav({
  jumpLinks,
  line,
  hasActions = false,
}: {
  jumpLinks?: readonly JumpLinkItem[];
  line: TransitLineId;
  hasActions?: boolean;
}) {
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash || "");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  if (!jumpLinks || jumpLinks.length === 0 || (hasActions && jumpLinks.length <= 2)) {
    return null;
  }

  const lineMeta = TRANSIT_LINES[line];

  return (
    <nav
      aria-label="Lompat ke bagian"
      className="mt-1 -mx-3.5 -mb-2 flex flex-wrap items-center gap-1.5 border-t border-border bg-muted/40 px-3.5 py-1.5 sm:-mx-5 sm:-mb-2 sm:px-5"
    >
      <span className="mr-0.5 shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-foreground/75">
        Lompat ke:
      </span>
      {jumpLinks.map((jump, idx) => {
        const isActive = activeHash === jump.href;
        return (
          <a
            key={jump.href}
            href={jump.href}
            aria-current={isActive ? "location" : undefined}
            onClick={() => setActiveHash(jump.href)}
            className={cn(
              "inline-flex min-h-6.5 shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-7 sm:gap-1.5 sm:px-2.5 sm:text-[11.5px]",
              isActive
                ? cn("font-semibold", lineMeta.pillClass)
                : "border-border-emphasized bg-card font-medium text-foreground hover:bg-overlay-hover"
            )}
          >
            <span
              className={cn(
                "font-mono text-[10.5px] font-semibold tabular-nums",
                isActive ? "opacity-95" : JUMP_INDEX_FG_CLASS[line]
              )}
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span>{jump.label.replace(/^↓\s*/, "")}</span>
            <ArrowDown className="size-3 shrink-0 text-foreground/75" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
