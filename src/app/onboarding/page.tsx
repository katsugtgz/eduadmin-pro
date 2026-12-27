import { CheckCircle2, Sparkles } from "lucide-react";
import { redirect } from "next/navigation";

import { PageReveal } from "@/components/motion";
import { FormSatuanPendidikanBaru } from "@/components/onboarding/form-satuan-pendidikan-baru";
import { StationPanel } from "@/components/ui/data-table";
import { LinePill, StationNode } from "@/components/ui/transit-line";
import { TRANSIT_LINE_ORDER } from "@/components/ui/transit-line-meta";
import { getAuthenticatedUserId } from "@/lib/auth/server";
import { listMembershipsForUser } from "@/lib/auth/membership";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    redirect("/dashboard");
  }

  const memberships = await listMembershipsForUser(userId);
  if (memberships.length > 0) {
    redirect("/dashboard");
  }

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <PageReveal
        as="header"
        className="relative isolate overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
      >
        <div className="px-6 pt-5 sm:px-8">
          <div aria-hidden="true" className="transit-stripe rounded-full opacity-90" />
        </div>
        <div className="flex flex-col gap-3 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <LinePill line="gov" code="TK-00 · Pendaftaran Sekolah" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-muted px-3 py-0.5 font-mono text-xs font-semibold text-on-accent-muted">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Selamat Datang
            </span>
          </div>
          <h1 className="font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Buat Satuan Pendidikan
          </h1>
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Mulai dengan membuat Satuan Pendidikan pertama Anda. Anda akan
            menjadi Admin Satuan Pendidikan dan langsung mendapatkan akses penuh
            ke seluruh jalur kerja sekolah.
          </p>
        </div>
      </PageReveal>

      <PageReveal
        delay={2}
        className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start"
      >
        <StationPanel className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 border-b border-border pb-4">
            <p className="font-mono text-xs font-medium text-muted-foreground">
              Langkah 01 · Identitas Sekolah
            </p>
            <h2 className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
              Data Satuan Pendidikan
            </h2>
          </div>
          <FormSatuanPendidikanBaru />
        </StationPanel>

        <StationPanel as="aside" className="flex flex-col gap-4 bg-card/85">
          <h2 className="font-display text-lg tracking-tight text-foreground">
            Ruang Kerja yang Disiapkan
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Peran <strong className="font-semibold text-foreground">Admin Satuan Pendidikan</strong> langsung aktif untuk akun Anda.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Data sekolah terisolasi otomatis per organisasi (RLS).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Keempat jalur layanan langsung siap dipakai:
              </span>
            </li>
          </ul>
          <ul className="flex flex-col gap-2 border-t border-border pt-3">
            {TRANSIT_LINE_ORDER.map((line) => (
              <li
                key={line.id}
                className="flex items-center gap-2.5 text-xs font-medium text-foreground"
              >
                <StationNode line={line.id} size="sm" />
                <span className="font-mono text-muted-foreground">
                  {line.code}
                </span>
                <span>{line.label}</span>
              </li>
            ))}
          </ul>
        </StationPanel>
      </PageReveal>
    </section>
  );
}
