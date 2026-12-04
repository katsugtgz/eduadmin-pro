import Link from "next/link";
import { Building2, CheckCircle2, HelpCircle } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { IndikatorOffline } from "@/components/offline/indikator-offline";
import { Button } from "@/components/ui/button";

const LABEL_PERAN: Record<string, string> = {
  admin_satuan_pendidikan: "Admin Satuan Pendidikan",
  wali_kelas: "Wali Kelas",
  kepala_sekolah: "Kepala Sekolah",
  guru: "Guru",
  dev: "Pengembang",
};

/**
 * Kepala (header) dashboard Satuan Pendidikan aktif.
 */
export function KepalaDashboard({
  orgName,
  roleSlug,
}: {
  orgName: string;
  roleSlug: string;
}) {
  const labelPeran = LABEL_PERAN[roleSlug] ?? roleSlug;

  return (
    <PageReveal
      as="header"
      className="relative overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
    >
      <div aria-hidden="true" className="transit-stripe" />

      <div className="flex flex-wrap items-start gap-4 p-6 md:p-8">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-element)] bg-primary text-primary-foreground shadow-warm"
          aria-hidden="true"
        >
          <Building2 className="h-6 w-6" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="eyebrow-accent">Satuan Pendidikan Aktif</p>
          <h1 className="mt-1.5 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            {orgName}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
              <CheckCircle2
                className="h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              Peran Anda: {labelPeran}
            </span>
            <IndikatorOffline />
          </div>
        </div>

        <Button asChild variant="outline" size="icon" aria-label="Pusat Bantuan">
          <Link href="/dashboard/bantuan">
            <HelpCircle aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </PageReveal>
  );
}
