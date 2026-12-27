"use client";

import {
  Archive,
  Bell,
  BookMarked,
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  CalendarCheck,
  ClipboardList,
  FileQuestion,
  FileText,
  GraduationCap,
  KeyRound,
  Printer,
  RefreshCw,
  Search,
  Settings,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { StationEmptyState } from "@/components/ui/data-table";
import { LineHeader } from "@/components/ui/transit-line";
import {
  TransitLineFilterBar,
  type TransitLineFilterValue,
} from "@/components/ui/transit-line-filter-bar";
import { type TransitLineId } from "@/components/ui/transit-line-meta";
import { KartuModul, type TampilanKartuModul } from "./kartu-modul";

export type ModulIconKey =
  | "archive"
  | "bell"
  | "bookMarked"
  | "bookOpen"
  | "bot"
  | "briefcase"
  | "calendar"
  | "calendarCheck"
  | "clipboardList"
  | "fileQuestion"
  | "fileText"
  | "graduationCap"
  | "keyRound"
  | "printer"
  | "refreshCw"
  | "settings"
  | "upload"
  | "users";

const MODUL_ICON_MAP: Record<ModulIconKey, LucideIcon> = {
  archive: Archive,
  bell: Bell,
  bookMarked: BookMarked,
  bookOpen: BookOpen,
  bot: Bot,
  briefcase: Briefcase,
  calendar: Calendar,
  calendarCheck: CalendarCheck,
  clipboardList: ClipboardList,
  fileQuestion: FileQuestion,
  fileText: FileText,
  graduationCap: GraduationCap,
  keyRound: KeyRound,
  printer: Printer,
  refreshCw: RefreshCw,
  settings: Settings,
  upload: Upload,
  users: Users,
};

export interface ModulItemData {
  readonly iconKey: ModulIconKey;
  readonly kode: string;
  readonly judul: string;
  readonly deskripsi: string;
  readonly href: string;
  readonly labelTombol: string;
  readonly tampilan?: TampilanKartuModul;
}

export interface GrupModulData {
  readonly line: TransitLineId;
  readonly judul: string;
  readonly deskripsi: string;
  readonly modules: readonly ModulItemData[];
}

type LineFilter = TransitLineFilterValue;

export function DaftarModulClient({
  grupModul,
  stationBadges,
}: {
  grupModul: readonly GrupModulData[];
  stationBadges: Readonly<Record<string, string>>;
}) {
  const [lineFilter, setLineFilter] = useState<LineFilter>("semua");
  const [query, setQuery] = useState("");
  const qNorm = query.trim().toLowerCase();

  const totalCount = grupModul.reduce((acc, g) => acc + g.modules.length, 0);
  const lineCounts: Record<TransitLineId, number> = {
    ops: grupModul.find((g) => g.line === "ops")?.modules.length ?? 0,
    academic: grupModul.find((g) => g.line === "academic")?.modules.length ?? 0,
    docs: grupModul.find((g) => g.line === "docs")?.modules.length ?? 0,
    gov: grupModul.find((g) => g.line === "gov")?.modules.length ?? 0,
  };

  const visibleGroups = grupModul
    .filter((grup) => lineFilter === "semua" || grup.line === lineFilter)
    .map((grup) => ({
      ...grup,
      modules: qNorm
        ? grup.modules.filter(
            (m) =>
              m.judul.toLowerCase().includes(qNorm) ||
              m.deskripsi.toLowerCase().includes(qNorm) ||
              m.kode.toLowerCase().includes(qNorm)
          )
        : grup.modules,
    }))
    .filter((grup) => grup.modules.length > 0);

  const shownCount = visibleGroups.reduce(
    (acc, g) => acc + g.modules.length,
    0
  );

  return (
    <div className="flex flex-col gap-2.5 sm:gap-5">
      <TransitLineFilterBar
        value={lineFilter}
        onChange={setLineFilter}
        counts={lineCounts}
        totalCount={totalCount}
        groupLabel="Saring modul berdasarkan jalur layanan"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Cari modul atau kode..."
        searchAriaLabel="Cari modul atau kode stasiun"
        showProportionBar
        compact
      />

      <p className="sr-only" aria-live="polite">
        Menampilkan {shownCount} dari {totalCount} modul sekolah.
      </p>

      {visibleGroups.length === 0 ? (
        <StationEmptyState
          icon={<Search className="size-5" />}
          title="Modul tidak ditemukan."
          description="Coba kata kunci lain atau pilih filter Semua untuk menampilkan seluruh stasiun layanan."
        />
      ) : (
        <nav
          aria-label="Modul Satuan Pendidikan"
          className="flex flex-col gap-7"
        >
          {visibleGroups.map((grup) => {
            const headingId = `modul-${grup.judul
              .toLowerCase()
              .replaceAll(" & ", "-")
              .replaceAll(" ", "-")}`;

            return (
              <section
                key={grup.judul}
                aria-labelledby={headingId}
                className="flex flex-col gap-2 sm:gap-3"
              >
                <LineHeader
                  line={grup.line}
                  title={grup.judul}
                  description={grup.deskripsi}
                  count={`${grup.modules.length} modul`}
                  headingId={headingId}
                />

                <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
                  <div
                    aria-hidden="true"
                    className="hidden border-b border-border bg-muted/55 px-6 py-2.5 font-mono text-xs font-semibold text-foreground/75 dark:text-foreground/85 lg:grid lg:grid-cols-[5.75rem_18rem_minmax(0,1fr)_13.5rem] lg:items-center lg:gap-4"
                  >
                    <span>Stasiun</span>
                    <span>Modul</span>
                    <span>Ringkasan</span>
                    <span className="text-right">Status &amp; Aksi</span>
                  </div>

                  <ul className="divide-y divide-border">
                    {grup.modules.map((modul, index) => (
                      <li key={modul.href}>
                        <KartuModul
                          icon={MODUL_ICON_MAP[modul.iconKey]}
                          kode={modul.kode}
                          line={grup.line}
                          judul={modul.judul}
                          deskripsi={modul.deskripsi}
                          href={modul.href}
                          labelTombol={modul.labelTombol}
                          tampilan={modul.tampilan}
                          statusTag={stationBadges[modul.kode]}
                          isFirst={index === 0}
                          isLast={index === grup.modules.length - 1}
                          hasTrack={grup.modules.length > 1}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </nav>
      )}
    </div>
  );
}
