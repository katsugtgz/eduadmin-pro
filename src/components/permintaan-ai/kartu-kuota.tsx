import { NEUTRAL_TELEMETRY_DOT_CLASS, StationPanel } from "@/components/ui/data-table";
import type { InfoKuotaAi } from "@/db/queries/kuota-ai";

/**
 * AC#5 kuota telemetry meter — aligned visually with TelemetryBar while
 * preserving native `<progress>` semantics.
 */
export function KartuKuota({ kuota }: { kuota: InfoKuotaAi }) {
  const persen =
    kuota.batas <= 0
      ? 0
      : Math.min(100, Math.round((kuota.terpakai / kuota.batas) * 100));
  const fillColor =
    persen >= 85
      ? "var(--destructive)"
      : persen >= 65
        ? "var(--warning)"
        : "var(--line-docs)";

  return (
    <StationPanel
      as="section"
      className="flex flex-col gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-foreground">Kuota AI</h2>
        <p className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
          {kuota.terpakai} dari {kuota.batas} (tersisa {kuota.tersisa})
        </p>
      </div>

      <progress
        value={persen}
        max={100}
        aria-label={`Kuota AI: ${kuota.terpakai} dari ${kuota.batas}`}
        className="sr-only"
      />
      <div
        aria-hidden="true"
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/80 dark:bg-white/[0.13] dark:ring-white/24"
      >
        {persen > 0 ? (
          <span
            style={{ width: `${persen}%`, backgroundColor: fillColor }}
            className="h-full min-w-1.5 transition-[width] duration-300"
          />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <li className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: fillColor }}
            />
            <span>Terpakai:</span>
            <span className="font-mono font-semibold text-foreground tabular-nums">
              {kuota.terpakai}
            </span>
            <span className="font-mono tabular-nums">({persen}%)</span>
          </li>
          <li className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`size-2.5 shrink-0 rounded-full ${NEUTRAL_TELEMETRY_DOT_CLASS}`}
            />
            <span>Tersisa:</span>
            <span className="font-mono font-semibold text-foreground tabular-nums">
              {kuota.tersisa}
            </span>
            <span className="font-mono tabular-nums">
              ({kuota.batas > 0 ? Math.max(0, 100 - persen) : 0}%)
            </span>
          </li>
        </ul>
        <span className="font-mono tabular-nums">
          Dihitung saat permintaan selesai diproses
        </span>
      </div>
    </StationPanel>
  );
}
