import { STASIUN_BERANDA, type StasiunBeranda } from "@/components/beranda/stasiun-beranda";
import {
  LinePill,
  StationNode,
} from "@/components/ui/transit-line";
import {
  STASIUN_KODE,
  TRANSIT_LINES,
  TRANSIT_LINE_ORDER,
  type TransitLineId,
} from "@/components/ui/transit-line-meta";

type MapCoord = {
  readonly cx: number;
  readonly cy: number;
  readonly labelX: number;
  readonly labelY: number;
  readonly labelAnchor: "start" | "middle" | "end";
  readonly codeX: number;
  readonly codeY: number;
  readonly codeAnchor: "start" | "middle" | "end";
};

const MAP_COORDS: Record<string, MapCoord> = {
  [STASIUN_KODE.absensi]: {
    cx: 332,
    cy: 48,
    labelX: 332,
    labelY: 27,
    labelAnchor: "middle",
    codeX: 344,
    codeY: 71,
    codeAnchor: "start",
  },
  [STASIUN_KODE.pesertaDidik]: {
    cx: 264,
    cy: 116,
    labelX: 250,
    labelY: 95,
    labelAnchor: "end",
    codeX: 276,
    codeY: 139,
    codeAnchor: "start",
  },
  [STASIUN_KODE.penilaian]: {
    cx: 196,
    cy: 184,
    labelX: 184,
    labelY: 163,
    labelAnchor: "end",
    codeX: 184,
    codeY: 207,
    codeAnchor: "end",
  },
  [STASIUN_KODE.bankSoal]: {
    cx: 350,
    cy: 184,
    labelX: 350,
    labelY: 163,
    labelAnchor: "middle",
    codeX: 350,
    codeY: 207,
    codeAnchor: "middle",
  },
  [STASIUN_KODE.perangkatAjar]: {
    cx: 480,
    cy: 184,
    labelX: 480,
    labelY: 163,
    labelAnchor: "middle",
    codeX: 480,
    codeY: 207,
    codeAnchor: "middle",
  },
  [STASIUN_KODE.profilSekolah]: {
    cx: 124,
    cy: 252,
    labelX: 124,
    labelY: 231,
    labelAnchor: "middle",
    codeX: 124,
    codeY: 275,
    codeAnchor: "middle",
  },
  [STASIUN_KODE.pengaturanSekolah]: {
    cx: 264,
    cy: 252,
    labelX: 278,
    labelY: 231,
    labelAnchor: "start",
    codeX: 264,
    codeY: 275,
    codeAnchor: "middle",
  },
};

const LINE_RAIL_Y: Record<TransitLineId, number> = {
  ops: 48,
  academic: 116,
  docs: 184,
  gov: 252,
};

const LINE_END_X: Record<TransitLineId, number> = {
  ops: 332,
  academic: 264,
  docs: 480,
  gov: 264,
};

function groupStationsByLine(): readonly {
  id: TransitLineId;
  stations: readonly StasiunBeranda[];
}[] {
  return TRANSIT_LINE_ORDER.map((line) => ({
    id: line.id,
    stations: STASIUN_BERANDA.filter((s) => s.line === line.id),
  }));
}

/**
 * Schematic Transit Map of EduAdmin Pro's 7 active stations across 4 lines.
 * Desktop renders an orthogonal + 45-degree Vignelli SVG diagram with zero
 * <rect> elements; mobile renders a native readable 4-line route list.
 */
