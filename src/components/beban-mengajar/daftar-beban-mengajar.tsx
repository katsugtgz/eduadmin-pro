"use client";

import { Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { KosongDenganTautan } from "@/components/kosong-dengan-tautan";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DataTableShell,
  StationEmptyState,
  TableColumns,
  type TableColumn,
} from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Semester } from "@/db/queries/beban-mengajar";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-beban-mengajar-baru";

/**
 * An enriched "view" row for a Beban Mengajar assignment.
 */
export interface BarisBebanMengajar {
  readonly id: string;
  readonly ptkNama: string;
  readonly mataPelajaranNama: string;
  /** Rombongan Belajar nama OR Tingkat nama — whichever the row targets. */
  readonly targetNama: string;
  readonly semester: Semester;
}

type BebanSortKey = "ptkNama" | "mataPelajaranNama" | "targetNama";
type BebanSortState = { readonly key: BebanSortKey; readonly dir: "asc" | "desc" } | null;

function labelSemester(semester: Semester): string {
  return semester === "ganjil" ? "Ganjil" : "Genap";
}

function sortBebanRows(
  rows: readonly BarisBebanMengajar[],
  sortState: BebanSortState
): BarisBebanMengajar[] {
  if (!sortState) return [...rows];
  const factor = sortState.dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const cmp = a[sortState.key].localeCompare(b[sortState.key], "id", {
      numeric: sortState.key === "targetNama",
    });
    if (cmp !== 0) return cmp * factor;
    return a.ptkNama.localeCompare(b.ptkNama, "id");
  });
}

function buildBebanColumns(
  bolehKelola: boolean,
  sortState: BebanSortState,
  onSort: (key: BebanSortKey) => void
): TableColumn[] {
  const dirFor = (key: BebanSortKey): "asc" | "desc" | "none" =>
    sortState && sortState.key === key ? sortState.dir : "none";
  return [
    {
      label: "Guru / PTK",
      className: "w-[30%]",
      sortDirection: dirFor("ptkNama"),
      onSort: () => onSort("ptkNama"),
    },
    {
      label: "Mata Pelajaran",
      className: "w-[28%]",
      sortDirection: dirFor("mataPelajaranNama"),
      onSort: () => onSort("mataPelajaranNama"),
    },
    {
      label: "Target Rombel / Tingkat",
      className: "w-[18%]",
      sortDirection: dirFor("targetNama"),
      onSort: () => onSort("targetNama"),
    },
    { label: "Semester", className: "w-[12%]" },
    ...(bolehKelola ? [{ label: "Aksi", className: "w-[12%] text-right" }] : []),
  ];
}

