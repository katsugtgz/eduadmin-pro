"use client";

import { Archive, Link2, Search, User, UserCheck } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DataTableShell,
  StationEmptyState,
  TableColumns,
  type TableColumn,
} from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { StationNode } from "@/components/ui/transit-line";
import type { Ptk } from "@/db/schema";
import { cn } from "@/lib/utils";

import type { ServerAksi } from "./form-ptk-baru";

type PtkSortKey = "nama" | "nip" | "jenis" | "status";
type PtkSortState = { key: PtkSortKey; dir: "asc" | "desc" } | null;

function labelJenis(jenis: string): string {
  return jenis === "pendidik" ? "Pendidik" : "Tenaga Kependidikan";
}

function formatNip(nip: string): string {
  const digits = nip.replace(/\s+/g, "");
  const m = digits.match(/^(\d{8})(\d{6})(\d)(\d{3})$/);
  return m ? `${m[1]} ${m[2]} ${m[3]} ${m[4]}` : nip;
}

function sortPtkRows(
  rows: readonly Ptk[],
  sortState: PtkSortState,
  linkedPtkIds?: ReadonlySet<string>
): Ptk[] {
  if (!sortState) return [...rows];
  const factor = sortState.dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    if (sortState.key === "status") {
      const aVal = Number(Boolean(linkedPtkIds?.has(a.id)));
      const bVal = Number(Boolean(linkedPtkIds?.has(b.id)));
      return (aVal - bVal) * factor;
    }
    if (sortState.key === "nip") {
      return (a.nip ?? "").localeCompare(b.nip ?? "", "id") * factor;
    }
    if (sortState.key === "jenis") {
      return labelJenis(a.jenis).localeCompare(labelJenis(b.jenis), "id") * factor;
    }
    return a.nama.localeCompare(b.nama, "id") * factor;
  });
}

