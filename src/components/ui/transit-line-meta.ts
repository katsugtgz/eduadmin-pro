export type TransitLineId = "ops" | "academic" | "docs" | "gov";

export type TransitLineMeta = {
  readonly id: TransitLineId;
  readonly code: string;
  readonly shortCode: string;
  readonly label: string;
  readonly dotClass: string;
  readonly ringClass: string;
  readonly railClass: string;
  readonly pillClass: string;
  readonly iconWellClass: string;
  readonly barClass: string;
};

export const TRANSIT_LINES: Record<TransitLineId, TransitLineMeta> = {
  ops: {
    id: "ops",
    code: "L1",
    shortCode: "OP",
    label: "Operasional",
    dotClass: "bg-line-ops",
    ringClass: "border-line-ops",
    railClass: "bg-line-ops/35",
    pillClass: "border-line-ops-border bg-line-ops-muted text-line-ops-fg",
    iconWellClass:
      "bg-line-ops-muted text-line-ops-fg border border-line-ops-border/70",
    barClass: "bg-line-ops",
  },
  academic: {
    id: "academic",
    code: "L2",
    shortCode: "AK",
    label: "Akademik",
    dotClass: "bg-line-academic",
    ringClass: "border-line-academic",
    railClass: "bg-line-academic/35",
    pillClass:
      "border-line-academic-border bg-line-academic-muted text-line-academic-fg",
    iconWellClass:
      "bg-line-academic-muted text-line-academic-fg border border-line-academic-border/70",
    barClass: "bg-line-academic",
  },
  docs: {
    id: "docs",
    code: "L3",
    shortCode: "DK",
    label: "Dokumen & AI",
    dotClass: "bg-line-docs",
    ringClass: "border-line-docs",
    railClass: "bg-line-docs/35",
    pillClass: "border-line-docs-border bg-line-docs-muted text-line-docs-fg",
    iconWellClass:
      "bg-line-docs-muted text-line-docs-fg border border-line-docs-border/70",
    barClass: "bg-line-docs",
  },
  gov: {
    id: "gov",
    code: "L4",
    shortCode: "TK",
    label: "Tata Kelola",
    dotClass: "bg-line-gov",
    ringClass: "border-line-gov",
    railClass: "bg-line-gov/35",
    pillClass: "border-line-gov-border bg-line-gov-muted text-line-gov-fg",
    iconWellClass:
      "bg-line-gov-muted text-line-gov-fg border border-line-gov-border/70",
    barClass: "bg-line-gov",
  },
};

export const TRANSIT_LINE_ORDER: readonly TransitLineMeta[] = [
  TRANSIT_LINES.ops,
  TRANSIT_LINES.academic,
  TRANSIT_LINES.docs,
  TRANSIT_LINES.gov,
];

/**
 * Canonical station codes shared across landing and dashboard registries so
 * module identifiers stay unique across all 4 transit lines.
 */
export const STASIUN_KODE = {
  // L1 Operasional
  sinkronisasi: "OP-01",
  absensi: "OP-02",
  notifikasi: "OP-03",
  // L2 Akademik
  pesertaDidik: "AK-01",
  rombonganBelajar: "AK-02",
  tahunAjaran: "AK-03",
  bebanMengajar: "AK-04",
  kurikulum: "AK-05",
  // L3 Dokumen & AI
  penilaian: "DK-01",
  eraport: "DK-02",
  cetak: "DK-03",
  bankSoal: "DK-04",
  perangkatAjar: "DK-05",
  permintaanAi: "DK-06",
  // L4 Tata Kelola
  akses: "TK-01",
  imporPesertaDidik: "TK-02",
  arsip: "TK-03",
  profilSekolah: "TK-04",
  pengaturanSekolah: "TK-05",
} as const;

/** Human-readable Bahasa Indonesia labels for WorkOS role slugs. */
export const LABEL_PERAN: Record<string, string> = {
  admin_satuan_pendidikan: "Admin Satuan Pendidikan",
  wali_kelas: "Wali Kelas",
  kepala_sekolah: "Kepala Sekolah",
  guru: "Guru",
  dev: "Pengembang",
};