export function PetaJalurSvg() {
  const grouped = groupStationsByLine();

  return (
    <figure
      aria-label="Peta jaringan 4 jalur dan 7 stasiun modul EduAdmin Pro Premium"
      className="relative flex flex-col overflow-hidden rounded-[var(--radius-container)] border border-border bg-background/95 shadow-warm"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-card/85 px-4 py-2.5">
        <span className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Peta Jaringan · 4 Jalur
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-semibold text-line-ops-fg">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-line-ops"
          />
          TERHUBUNG
        </span>
      </div>

      {/* Screen-reader schematic summary */}
      <p className="sr-only">
        Peta jaringan menampilkan 4 jalur layanan dan 7 stasiun aktif: Jalur L1
        Operasional ({STASIUN_KODE.absensi} Absensi QR), Jalur L2 Akademik (
        {STASIUN_KODE.pesertaDidik} Peserta Didik), Jalur L3 Dokumen dan AI (
        {STASIUN_KODE.penilaian} Input Nilai dan E-Raport, {STASIUN_KODE.bankSoal}{" "}
        Bank Soal, {STASIUN_KODE.perangkatAjar} Perangkat Ajar), serta Jalur L4
        Tata Kelola ({STASIUN_KODE.profilSekolah} Profil Sekolah,{" "}
        {STASIUN_KODE.pengaturanSekolah} Pengaturan Sekolah). Koridor transit
        menghubungkan Absensi QR, Peserta Didik, Input Nilai dan E-Raport, dan
        Pengaturan Sekolah.
      </p>

      {/* Desktop / Tablet Schematic SVG (>= sm) */}
      <div className="hidden px-3 py-3 sm:block">
        <svg
          viewBox="0 0 540 296"
          className="h-auto w-full select-none"
          aria-hidden="true"
        >
          {/* Subtle coordinate grid */}
          <g stroke="var(--border)" strokeWidth="1" strokeDasharray="3 5">
            <line x1="124" y1="14" x2="124" y2="284" />
            <line x1="196" y1="14" x2="196" y2="284" />
            <line x1="264" y1="14" x2="264" y2="284" />
            <line x1="350" y1="14" x2="350" y2="284" />
            <line x1="480" y1="14" x2="480" y2="284" />
          </g>

          {/* 3 exact 45-degree transfer corridors (solid double-stroke connector) */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M 332 48 L 264 116 L 196 184 L 264 252"
              stroke="var(--transit-transfer-rail)"
              strokeWidth="8"
            />
            <path
              d="M 332 48 L 264 116 L 196 184 L 264 252"
              stroke="var(--background)"
              strokeWidth="3.2"
            />
          </g>

          {/* 4 aligned horizontal rails ending at each line's final station */}
          {TRANSIT_LINE_ORDER.map((line) => {
            const y = LINE_RAIL_Y[line.id];
            const endX = LINE_END_X[line.id];
            const colorVar = `var(--line-${line.id === "ops" ? "ops" : line.id === "academic" ? "academic" : line.id === "docs" ? "docs" : "gov"})`;
            return (
              <path
                key={line.id}
                d={`M 47 ${y} H ${endX}`}
                fill="none"
                stroke={colorVar}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            );
          })}

          {/* Left-aligned terminus line bullets */}
          <g className="font-mono text-[10.5px] font-bold" textAnchor="middle">
            {TRANSIT_LINE_ORDER.map((line) => {
              const y = LINE_RAIL_Y[line.id];
              const cssSlug =
                line.id === "ops"
                  ? "ops"
                  : line.id === "academic"
                    ? "academic"
                    : line.id === "docs"
                      ? "docs"
                      : "gov";
              return (
                <g key={line.id}>
                  <circle cx="34" cy={y} r="13" fill={`var(--line-${cssSlug})`} />
                  <text
                    x="34"
                    y={y + 3.5}
                    fill={`var(--line-${cssSlug}-on-solid)`}
                  >
                    {line.code}
                  </text>
                </g>
              );
            })}
          </g>

          {/* 7 Canonical Stations */}
          {STASIUN_BERANDA.map((stasiun) => {
            const coord = MAP_COORDS[stasiun.kode];
            const cssSlug =
              stasiun.line === "ops"
                ? "ops"
                : stasiun.line === "academic"
                  ? "academic"
                  : stasiun.line === "docs"
                    ? "docs"
                    : "gov";
            const lineVar = `var(--line-${cssSlug})`;

            return (
              <g key={stasiun.kode}>
                {stasiun.interchange ? (
                  <>
                    <circle
                      cx={coord.cx}
                      cy={coord.cy}
                      r="8.5"
                      fill="var(--card)"
                      stroke="var(--foreground)"
                      strokeWidth="2.5"
                    />
                    <circle cx={coord.cx} cy={coord.cy} r="3.6" fill={lineVar} />
                  </>
                ) : (
                  <circle
                    cx={coord.cx}
                    cy={coord.cy}
                    r={stasiun.kode === STASIUN_KODE.perangkatAjar ? 6.5 : 5.5}
                    fill="var(--card)"
                    stroke={lineVar}
                    strokeWidth="3"
                  />
                )}

                <text
                  x={coord.labelX}
                  y={coord.labelY}
                  textAnchor={coord.labelAnchor}
                  fontFamily="var(--font-sans)"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--foreground)"
                >
                  {stasiun.mapNama}
                </text>

                <text
                  x={coord.codeX}
                  y={coord.codeY}
                  textAnchor={coord.codeAnchor}
                  fontFamily="var(--font-mono)"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--svg-code-fg)"
                >
                  {stasiun.kode}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Native 4-Line Schematic List (< sm) — full 13px/11px legibility */}
      <div aria-hidden="true" className="flex flex-col gap-3 p-4 sm:hidden">
        {grouped.map((group) => {
          const meta = TRANSIT_LINES[group.id];
          return (
            <div
              key={group.id}
              className="rounded-[var(--radius-element)] border border-border bg-card p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <LinePill line={group.id} showLabel />
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  {group.stations.length} stasiun
                </span>
              </div>
              <div className="relative mt-2.5 flex flex-col gap-2 pl-1">
                {group.stations.length > 1 ? (
                  <span
                    className={`absolute bottom-2.5 left-[0.58rem] top-2.5 w-[2px] rounded-full ${meta.railClass}`}
                  />
                ) : null}
                {group.stations.map((s) => (
                  <div
                    key={s.kode}
                    className="relative flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <StationNode
                        line={s.line}
                        interchange={s.interchange}
                        size="sm"
                      />
                      <span className="text-sm font-semibold text-foreground">
                        {s.nama}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {s.kode}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Single-row Desktop Legend + Hub Key */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card/85 px-4 py-2.5 text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {TRANSIT_LINE_ORDER.map((line) => (
            <span
              key={line.id}
              className="inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${line.dotClass}`}
              />
              <span className="font-mono font-semibold text-foreground">
                {line.code}
              </span>
              <span className="hidden sm:inline">{line.label}</span>
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-sans font-medium text-foreground/80">
          <span
            aria-hidden="true"
            className="inline-flex h-3 w-3 items-center justify-center rounded-full border-2 border-foreground bg-card"
          >
            <span className="h-1 w-1 rounded-full bg-foreground" />
          </span>
          Transit Hub
        </span>
      </figcaption>
    </figure>
  );
}
