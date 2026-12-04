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
 * Kepala (header) dashboard Satuan Pendidikan aktif — Material 3 Expressive
 * workspace sheet with role chip, connectivity status, and help trigger.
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
      className="relative overflow-hidden rounded-[32px] border border-outline-variant/65 bg-surface-container-low p-6 text-on-surface shadow-warm md:p-8"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full blur-3xl"
        style={
          {
            "--glow-color": "var(--primary)",
            "--glow-opacity": "0.18",
          } as React.CSSProperties
        }
      />
      <div className="relative flex flex-wrap items-start gap-4 sm:flex-nowrap">
        <span
          className="flex h-13 w-13 shrink-0 items-center justify-center rounded-[18px] bg-primary-container text-on-primary-container shadow-warm"
          aria-hidden="true"
        >
          <Building2 className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center rounded-full bg-primary-container/75 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-on-primary-container">
            Satuan Pendidikan Aktif
          </p>
          <h1 className="mt-2.5 font-display text-3xl tracking-tight text-on-surface sm:text-4xl">
            {orgName}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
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
