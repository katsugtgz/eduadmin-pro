/**
 * Pure parser and formatting helpers for E-Raport `konten` jsonb payloads.
 */

export interface PesertaDidikEraport {
  readonly nama: string | null;
  readonly nisn: string | null;
  readonly kelas: string | null;
}

export interface MataPelajaranEraport {
  readonly nama: string | null;
  readonly nilai: number | null;
  readonly predikat: string | null;
  readonly catatan: string | null;
}

export interface KehadiranEraport {
  readonly sakit: number | null;
  readonly izin: number | null;
  readonly alpa: number | null;
}

export interface BadanEraportData {
  readonly pesertaDidik: PesertaDidikEraport;
  readonly mataPelajaran: readonly MataPelajaranEraport[];
  readonly ekstrakurikuler: string | null;
  readonly kehadiran: KehadiranEraport;
  readonly catatanWaliKelas: string | null;
  /** True when no recognised E-Raport field is present (unknown shape). */
  readonly tidakDikenali: boolean;
}

function sebagaiObjek(v: unknown): Record<string, unknown> | null {
  return typeof v === "object" && v !== null && !Array.isArray(v)
    ? (v as Record<string, unknown>)
    : null;
}

function sebagaiArray(v: unknown): readonly unknown[] {
  return Array.isArray(v) ? v : [];
}

function sebagaiString(v: unknown): string | null {
  if (typeof v === "string") return v;
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  return null;
}

function sebagaiAngka(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function parsePesertaDidik(v: unknown): PesertaDidikEraport {
  const o = sebagaiObjek(v);
  if (o === null) {
    return { nama: null, nisn: null, kelas: null };
  }
  return {
    nama: sebagaiString(o.nama),
    nisn: sebagaiString(o.nisn),
    kelas: sebagaiString(o.kelas),
  };
}

function parseMataPelajaran(v: unknown): readonly MataPelajaranEraport[] {
  return sebagaiArray(v)
    .map((item) => {
      const o = sebagaiObjek(item);
      if (o === null) return null;
      const mp: MataPelajaranEraport = {
        nama: sebagaiString(o.nama),
        nilai: sebagaiAngka(o.nilai),
        predikat: sebagaiString(o.predikat),
        catatan: sebagaiString(o.catatan),
      };
      if (
        mp.nama === null &&
        mp.nilai === null &&
        mp.predikat === null &&
        mp.catatan === null
      ) {
        return null;
      }
      return mp;
    })
    .filter((m): m is MataPelajaranEraport => m !== null);
}

function parseKehadiran(v: unknown): KehadiranEraport {
  const o = sebagaiObjek(v);
  if (o === null) {
    return { sakit: null, izin: null, alpa: null };
  }
  return {
    sakit: sebagaiAngka(o.sakit),
    izin: sebagaiAngka(o.izin),
    alpa: sebagaiAngka(o.alpa),
  };
}

/**
 * Parse an E-Raport `konten` jsonb payload into a typed, render-ready shape.
 * Accepts `unknown` so callers do not need to cast Drizzle/jsonb values.
 * Never throws — malformed input degrades to a `tidakDikenali` body.
 */
export function parseBadanEraport(konten: unknown): BadanEraportData {
  const o = sebagaiObjek(konten);
  if (o === null) {
    return {
      pesertaDidik: parsePesertaDidik(null),
      mataPelajaran: [],
      ekstrakurikuler: null,
      kehadiran: parseKehadiran(null),
      catatanWaliKelas: null,
      tidakDikenali: true,
    };
  }

  const pesertaDidik = parsePesertaDidik(o.peserta_didik);
  const mataPelajaran = parseMataPelajaran(o.mata_pelajaran);
  const ekstrakurikuler = sebagaiString(o.ekstrakurikuler);
  const kehadiran = parseKehadiran(o.kehadiran);
  const catatanWaliKelas = sebagaiString(o.catatan_wali_kelas);

  const adaPeserta = pesertaDidik.nama ?? pesertaDidik.nisn ?? pesertaDidik.kelas;
  const adaKehadiran =
    kehadiran.sakit ?? kehadiran.izin ?? kehadiran.alpa;
  const tidakDikenali =
    adaPeserta === null &&
    mataPelajaran.length === 0 &&
    ekstrakurikuler === null &&
    adaKehadiran === null &&
    catatanWaliKelas === null;

  return {
    pesertaDidik,
    mataPelajaran,
    ekstrakurikuler,
    kehadiran,
    catatanWaliKelas,
    tidakDikenali,
  };
}

/**
 * Format a nilai for display using plain `.` decimal separator.
 */
export function formatNilaiEraport(n: number): string {
  return String(n);
}
