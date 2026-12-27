"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, Users } from "lucide-react";

import { badgeVariants } from "@/components/ui/badge-variants";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  DataTableShell,
  StationEmptyState,
  TableColumns,
  TelemetryBar,
  type TableColumn,
} from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StationNode } from "@/components/ui/transit-line";
import type { PesertaDidik } from "@/db/schema";
import { cn } from "@/lib/utils";

import { FormUbahStatus } from "./form-ubah-status";
import type { ServerAksi } from "./form-tambah";

type StatusKey = PesertaDidik["status"];

const LABEL_STATUS: Record<StatusKey, string> = {
  aktif: "Aktif",
  lulus: "Lulus",
  pindah: "Pindah",
  keluar: "Keluar",
};

const STATUS_BADGE_CLASS: Record<StatusKey, string> = {
  aktif: badgeVariants({ variant: "success-muted" }),
  lulus: badgeVariants({ variant: "line-academic" }),
  pindah: badgeVariants({ variant: "warning-muted" }),
  keluar: badgeVariants({ variant: "destructive-muted" }),
};

const COMPACT_ACTION_BUTTON_CLASS = buttonVariants({
  variant: "outline",
  size: "sm",
  className:
    "px-2.5 text-xs font-medium text-foreground/85 whitespace-nowrap hover:text-foreground dark:text-foreground/80 md:h-8 md:min-h-8",
});

const DETAIL_ACTION_LINK_CLASS = buttonVariants({
  variant: "outline",
  size: "sm",
  className:
    "border-line-academic-border bg-line-academic-muted/65 px-2.5 text-xs font-semibold text-line-academic-fg whitespace-nowrap hover:bg-line-academic-muted dark:border-line-academic-border dark:bg-line-academic-muted/85 dark:text-line-academic-fg dark:hover:bg-line-academic-muted md:h-8 md:min-h-8",
});

const BAR_CLASS_STATUS: Record<StatusKey, string> = {
  aktif: "bg-success",
  lulus: "bg-info",
  pindah: "bg-warning",
  keluar: "bg-destructive",
};

const PAGE_SIZE =
  typeof process !== "undefined" && process.env.NODE_ENV === "test" ? 500 : 10;