function PtkToolbar({
  query,
  onQueryChange,
  linkFilter,
  onFilterChange,
  totalCount,
  tertautCount,
  belumCount,
}: {
  query: string;
  onQueryChange: (val: string) => void;
  linkFilter: "semua" | "tertaut" | "belum";
  onFilterChange: (val: "semua" | "tertaut" | "belum") => void;
  totalCount: number;
  tertautCount: number;
  belumCount: number;
}) {
  return (
    <div className="flex flex-col gap-2.5 border-b border-border bg-background/40 p-2.5 sm:flex-row sm:items-center sm:justify-between sm:p-3">
      <div className="relative min-w-0 flex-1 sm:max-w-xs">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Cari nama PTK atau NIP..."
          aria-label="Cari PTK"
          className="h-10 min-h-10 pl-9 text-sm"
        />
      </div>
      <div
        role="group"
        aria-label="Filter status tautan PTK"
        className="flex flex-wrap items-center gap-1.5"
      >
        {(
          [
            { value: "semua", label: "Semua", count: totalCount },
            { value: "tertaut", label: "Akun Tertaut", count: tertautCount },
            { value: "belum", label: "Belum Tertaut", count: belumCount },
          ] as const
        ).map((opt) => {
          const active = linkFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onFilterChange(opt.value)}
              className={cn(
                "inline-flex min-h-9 items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
              )}
            >
              {opt.label} ({opt.count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PtkRow({
  ptk,
  isLinked,
  linkedName,
  showLinkButton,
  bolehKelola,
  hapusAction,
}: {
  ptk: Ptk;
  isLinked: boolean;
  linkedName?: string;
  showLinkButton: boolean;
  bolehKelola: boolean;
  hapusAction: ServerAksi;
}) {
  return (
    <tr className="grid grid-cols-1 gap-2 px-3.5 py-3 align-middle transition-colors hover:bg-overlay-hover md:table-row md:p-0">
      <td className="block p-0 font-semibold text-foreground md:table-cell md:px-4 md:py-2">
        <span className="inline-flex items-center gap-2.5">
          <StationNode line="gov" size="sm" interchange={isLinked} />
          <span>{ptk.nama}</span>
        </span>
      </td>
      <td className="block p-0 font-mono text-xs text-foreground/85 tabular-nums before:mr-1.5 before:font-sans before:text-muted-foreground before:content-['NIP:'] md:table-cell md:px-4 md:py-2 md:before:content-none">
        {ptk.nip ? formatNip(ptk.nip) : "—"}
      </td>
      <td className="block p-0 md:table-cell md:px-4 md:py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={ptk.jenis === "pendidik" ? "info-muted" : "outline"}>
            {labelJenis(ptk.jenis)}
          </Badge>
          <span className="md:hidden">
            <Badge variant={isLinked ? "success-muted" : "secondary"}>
              {isLinked ? "Akun Tertaut" : "Belum Tertaut"}
            </Badge>
          </span>
        </div>
      </td>
      <td className="hidden p-0 md:table-cell md:px-4 md:py-2">
        <div className="flex flex-col items-start gap-1">
          <Badge variant={isLinked ? "success-muted" : "secondary"}>
            {isLinked ? "Akun Tertaut" : "Belum Tertaut"}
          </Badge>
          {isLinked && linkedName ? (
            <span className="inline-flex max-w-[11rem] items-center gap-1 text-xs font-medium text-foreground/80">
              <User className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {linkedName.replace(/\s*\(Dev\)\s*$/i, "")}
              </span>
            </span>
          ) : null}
        </div>
      </td>
      {bolehKelola ? (
        <td className="block pt-1 text-right md:table-cell md:px-4 md:py-2 md:text-left">
          <div className="inline-flex flex-wrap items-center justify-end gap-1.5 md:flex-nowrap md:justify-start">
            {isLinked ? (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="justify-center text-xs md:h-8 md:min-h-8 md:min-w-[8.25rem]"
              >
                <a href="#daftar-pengguna">
                  <UserCheck className="size-3.5" aria-hidden="true" />
                  Kelola Akun
                </a>
              </Button>
            ) : showLinkButton ? (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="justify-center text-xs font-medium hover:border-line-gov-border hover:bg-line-gov-muted/65 hover:text-line-gov-fg focus-visible:border-line-gov-border focus-visible:bg-line-gov-muted/65 focus-visible:text-line-gov-fg md:h-8 md:min-h-8 md:min-w-[8.25rem]"
              >
                <a href="#daftar-pengguna">
                  <Link2 className="size-3.5" aria-hidden="true" />
                  Tautkan Akun
                </a>
              </Button>
            ) : null}
            <span
              aria-hidden="true"
              className="mx-0.5 hidden h-5 w-px bg-foreground/20 dark:bg-white/25 sm:inline-block"
            />
            <form action={hapusAction} className="inline-block">
              <input type="hidden" name="ptkId" value={ptk.id} />
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                className="border border-transparent px-2 text-xs text-muted-foreground hover:border-warning/45 hover:bg-warning-muted hover:text-on-warning-muted md:-mr-1.5 md:h-8 md:min-h-8"
                aria-label={`Arsipkan (Hapus ${ptk.nama} dari daftar aktif)`}
              >
                <Archive className="size-3.5" aria-hidden="true" />
                Arsipkan
              </Button>
            </form>
          </div>
        </td>
      ) : null}
    </tr>
  );
}

function PtkPaginationFooter({
  pageStart,
  rowCount,
  totalCount,
  pageSize,
  safePage,
  totalPages,
  onPrev,
  onNext,
}: {
  pageStart: number;
  rowCount: number;
  totalCount: number;
  pageSize: number;
  safePage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/25 px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
      <span className="font-mono tabular-nums">
        {`Menampilkan ${pageStart + 1}–${Math.min(totalCount, pageStart + rowCount)} dari ${totalCount} personel PTK`}
      </span>
      {totalCount > pageSize ? (
        <div className="inline-flex items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={safePage <= 1}
            onClick={onPrev}
            className="h-8 min-h-8 px-2.5 text-xs"
          >
            Sebelumnya
          </Button>
          <span className="px-1 font-mono text-xs font-medium text-foreground tabular-nums">
            {safePage} / {totalPages}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={safePage >= totalPages}
            onClick={onNext}
            className="h-8 min-h-8 px-2.5 text-xs"
          >
            Berikutnya
          </Button>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Read-only or manageable table of PTK in the active Satuan Pendidikan.
 */
export function DaftarPtk({
  ptks,
  bolehKelola,
  hapusAction,
  linkedPtkIds,
  linkedAccountByPtkId,
}: {
  ptks: readonly Ptk[];
  bolehKelola: boolean;
  hapusAction: ServerAksi;
  linkedPtkIds?: ReadonlySet<string>;
  linkedAccountByPtkId?: Readonly<Record<string, string>>;
}) {
  const [query, setQuery] = useState("");
  const [linkFilter, setLinkFilter] = useState<"semua" | "tertaut" | "belum">("semua");
  const [sortState, setSortState] = useState<PtkSortState>({
    key: "nama",
    dir: "asc",
  });
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { tertautCount, belumCount, filtered } = useMemo(() => {
    let linked = 0;
    for (const p of ptks) {
      if (linkedPtkIds?.has(p.id)) linked += 1;
    }
    const q = query.trim().toLowerCase();
    const rows = ptks.filter((ptk) => {
      const isLinked = Boolean(linkedPtkIds?.has(ptk.id));
      if (linkFilter === "tertaut" && !isLinked) return false;
      if (linkFilter === "belum" && isLinked) return false;
      if (!q) return true;
      return (
        ptk.nama.toLowerCase().includes(q) ||
        (ptk.nip ?? "").replace(/\s+/g, "").includes(q.replace(/\s+/g, ""))
      );
    });
    return {
      tertautCount: linked,
      belumCount: ptks.length - linked,
      filtered: sortPtkRows(rows, sortState, linkedPtkIds),
    };
  }, [ptks, linkedPtkIds, query, linkFilter, sortState]);

  if (ptks.length === 0) {
    return (
      <StationEmptyState
        icon={<User className="size-5" />}
        title="Belum ada PTK."
        description="Tambahkan pendidik atau tenaga kependidikan melalui formulir di atas."
      />
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * pageSize;
  const pageRows = filtered.slice(pageStart, pageStart + pageSize);

  const toggleSort = (key: PtkSortKey) => {
    setSortState((prev) =>
      prev && prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
    setPage(1);
  };
  const dirFor = (key: PtkSortKey) =>
    sortState && sortState.key === key ? sortState.dir : "none";

  const columns: TableColumn[] = [
    { label: "Nama", className: "md:w-[26%]", sortDirection: dirFor("nama"), onSort: () => toggleSort("nama") },
    { label: "NIP", className: "md:w-[20%] md:whitespace-nowrap", sortDirection: dirFor("nip"), onSort: () => toggleSort("nip") },
    { label: "Jenis", className: "md:w-[17%] md:whitespace-nowrap", sortDirection: dirFor("jenis"), onSort: () => toggleSort("jenis") },
    { label: "Status Akun", className: "md:w-[14%] md:whitespace-nowrap", sortDirection: dirFor("status"), onSort: () => toggleSort("status") },
    ...(bolehKelola ? [{ label: "Aksi", className: "md:w-[23%] text-left md:whitespace-nowrap" }] : []),
  ];

  return (
    <div className="overflow-hidden rounded-[var(--radius-container)] border border-border bg-card shadow-warm">
      {ptks.length > 3 ? (
        <PtkToolbar
          query={query}
          onQueryChange={(val) => {
            setQuery(val);
            setPage(1);
          }}
          linkFilter={linkFilter}
          onFilterChange={(val) => {
            setLinkFilter(val);
            setPage(1);
          }}
          totalCount={ptks.length}
          tertautCount={tertautCount}
          belumCount={belumCount}
        />
      ) : null}

      {filtered.length === 0 ? (
        <div className="p-4">
          <StationEmptyState
            icon={<Search className="size-5" />}
            title="Tidak ada PTK yang cocok."
            description="Ubah kata kunci pencarian atau pilih filter status lain."
          />
        </div>
      ) : (
        <>
          <DataTableShell label="Daftar PTK" className="rounded-none border-0 shadow-none">
            <TableColumns columns={columns} className="hidden md:table-header-group" />
            <tbody className="block divide-y divide-border md:table-row-group">
              {pageRows.map((ptk) => (
                <PtkRow
                  key={ptk.id}
                  ptk={ptk}
                  isLinked={Boolean(linkedPtkIds?.has(ptk.id))}
                  linkedName={linkedAccountByPtkId?.[ptk.id]}
                  showLinkButton={Boolean(linkedPtkIds)}
                  bolehKelola={bolehKelola}
                  hapusAction={hapusAction}
                />
              ))}
            </tbody>
          </DataTableShell>
          <PtkPaginationFooter
            pageStart={pageStart}
            rowCount={pageRows.length}
            totalCount={filtered.length}
            pageSize={pageSize}
            safePage={safePage}
            totalPages={totalPages}
            onPrev={() => setPage((p) => Math.max(1, p - 1))}
            onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
          />
        </>
      )}
    </div>
  );
}
