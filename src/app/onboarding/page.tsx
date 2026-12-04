import { Sparkles } from "lucide-react";
import { redirect } from "next/navigation";

import { PageReveal } from "@/components/motion";
import { FormSatuanPendidikanBaru } from "@/components/onboarding/form-satuan-pendidikan-baru";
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
    <section className="mx-auto flex max-w-xl flex-col gap-8 md:gap-10">
      <PageReveal
        as="header"
        className="relative isolate overflow-hidden rounded-[var(--radius-page)] border border-border bg-card text-card-foreground shadow-warm"
      >
        <div aria-hidden="true" className="transit-stripe" />
        <div className="flex flex-col gap-3 p-6 md:p-8">
          <p className="inline-flex items-center gap-2 eyebrow-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Selamat Datang
          </p>
          <h1 className="font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Buat Satuan Pendidikan
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            Mulai dengan membuat Satuan Pendidikan pertama Anda. Anda akan
            menjadi Admin Satuan Pendidikan dan dapat mengelola seluruh data
            sekolah setelahnya.
          </p>
        </div>
      </PageReveal>

      <PageReveal
        delay={2}
        className="flex flex-col gap-5 rounded-[var(--radius-container)] border border-border bg-card p-6 text-card-foreground shadow-warm md:p-8"
      >
        <div className="flex flex-col gap-1">
          <p className="eyebrow text-muted-foreground">01 — Identitas</p>
          <h2 className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
            Data Satuan Pendidikan
          </h2>
        </div>
        <FormSatuanPendidikanBaru />
      </PageReveal>
    </section>
  );
}