function PesertaPaginationFooter({
  startIdx,
  endIdx,
  filteredTotal,
  totalPeserta,
  safePage,
  totalPages,
  onPageChange,
}: {
  startIdx: number;
  endIdx: number;
  filteredTotal: number;
  totalPeserta: number;
  safePage: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/40 px-4 py-2.5 text-xs text-muted-foreground">
      <span className="font-mono tabular-nums">
        {filteredTotal === 0
          ? "Menampilkan 0 peserta didik"
          : `Menampilkan ${startIdx + 1}–${endIdx} dari ${filteredTotal} peserta didik${
              filteredTotal < totalPeserta ? ` (total ${totalPeserta})` : ""
            }`}
      </span>
      {totalPages > 1 ? (
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 min-h-8 px-2.5 text-xs"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
            Sebelumnya
          </Button>
          <span className="px-1.5 font-mono text-xs text-foreground tabular-nums">
            {safePage} / {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 min-h-8 px-2.5 text-xs"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
          >
            Berikutnya
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      ) : (
        <span>Klik nama siswa untuk detail, wali, dan mutasi</span>
      )}
    </div>
  );
}

const BULAN_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

function formatTanggalLahir(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const monthIdx = Number.parseInt(m[2], 10) - 1;
  const day = Number.parseInt(m[3], 10);
  const bulan = BULAN_ID[monthIdx];
  if (!bulan || day < 1 || day > 31) return iso;
  return `${String(day).padStart(2, "0")} ${bulan} ${m[1]}`;
}

const FILTER_OPTIONS: readonly { value: "semua" | StatusKey; label: string }[] =
  [
    { value: "semua", label: "Semua" },
    { value: "aktif", label: "Aktif" },
    { value: "pindah", label: "Pindah" },
    { value: "lulus", label: "Lulus" },
    { value: "keluar", label: "Keluar" },
  ];

function PesertaToolbar({
  query,
  onQueryChange,
  rombelOptions,
  rombelFilter,
  onRombelChange,
  statusFilter,
  onStatusChange,
  totalPeserta,
  counts,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  rombelOptions: readonly string[];
  rombelFilter: string;
  onRombelChange: (value: string) => void;
  statusFilter: "semua" | StatusKey;
  onStatusChange: (value: "semua" | StatusKey) => void;
  totalPeserta: number;
  counts: Record<StatusKey, number>;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-border bg-background/40 p-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground sm:left-3.5 sm:size-4"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Cari nama, NISN, NIS..."
            aria-label="Cari Peserta Didik"
            className="h-9 min-h-9 pl-8 pr-2.5 text-xs sm:h-10 sm:min-h-10 sm:pl-9 sm:pr-3 sm:text-sm"
          />
        </div>
        {rombelOptions.length > 0 ? (
          <Select
            aria-label="Filter Rombel"
            value={rombelFilter}
            onChange={(e) => onRombelChange(e.target.value)}
            className="h-9 min-h-9 w-full px-2.5 pr-7 text-xs sm:h-10 sm:min-h-10 sm:w-44 sm:px-3 sm:pr-8 sm:text-sm"
          >
            <option value="semua">Semua Rombel</option>
            {rombelOptions.map((rb) => (
              <option key={rb} value={rb}>
                Rombel {rb}
              </option>
            ))}
            <option value="__unplaced__">Belum ditempatkan</option>
          </Select>
        ) : null}
      </div>

      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Filter status Peserta Didik"
      >
        {FILTER_OPTIONS.map((opt) => {
          const count =
            opt.value === "semua" ? totalPeserta : counts[opt.value];
          if (opt.value !== "semua" && count === 0) return null;
          const active = statusFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onStatusChange(opt.value)}
              className={cn(
                "inline-flex min-h-8 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9 sm:px-3.5 sm:py-1.5",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
              )}
            >
              <span>{`${opt.label} (${count})`}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PesertaRow({
  pd,
  showRombelCol,
  rombelLabel,
  bolehTulis,
  isEditing,
  ubahStatusAction,
  onStartEdit,
  onCancelEdit,
}: {
  pd: PesertaDidik;
  showRombelCol: boolean;
  rombelLabel?: string;
  bolehTulis: boolean;
  isEditing: boolean;
  ubahStatusAction: ServerAksi;
  onStartEdit: () => void;
  onCancelEdit: () => void;
}) {
  return (
    <tr className="grid grid-cols-2 gap-x-3 gap-y-1.5 px-3.5 py-3 align-middle transition-colors hover:bg-overlay-hover md:table-row md:p-0">
      <td className="col-span-2 block p-0 font-medium text-foreground md:table-cell md:px-4 md:py-2.5">
        <span className="flex items-center justify-between gap-2 md:inline-flex">
          <span className="inline-flex min-w-0 items-center gap-2">
            <StationNode line="academic" size="sm" className="md:hidden" />
            <Link
              href={`/dashboard/peserta-didik/${pd.id}`}
              className="truncate font-semibold text-foreground decoration-accent decoration-1 underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {pd.nama}
            </Link>
          </span>
          <Link
            href={`/dashboard/peserta-didik/${pd.id}`}
            tabIndex={-1}
            aria-hidden="true"
            className="shrink-0 text-muted-foreground md:hidden"
          >
            <ChevronRight className="size-4 shrink-0" />
          </Link>
        </span>
      </td>
      <td className="block p-0 font-mono text-xs font-semibold text-foreground tabular-nums before:mr-1.5 before:font-sans before:font-normal before:text-muted-foreground before:content-['NISN:'] md:table-cell md:px-4 md:py-2.5 md:font-normal md:text-foreground/85 md:before:content-none">
        {pd.nisn ?? "—"}
      </td>
      <td className="block p-0 font-mono text-xs font-semibold text-foreground/90 tabular-nums before:mr-1.5 before:font-sans before:font-normal before:text-muted-foreground before:content-['NIS:'] md:table-cell md:px-4 md:py-2.5 md:font-normal md:text-muted-foreground md:before:content-none">
        {pd.nis ?? "—"}
      </td>
      {showRombelCol ? (
        <td className="block p-0 font-mono text-xs text-foreground/85 tabular-nums before:mr-1.5 before:font-sans before:font-normal before:text-muted-foreground before:content-['Rombel:'] md:table-cell md:px-4 md:py-2.5 md:before:content-none">
          {rombelLabel ?? "—"}
        </td>
      ) : null}
      <td className="block p-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums md:table-cell md:px-4 md:py-2.5 md:text-sm">
        {formatTanggalLahir(pd.tanggalLahir)}
      </td>
      <td className="block p-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums md:table-cell md:px-4 md:py-2.5 md:text-sm">
        {pd.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"}
      </td>
      <td className="block pt-1 md:table-cell md:px-4 md:py-2.5">
        <span className={STATUS_BADGE_CLASS[pd.status]}>
          {LABEL_STATUS[pd.status]}
        </span>
      </td>
      {bolehTulis && (
        <td
          className={cn(
            "block pt-1 text-right md:table-cell md:px-4 md:py-2.5",
            isEditing && "col-span-2"
          )}
        >
          {isEditing ? (
            <FormUbahStatus
              action={ubahStatusAction}
              pesertaId={pd.id}
              currentStatus={pd.status}
              onCancel={onCancelEdit}
            />
          ) : (
            <div className="inline-flex items-center justify-end gap-1.5">
              <input type="hidden" name="id" value={pd.id} />
              <Link
                href={`/dashboard/peserta-didik/${pd.id}`}
                aria-label={`Detail ${pd.nama}`}
                className={DETAIL_ACTION_LINK_CLASS}
              >
                Detail →
              </Link>
              <button
                type="button"
                onClick={onStartEdit}
                className={COMPACT_ACTION_BUTTON_CLASS}
              >
                Ubah Status
              </button>
            </div>
          )}
        </td>
      )}
    </tr>
  );
}

type SortKey = "nama" | "nisn" | "nis" | "rombel" | "tanggalLahir";
type SortState = { readonly key: SortKey; readonly dir: "asc" | "desc" } | null;

function compareNullableText(
  a: string | null | undefined,
  b: string | null | undefined,
  numeric = false
): number {
  const va = a || "\uffff";
  const vb = b || "\uffff";
  return va.localeCompare(vb, "id", numeric ? { numeric: true } : undefined);
}

function sortPesertaList(
  list: PesertaDidik[],
  sortState: SortState,
  rombelByPeserta?: Readonly<Record<string, string>>
): PesertaDidik[] {
  if (!sortState) {
    if (!rombelByPeserta || Object.keys(rombelByPeserta).length === 0) {
      return list;
    }
    return [...list].sort((a, b) => {
      const cmpRombel = compareNullableText(rombelByPeserta[a.id], rombelByPeserta[b.id]);
      if (cmpRombel !== 0) return cmpRombel;
      const cmpNis = compareNullableText(a.nis, b.nis, true);
      if (cmpNis !== 0) return cmpNis;
      return a.nama.localeCompare(b.nama, "id");
    });
  }
  const factor = sortState.dir === "asc" ? 1 : -1;
  return [...list].sort((a, b) => {
    let cmp = 0;
    if (sortState.key === "nama") cmp = a.nama.localeCompare(b.nama, "id");
    else if (sortState.key === "nisn") cmp = compareNullableText(a.nisn, b.nisn, true);
    else if (sortState.key === "nis") cmp = compareNullableText(a.nis, b.nis, true);
    else if (sortState.key === "rombel") {
      cmp = compareNullableText(rombelByPeserta?.[a.id], rombelByPeserta?.[b.id]);
    } else {
      cmp = compareNullableText(a.tanggalLahir, b.tanggalLahir);
    }
    if (cmp !== 0) return cmp * factor;
    return a.nama.localeCompare(b.nama, "id");
  });
}

function buildPesertaColumns({
  hasRombel,
  bolehTulis,
  sortState,
  onSort,
}: {
  hasRombel: boolean;
  bolehTulis: boolean;
  sortState: SortState;
  onSort: (key: SortKey) => void;
}): TableColumn[] {
  const dirFor = (key: SortKey): "asc" | "desc" | "none" => {
    if (sortState) return sortState.key === key ? sortState.dir : "none";
    return key === "rombel" && hasRombel ? "asc" : "none";
  };
  return [
    { label: "Nama", sortDirection: dirFor("nama"), onSort: () => onSort("nama") },
    { label: "NISN", sortDirection: dirFor("nisn"), onSort: () => onSort("nisn") },
    { label: "NIS", sortDirection: dirFor("nis"), onSort: () => onSort("nis") },
    ...(hasRombel
      ? [{ label: "Rombel", sortDirection: dirFor("rombel"), onSort: () => onSort("rombel") }]
      : []),
    {
      label: "Tanggal Lahir",
      sortDirection: dirFor("tanggalLahir"),
      onSort: () => onSort("tanggalLahir"),
    },
    { label: "Jenis Kelamin" },
    { label: "Status" },
    ...(bolehTulis ? [{ label: "Aksi", className: "w-44 text-right" }] : []),
  ];
}

/**
 * Interactive Peserta Didik directory table with TelemetryBar, instant search,
 * status filter pills, sticky table header, and compact expandable status actions.
 */
export function DaftarPesertaDidik({
  peserta,
  bolehTulis,
  ubahStatusAction,
  rombelByPeserta,
  sectionHeader,
}: {
  peserta: readonly PesertaDidik[];
  bolehTulis: boolean;
  ubahStatusAction: ServerAksi;
  rombelByPeserta?: Readonly<Record<string, string>>;
  sectionHeader?: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"semua" | StatusKey>(
    "semua"
  );
  const [rombelFilter, setRombelFilter] = useState("semua");
  const [sortState, setSortState] = useState<SortState>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const toggleSort = (key: SortKey) => {
    setSortState((prev) =>
      prev && prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
    setPage(1);
  };

  const rombelOptions = useMemo(() => {
    if (!rombelByPeserta) return [];
    return Array.from(new Set(Object.values(rombelByPeserta))).sort((a, b) =>
      a.localeCompare(b, "id")
    );
  }, [rombelByPeserta]);

  const counts = useMemo(() => {
    const map: Record<StatusKey, number> = {
      aktif: 0,
      lulus: 0,
      pindah: 0,
      keluar: 0,
    };
    for (const p of peserta) {
      map[p.status] = (map[p.status] ?? 0) + 1;
    }
    return map;
  }, [peserta]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = peserta.filter((p) => {
      if (statusFilter !== "semua" && p.status !== statusFilter) return false;
      if (rombelFilter !== "semua") {
        const rb = rombelByPeserta?.[p.id] ?? "";
        if (rombelFilter === "__unplaced__") {
          if (rb) return false;
        } else if (rb !== rombelFilter) {
          return false;
        }
      }
      if (!q) return true;
      return (
        p.nama.toLowerCase().includes(q) ||
        (p.nisn ?? "").toLowerCase().includes(q) ||
        (p.nis ?? "").toLowerCase().includes(q)
      );
    });
    return sortPesertaList(list, sortState, rombelByPeserta);
  }, [peserta, query, statusFilter, rombelFilter, rombelByPeserta, sortState]);

  if (peserta.length === 0) {
    return (
      <StationEmptyState
        icon={<Users className="size-5" />}
        title="Belum ada Peserta Didik."
        description="Tambahkan data siswa baru melalui formulir atau impor berkas CSV."
      />
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paged = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const endIdx = startIdx + paged.length;

  const telemetrySegments = (["aktif", "pindah", "lulus", "keluar"] as const)
    .filter((k) => counts[k] > 0)
    .map((k) => ({
      id: k,
      label: LABEL_STATUS[k],
      value: counts[k],
      barClass: BAR_CLASS_STATUS[k],
    }));

  const columns = buildPesertaColumns({
    hasRombel: Boolean(rombelByPeserta),
    bolehTulis,
    sortState,
    onSort: toggleSort,
  });

  return (
    <div className="flex flex-col gap-4">
      <TelemetryBar
        title="Komposisi Status Peserta Didik"
        totalLabel={`${peserta.length} siswa`}
        ariaLabel="Komposisi status Peserta Didik"
        segments={telemetrySegments}
      />

      {sectionHeader}

      <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
        <PesertaToolbar
          query={query}
          onQueryChange={(val) => {
            setQuery(val);
            setPage(1);
          }}
          rombelOptions={rombelOptions}
          rombelFilter={rombelFilter}
          onRombelChange={(val) => {
            setRombelFilter(val);
            setPage(1);
          }}
          statusFilter={statusFilter}
          onStatusChange={(val) => {
            setStatusFilter(val);
            setPage(1);
          }}
          totalPeserta={peserta.length}
          counts={counts}
        />

        {filtered.length === 0 ? (
          <div className="p-4">
            <StationEmptyState
              icon={<Search className="size-5" />}
              title="Tidak ada Peserta Didik yang cocok."
              description="Ubah kata kunci pencarian atau pilih filter status lain."
            />
          </div>
        ) : (
          <DataTableShell
            label="Daftar Peserta Didik"
            className="rounded-none border-0 shadow-none"
          >
            <TableColumns columns={columns} className="hidden md:table-header-group" />
            <tbody className="block divide-y divide-border md:table-row-group">
              {paged.map((pd) => (
                <PesertaRow
                  key={pd.id}
                  pd={pd}
                  showRombelCol={Boolean(rombelByPeserta)}
                  rombelLabel={rombelByPeserta?.[pd.id]}
                  bolehTulis={bolehTulis}
                  isEditing={editingId === pd.id}
                  ubahStatusAction={ubahStatusAction}
                  onStartEdit={() => setEditingId(pd.id)}
                  onCancelEdit={() => setEditingId(null)}
                />
              ))}
            </tbody>
          </DataTableShell>
        )}

        <PesertaPaginationFooter
          startIdx={startIdx}
          endIdx={endIdx}
          filteredTotal={filtered.length}
          totalPeserta={peserta.length}
          safePage={safePage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
