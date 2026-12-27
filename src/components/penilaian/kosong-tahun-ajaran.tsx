import Link from "next/link";
import { CalendarDays } from "lucide-react";

import { PageReveal } from "@/components/motion";
import { HeaderPenilaian } from "@/components/penilaian/header-penilaian";
import { Button } from "@/components/ui/button";
import { StationPanel } from "@/components/ui/data-table";

/**
 * Empty-state Manajemen Penilaian saat belum ada Tahun Ajaran Aktif atau
 * Semester Aktif.
 */
export function KosongTahunAjaran({
  orgName,
  roleSlug,
}: {
  orgName: string;
  roleSlug: string;
}) {
  return (
    <div className="flex flex-col gap-8">
      <HeaderPenilaian orgName={orgName} roleSlug={roleSlug} />
      <PageReveal delay={2}>
        <StationPanel className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <CalendarDays
              className="mt-0.5 size-5 shrink-0 text-line-docs-fg"
              aria-hidden="true"
            />
            <p className="text-sm text-muted-foreground">
              Aktifkan Tahun Ajaran terlebih dahulu sebelum memulai pencatatan
              penilaian.
            </p>
          </div>
          <Button asChild size="sm">
            <Link href="/dashboard/tahun-ajaran">
              Buka Pengaturan Tahun Ajaran
            </Link>
          </Button>
        </StationPanel>
      </PageReveal>
    </div>
  );
}
