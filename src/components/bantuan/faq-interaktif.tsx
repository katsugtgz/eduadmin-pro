"use client";

import { useState } from "react";

import { BANTUAN_FAQ } from "@/components/bantuan/faq-data";
import {
  LinePill,
  StationNode,
  TRANSIT_LINE_ORDER,
  type TransitLineId,
} from "@/components/ui/transit-line";
import { cn } from "@/lib/utils";

type FilterValue = "semua" | TransitLineId;

export function FaqInteraktif({
  showTechnicalRef = false,
}: {
  showTechnicalRef?: boolean;
}) {
  const [filter, setFilter] = useState<FilterValue>("semua");

  const visibleFaqs =
    filter === "semua"
      ? BANTUAN_FAQ
      : BANTUAN_FAQ.filter((item) => item.line === filter);

  return (
    <div className="flex flex-col gap-5">
      {/* Real interactive Transit Line filter bar */}
      <div
        role="group"
        aria-label="Saring FAQ berdasarkan jalur layanan"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={filter === "semua"}
          onClick={() => setFilter("semua")}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            filter === "semua"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border-control bg-card text-foreground hover:bg-overlay-hover"
          )}
        >
          <span>
            Semua{" "}
            <span className="font-mono text-[11px]">
              ({BANTUAN_FAQ.length})
            </span>
          </span>
        </button>

        {TRANSIT_LINE_ORDER.map((line) => {
          const active = filter === line.id;
          const count = BANTUAN_FAQ.filter((item) => item.line === line.id).length;
          return (
            <button
              key={line.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(line.id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                active
                  ? `${line.pillClass} ${line.ringClass} border-2`
                  : "border-border-control bg-card text-foreground hover:bg-overlay-hover"
              )}
            >
              <span
                aria-hidden="true"
                className={cn("h-2 w-2 rounded-full", line.dotClass)}
              />
              <span className="font-mono">{line.code}</span>
              <span>
                {line.label}{" "}
                <span className="font-mono text-[11px]">({count})</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Menampilkan {visibleFaqs.length} dari {BANTUAN_FAQ.length} pertanyaan bantuan.
      </p>

      {/* Symmetrical 3x2 grid (6 total items when unfiltered) */}
      <ul className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        {visibleFaqs.map((item) => (
          <li key={item.q} className="list-none">
            <article className="flex h-full flex-col rounded-[var(--radius-container)] border border-border bg-card p-6 shadow-warm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <StationNode line={item.line} />
                  <span className="font-mono text-xs font-semibold text-foreground/80">
                    {item.kode}
                  </span>
                </div>
                <LinePill line={item.line} showLabel />
              </div>

              <h3 className="mt-4 font-display text-lg tracking-tight text-foreground sm:text-xl">
                {item.q}
              </h3>

              <p className="mt-2 max-w-[65ch] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {item.a}
                {showTechnicalRef && item.refDoc ? (
                  <>
                    {" "}
                    Referensi teknis:{" "}
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                      {item.refDoc}
                    </code>
                    .
                  </>
                ) : null}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
