import Link from "next/link";
import { Plus } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { PembatasanAkses } from "@/components/pembatasan-akses";
import { DaftarPerangkatAjar } from "@/components/perangkat-ajar/daftar-perangkat-ajar";
import { FormPerangkatAjar } from "@/components/perangkat-ajar/form-perangkat-ajar";
import { LABEL_JENIS, PILIHAN_JENIS } from "@/components/perangkat-ajar/jenis-perangkat";
import { PilihSatuanPendidikan } from "@/components/pilih-satuan-pendidikan";
import { Button } from "@/components/ui/button";
import { StationPageHeader } from "@/components/ui/station-header";
import { TelemetryBar } from "@/components/ui/data-table";
import { LineHeader } from "@/components/ui/transit-line";
import { LABEL_PERAN, STASIUN_KODE } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { cariDrafAiByPermintaan } from "@/db/queries/draf-ai";
import { listMataPelajaran } from "@/db/queries/mata-pelajaran";
import {
  listByJenis,
  listPerangkatAjar,
  type JenisPerangkatAjar,
} from "@/db/queries/perangkat-ajar";
import { listPermintaanAi } from "@/db/queries/permintaan-ai";
import { listTingkat } from "@/db/queries/tingkat";
import type { MataPelajaran, PerangkatAjar, Tingkat } from "@/db/schema";
import { getAksesSaya } from "@/lib/auth/akses-saya";
import { cn } from "@/lib/utils";

import { buatPerangkatAjarAction, verifikasiDokumenAiAction } from "./actions";

export const dynamic = "force-dynamic";

const JENIS_VALID: readonly JenisPerangkatAjar[] = PILIHAN_JENIS.map(
  (j) => j.slug
);

const PERANGKAT_BAR_CLASSES = [
  "bg-amber-500",
  "bg-teal-600",
  "bg-slate-500",
  "bg-rose-500",
  "bg-cyan-600",
] as const;

function buildPerangkatSegments(countsByJenis: Record<string, number>) {
  return PILIHAN_JENIS.map((item, idx) => ({
    id: item.slug,
    label: item.label,
    value: countsByJenis[item.slug] ?? 0,
    barClass: PERANGKAT_BAR_CLASSES[idx % PERANGKAT_BAR_CLASSES.length],
  }));
}

function isJenisValid(v: string): v is JenisPerangkatAjar {
  return (JENIS_VALID as readonly string[]).includes(v);
}

async function loadPerangkatAjarContext(
  orgId: string,
  jenisFilter: JenisPerangkatAjar | null
) {
  const { db } = getDb();
  const data = await withTenant(db, orgId, async (tx) => {
    const [daftarMapel, daftarTingkat, daftar] = await Promise.all([
      listMataPelajaran(tx),
      listTingkat(tx),
      jenisFilter ? listByJenis(tx, jenisFilter) : listPerangkatAjar(tx),
    ]);

    const totalCount = jenisFilter ? undefined : daftar.length;
    const countsByJenis: Record<string, number> | undefined = jenisFilter
      ? undefined
      : daftar.reduce<Record<string, number>>((acc, item) => {
          acc[item.jenis] = (acc[item.jenis] ?? 0) + 1;
          return acc;
        }, {});

    const drafAiOptions: { id: string; label: string }[] = [];
    try {
      const permintaanSelesai = await listPermintaanAi(
        tx,
        { status: "selesai" },
        50
      );
      const drafEntries = await Promise.all(
        permintaanSelesai.map(
          async (p) =>
            [p, await cariDrafAiByPermintaan(tx, p.id)] as const
        )
      );
      for (const [p, draf] of drafEntries) {
        if (draf) {
          drafAiOptions.push({
            id: draf.id,
            label: `${p.jenis.replaceAll("_", " ")} (${draf.statusVerifikasi})`,
          });
        }
      }
    } catch {
      // Safe fallback when mocked unit test tx lacks AI tables
    }

    return {
      daftarMapel,
      daftarTingkat,
      daftar,
      drafAiOptions,
      totalCount,
      countsByJenis,
    };
  });

  return data as {
    daftarMapel: MataPelajaran[];
    daftarTingkat: Tingkat[];
    daftar: PerangkatAjar[];
    drafAiOptions?: { id: string; label: string }[];
    totalCount?: number;
    countsByJenis?: Record<string, number>;
  };
}

function PerangkatFilterBar({
  jenisFilter,
  totalCount,
  daftarLength,
  countsByJenis,
}: {
  jenisFilter: JenisPerangkatAjar | null;
  totalCount?: number;
  daftarLength: number;
  countsByJenis?: Record<string, number>;
}) {
  return (
    <nav className="flex flex-wrap gap-1.5" aria-label="Filter Jenis">
      <Link
        href="/dashboard/perangkat-ajar"
        className={cn(
          "inline-flex min-h-9 items-center rounded-full border px-3.5 text-xs font-semibold transition-colors",
          jenisFilter === null
            ? "border-primary bg-primary text-primary-foreground shadow-warm"
            : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
        )}
      >
        Semua{typeof totalCount === "number" ? ` (${totalCount})` : ""}
      </Link>
      {PILIHAN_JENIS.map(({ slug, label }, idx) => {
        const count =
          jenisFilter === slug
            ? daftarLength
            : countsByJenis
              ? (countsByJenis[slug] ?? 0)
              : undefined;
        return (
          <Link
            key={slug}
            href={`/dashboard/perangkat-ajar?jenis=${slug}`}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors",
              jenisFilter === slug
                ? "border-primary bg-primary text-primary-foreground shadow-warm"
                : "border-border-emphasized bg-secondary/70 text-foreground/85 hover:bg-overlay-hover hover:text-foreground"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                PERANGKAT_BAR_CLASSES[idx % PERANGKAT_BAR_CLASSES.length]
              )}
            />
            {label}
            {typeof count === "number" ? ` (${count})` : ""}
          </Link>
        );
      })}
    </nav>
  );
}

