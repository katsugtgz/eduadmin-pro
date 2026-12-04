import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type TampilanKartuModul = "utama" | "standar" | "ringkas";

const GAYA_KARTU: Record<TampilanKartuModul, string> = {
  utama: "p-5 md:p-6 lg:col-span-2",
  standar: "p-5",
  ringkas: "p-4 md:p-5",
};

const GAYA_IKON: Record<TampilanKartuModul, string> = {
  utama: "h-12 w-12 rounded-[16px]",
  standar: "h-10 w-10 rounded-[14px]",
  ringkas: "h-9 w-9 rounded-[12px]",
};

/**
 * Kartu nav-link modul pada dashboard Satuan Pendidikan aktif.
 */
export function KartuModul({
  icon: Ikon,
  judul,
  deskripsi,
  href,
  labelTombol,
  tampilan = "standar",
}: {
  icon: LucideIcon;
  judul: string;
  deskripsi: string;
  href: string;
  labelTombol: string;
  tampilan?: TampilanKartuModul;
}) {
  return (
    <div
      className={cn(
        "group flex h-full flex-col justify-between gap-4 rounded-[24px] border border-outline-variant/65 bg-surface-container-low text-on-surface shadow-warm transition-colors hover:border-primary/40 hover:bg-surface-container hover:shadow-warm-lg t-lift",
        GAYA_KARTU[tampilan]
      )}
    >
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            "flex shrink-0 items-center justify-center bg-primary-container text-on-primary-container transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
            GAYA_IKON[tampilan]
          )}
          aria-hidden="true"
        >
          <Ikon className="h-5 w-5" />
        </span>
        <div>
          <p className="font-display text-base text-on-surface">{judul}</p>
          <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
            {deskripsi}
          </p>
        </div>
      </div>
      <Button
        asChild
        variant="outline"
        size="sm"
        className="w-full justify-center sm:w-fit"
      >
        <Link href={href}>{labelTombol}</Link>
      </Button>
    </div>
  );
}
