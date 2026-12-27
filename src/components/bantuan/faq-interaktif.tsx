"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { BANTUAN_FAQ } from "@/components/bantuan/faq-data";
import { StationEmptyState } from "@/components/ui/data-table";
import {
  LinePill,
  StationNode,
} from "@/components/ui/transit-line";
import {
  TransitLineFilterBar,
  type TransitLineFilterValue,
} from "@/components/ui/transit-line-filter-bar";
import { type TransitLineId } from "@/components/ui/transit-line-meta";
import { cn } from "@/lib/utils";

type FilterValue = TransitLineFilterValue;

const FAQ_CTA_COLOR_CLASS: Record<TransitLineId, string> = {
  ops: "text-line-ops-fg",
  academic: "text-line-academic-fg",
  docs: "text-line-docs-fg",
  gov: "text-line-gov-fg",
};

export function FaqInteraktif({
  showTechnicalRef = false,
}: {
  showTechnicalRef?: boolean;
}) {
  const [filter, setFilter] = useState<FilterValue>("semua");
  const [query, setQuery] = useState("");
  const qNorm = query.trim().toLowerCase();

  const visibleFaqs = BANTUAN_FAQ.filter((item) => {
    if (filter !== "semua" && item.line !== filter) return false;
    if (!qNorm) return true;
    return (
      item.q.toLowerCase().includes(qNorm) ||
      item.a.toLowerCase().includes(qNorm) ||
      item.kode.toLowerCase().includes(qNorm)
    );
  });

  const lineCounts: Record<TransitLineId, number> = {
    ops: BANTUAN_FAQ.filter((item) => item.line === "ops").length,
    academic: BANTUAN_FAQ.filter((item) => item.line === "academic").length,
    docs: BANTUAN_FAQ.filter((item) => item.line === "docs").length,
    gov: BANTUAN_FAQ.filter((item) => item.line === "gov").length,
  };

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <TransitLineFilterBar
        value={filter}
        onChange={setFilter}
        counts={lineCounts}
        totalCount={BANTUAN_FAQ.length}
        groupLabel="Saring FAQ berdasarkan jalur layanan"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Cari topik FAQ..."
        searchAriaLabel="Cari pertanyaan bantuan"
        showProportionBar
        proportionUnit="topik"
        compact
        searchFirst
      />

      <p className="sr-only" aria-live="polite">
        Menampilkan {visibleFaqs.length} dari {BANTUAN_FAQ.length} pertanyaan bantuan.
      </p>

      {/* Symmetrical 3x2 grid (6 total items when unfiltered) */}
      {visibleFaqs.length === 0 ? (
        <StationEmptyState
          icon={<Search className="size-5" />}
          title="Topik bantuan tidak ditemukan."
          description="Coba kata kunci lain atau pilih filter Semua untuk menampilkan seluruh FAQ."
        />
      ) : (
        <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:gap-4 md:grid-cols-2">
        {visibleFaqs.map((item) => (
          <li key={item.q} className="list-none">
            <article className="flex h-full flex-col rounded-[var(--radius-container)] border border-border bg-card p-4 shadow-warm sm:p-6">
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

              {showTechnicalRef && item.stationHref && item.stationCta ? (
                <div className="mt-auto border-t border-border/70 pt-3">
                  <Link
                    href={item.stationHref}
                    className={cn(
                      "inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      FAQ_CTA_COLOR_CLASS[item.line]
                    )}
                  >
                    <span>{item.stationCta}</span>
                    <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </article>
          </li>
        ))}
        </ul>
      )}
    </div>
  );
}
