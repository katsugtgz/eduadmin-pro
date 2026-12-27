import { ArrowUp, Repeat } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { PesertaDidik } from "@/db/schema";

import type { ServerAksi } from "./form-tingkat-baru";

function FormProgresi({
  legend,
  submitLabel,
  action,
  peserta,
  icon = "up",
}: {
  legend: string;
  submitLabel: string;
  action: ServerAksi;
  peserta: readonly PesertaDidik[];
  icon?: "up" | "repeat";
}) {
  const Icon = icon === "repeat" ? Repeat : ArrowUp;

  return (
    <StationPanel className="flex-1">
      <form action={action} className="flex flex-col gap-4">
        <div className="flex items-center gap-3 border-b border-border pb-3">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-[var(--radius-element)] border border-line-academic-border/70 bg-line-academic-muted text-line-academic-fg"
          >
            <Icon className="size-4" />
          </span>
          <h3 className="font-display text-lg tracking-tight text-foreground sm:text-xl">
            {legend}
          </h3>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`progresi-peserta-${submitLabel}`}
            className="text-sm font-medium text-foreground"
          >
            Peserta Didik
          </label>
          <Select
            id={`progresi-peserta-${submitLabel}`}
            name="pesertaDidikId"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Pilih Peserta Didik
            </option>
            {peserta.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`progresi-ta-${submitLabel}`}
            className="text-sm font-medium text-foreground"
          >
            Tahun Ajaran Baru
          </label>
          <Input
            id={`progresi-ta-${submitLabel}`}
            name="tahunAjaranBaruId"
            type="text"
            required
            aria-label="Tahun Ajaran Baru"
          />
        </div>

        <Button type="submit" variant="outline" className="w-full sm:w-fit">
          {submitLabel}
        </Button>
      </form>
    </StationPanel>
  );
}

export function KontrolProgresi({
  kenaikanAction,
  tinggalAction,
  peserta,
}: {
  kenaikanAction: ServerAksi;
  tinggalAction: ServerAksi;
  peserta: readonly PesertaDidik[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <FormProgresi
        legend="Kenaikan Tingkat"
        submitLabel="Kenaikan Tingkat"
        action={kenaikanAction}
        peserta={peserta}
      />
      <FormProgresi
        legend="Tinggal Tingkat"
        submitLabel="Tinggal Tingkat"
        action={tinggalAction}
        peserta={peserta}
        icon="repeat"
      />
    </div>
  );
}
