import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import type { ServerAksi } from "./form-draf";

/**
 * Form to record a revision (AC#3 accountability).
 */
export function FormRevisi({
  eraportId,
  action,
}: {
  eraportId: string;
  action: ServerAksi;
}) {
  return (
    <form
      action={action}
      className="flex flex-col gap-3 rounded-[var(--radius-element)] border border-dashed border-border-emphasized bg-muted/35 p-4"
    >
      <input type="hidden" name="id" value={eraportId} />
      <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        Catat Revisi
      </span>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`alasan-${eraportId}`}
          className="text-xs font-medium text-foreground"
        >
          Alasan Revisi
        </label>
        <Textarea
          id={`alasan-${eraportId}`}
          name="alasan"
          rows={2}
          required
          aria-label="Alasan Revisi"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`perubahan-${eraportId}`}
          className="text-xs font-medium text-foreground"
        >
          Konten Perubahan (opsional)
        </label>
        <Input
          id={`perubahan-${eraportId}`}
          name="kontenPerubahan"
          type="text"
          placeholder='{"nilaiAkhir":85}'
          aria-label="Konten Perubahan (opsional)"
        />
      </div>
      <Button type="submit" size="sm" variant="outline" className="w-fit">
        Catat Revisi
      </Button>
    </form>
  );
}