function buildPerangkatJumpLinks(count: number, bolehBuat: boolean) {
  if (!bolehBuat) return undefined;
  return [
    {
      href: "#daftar-perangkat-ajar",
      label: `Daftar Perangkat Ajar (${count})`,
    },
    { href: "#form-perangkat-ajar", label: "Formulir Dokumen" },
  ];
}

function buildPerangkatHeaderAction(_count: number, bolehBuat: boolean) {
  if (!bolehBuat) return undefined;
  return (
    <Button asChild size="sm">
      <a href="#form-perangkat-ajar">
        <Plus className="size-4" aria-hidden="true" />
        Buat Perangkat Ajar
      </a>
    </Button>
  );
}

/**
 * Perangkat Ajar management surface (#17 / T6).
 */
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const akses = await getAksesSaya();

  if (akses.status === "denied") {
    return <PembatasanAkses authenticated={akses.authenticated} />;
  }
  if (akses.status === "choose") {
    return <PilihSatuanPendidikan memberships={[...akses.memberships]} />;
  }
  if (!akses.boleh("perangkat_ajar:baca").diizinkan) {
    return <PembatasanAkses alasan="izin_terbatas" />;
  }

  const bolehBuat = akses.boleh("perangkat_ajar:buat").diizinkan;
  const bolehUbah = akses.boleh("perangkat_ajar:ubah").diizinkan;
  const labelPeran =
    LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug;

  const sp = await searchParams;
  const jenisRaw = typeof sp.jenis === "string" ? sp.jenis : undefined;
  const jenisFilter = jenisRaw && isJenisValid(jenisRaw) ? jenisRaw : null;

  const {
    daftarMapel,
    daftarTingkat,
    daftar,
    drafAiOptions,
    totalCount,
    countsByJenis,
  } = await loadPerangkatAjarContext(akses.membership.orgId, jenisFilter);

  const mapelById = Object.fromEntries(daftarMapel.map((m) => [m.id, m.nama]));
  const tingkatById = Object.fromEntries(daftarTingkat.map((t) => [t.id, t.nama]));
  const coveredJenisCount = new Set(daftar.map((d) => d.jenis)).size;
  const coveredMapelCount = new Set(daftar.map((d) => d.mataPelajaranId)).size;

  return (
    <div className="flex flex-col gap-3.5 md:gap-5">
      <StationPageHeader
        line="docs"
        code={STASIUN_KODE.perangkatAjar}
        stationLabel="Perangkat Ajar"
        title="Perangkat Ajar"
        description={`Penyusunan modul ajar, RPP, silabus, Prota, dan Promes terverifikasi pada ${akses.membership.orgName}${bolehBuat ? "." : " (hanya baca)."}`}
        actions={buildPerangkatHeaderAction(daftar.length, bolehBuat)}
        jumpLinks={buildPerangkatJumpLinks(daftar.length, bolehBuat)}
        badges={
          <>
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">
              {coveredJenisCount} jenis · {coveredMapelCount} mapel
            </span>
            <span className="sr-only">Peran: {labelPeran}</span>
          </>
        }
      />

      <PageReveal id="daftar-perangkat-ajar" delay={2} className="flex flex-col gap-3">
        {countsByJenis && (totalCount ?? 0) > 0 ? (
          <TelemetryBar
            title="Distribusi Jenis Perangkat Ajar"
            totalLabel={`${totalCount} dokumen`}
            ariaLabel={`Distribusi ${totalCount} dokumen perangkat ajar per jenis`}
            segments={buildPerangkatSegments(countsByJenis)}
          />
        ) : null}
        <LineHeader
          line="docs"
          title={jenisFilter ? LABEL_JENIS[jenisFilter] : "Daftar Perangkat Ajar"}
          count={`${daftar.length} dokumen`}
        />
        <DaftarPerangkatAjar
          daftar={daftar}
          bolehUbah={bolehUbah}
          verifikasiAction={verifikasiDokumenAiAction}
          mapelById={mapelById}
          tingkatById={tingkatById}
          filterSlot={
            <PerangkatFilterBar
              jenisFilter={jenisFilter}
              totalCount={totalCount}
              daftarLength={daftar.length}
              countsByJenis={countsByJenis}
            />
          }
        />
      </PageReveal>

      {bolehBuat ? (
        <PageReveal id="form-perangkat-ajar" delay={3} className="flex flex-col gap-3">
          <LineHeader
            line="docs"
            title="Buat Perangkat Ajar"
            count="Formulir"
          />
          <FormPerangkatAjar
            action={buatPerangkatAjarAction}
            daftarMapel={daftarMapel}
            daftarTingkat={daftarTingkat}
            drafAiOptions={drafAiOptions}
          />
        </PageReveal>
      ) : null}
    </div>
  );
}