function BebanToolbar({
  query,
  onQueryChange,
  targetFilter,
  onTargetChange,
  targetOptions,
  semesterFilter,
  onSemesterChange,
  totalCount,
  ganjilCount,
  genapCount,
}: {
  query: string;
  onQueryChange: (val: string) => void;
  targetFilter: string;
  onTargetChange: (val: string) => void;
  targetOptions: readonly string[];
  semesterFilter: "semua" | Semester;
  onSemesterChange: (val: "semua" | Semester) => void;
  totalCount: number;
  ganjilCount: number;
  genapCount: number;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-border bg-muted/25 p-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2.5 sm:p-3.5">
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground sm:left-3.5 sm:size-4"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Cari guru, mapel, rombel..."
            aria-label="Cari beban mengajar"
            className="h-9 min-h-9 pl-8 pr-2.5 text-xs sm:pl-9 sm:pr-3 sm:text-sm"
          />
        </div>
        <div className="min-w-0 sm:w-44">
          <Select
            aria-label="Filter target rombel atau tingkat"
            value={targetFilter}
            onChange={(e) => onTargetChange(e.target.value)}
            className="h-9 min-h-9 px-2.5 pr-7 text-xs sm:px-3 sm:pr-8 sm:text-sm"
          >
            <option value="semua">Semua Rombel</option>
            {targetOptions.map((target) => (
              <option key={target} value={target}>
                {target}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter semester beban mengajar"
        className="flex flex-wrap items-center gap-1.5"
      >
        {(
          [
            { value: "semua", label: `Semua (${totalCount})` },
            { value: "ganjil", label: `Ganjil (${ganjilCount})` },
            { value: "genap", label: `Genap (${genapCount})` },
          ] as const
        ).map((opt) => {
          const active = semesterFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onSemesterChange(opt.value)}
              className={cn(
                "inline-flex min-h-8 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive table of Beban Mengajar with embedded search, class filter, and sortable headers.
 */
export function DaftarBebanMengajar({
  beban,
  bolehKelola,
  hapusAction,
}: {
  beban: readonly BarisBebanMengajar[];
  bolehKelola: boolean;
  hapusAction: ServerAksi;
}) {
  const [query, setQuery] = useState("");
  const [targetFilter, setTargetFilter] = useState("semua");
  const [semesterFilter, setSemesterFilter] = useState<"semua" | Semester>("semua");
  const [sortState, setSortState] = useState<BebanSortState>({
    key: "ptkNama",
    dir: "asc",
  });

  const targetOptions = useMemo(
    () =>
      Array.from(new Set(beban.map((r) => r.targetNama))).sort((a, b) =>
        a.localeCompare(b, "id", { numeric: true })
      ),
    [beban]
  );

  const ganjilCount = useMemo(
    () => beban.filter((r) => r.semester === "ganjil").length,
    [beban]
  );
  const genapCount = beban.length - ganjilCount;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = beban.filter((row) => {
      if (targetFilter !== "semua" && row.targetNama !== targetFilter) return false;
      if (semesterFilter !== "semua" && row.semester !== semesterFilter) return false;
      if (!q) return true;
      return (
        row.ptkNama.toLowerCase().includes(q) ||
        row.mataPelajaranNama.toLowerCase().includes(q) ||
        row.targetNama.toLowerCase().includes(q)
      );
    });
    return sortBebanRows(list, sortState);
  }, [beban, query, targetFilter, semesterFilter, sortState]);

  if (beban.length === 0) {
    return (
      <KosongDenganTautan
        pesan="Belum ada Beban Mengajar."
        href={bolehKelola ? "#form-beban-mengajar" : "/dashboard/akses"}
        labelTautan={bolehKelola ? "Tambah Beban Mengajar" : "Buka Akses"}
      />
    );
  }

  const toggleSort = (key: BebanSortKey) => {
    setSortState((prev) =>
      prev && prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  const columns = buildBebanColumns(bolehKelola, sortState, toggleSort);

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      <BebanToolbar
        query={query}
        onQueryChange={setQuery}
        targetFilter={targetFilter}
        onTargetChange={setTargetFilter}
        targetOptions={targetOptions}
        semesterFilter={semesterFilter}
        onSemesterChange={setSemesterFilter}
        totalCount={beban.length}
        ganjilCount={ganjilCount}
        genapCount={genapCount}
      />

      {filtered.length === 0 ? (
        <div className="p-4">
          <StationEmptyState
            icon={<Search className="size-5" />}
            title="Penugasan tidak ditemukan."
            description="Ubah kata kunci pencarian atau pilih filter rombel lain."
            className="py-5"
          />
        </div>
      ) : (
        <DataTableShell
          label="Daftar Beban Mengajar"
          className="rounded-none border-0 shadow-none"
        >
          <TableColumns columns={columns} className="hidden md:table-header-group" />
          <tbody className="block divide-y divide-border md:table-row-group">
            {filtered.map((row) => (
              <tr
                key={row.id}
                className="grid grid-cols-2 gap-x-3 gap-y-1.5 p-4 align-middle transition-colors hover:bg-overlay-hover md:table-row md:p-0"
              >
                <td className="col-span-2 block p-0 font-semibold text-foreground md:table-cell md:px-4 md:py-2.5">
                  <span>{row.ptkNama}</span>
                </td>
                <td className="col-span-2 block p-0 text-sm text-foreground md:table-cell md:px-4 md:py-2.5">
                  {row.mataPelajaranNama}
                </td>
                <td className="block p-0 font-mono text-xs text-muted-foreground before:mr-1.5 before:font-sans before:content-['Rombel:'] md:table-cell md:px-4 md:py-2.5 md:font-mono md:text-xs md:text-foreground/85 md:before:content-none">
                  {row.targetNama}
                </td>
                <td className="block justify-self-end p-0 md:table-cell md:px-4 md:py-2.5">
                  <Badge variant={row.semester === "ganjil" ? "info-muted" : "secondary"}>
                    {labelSemester(row.semester)}
                  </Badge>
                </td>
                {bolehKelola ? (
                  <td className="col-span-2 flex justify-end pt-1 md:table-cell md:px-4 md:py-2.5 md:text-right">
                    <form action={hapusAction} className="inline-block">
                      <input type="hidden" name="id" value={row.id} />
                      <Button
                        type="submit"
                        variant="destructive-outline"
                        size="sm"
                        className="h-8 min-h-8 min-w-0 shrink-0 px-2.5 text-xs font-medium"
                        aria-label={`Hapus ${row.ptkNama} (${row.mataPelajaranNama})`}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                        Hapus
                      </Button>
                    </form>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </DataTableShell>
      )}
    </div>
  );
}
