import { KartuStatusAkses } from "@/components/akses/kartu-status-akses";
import { PortalMasukSplit } from "@/components/akses/portal-masuk-split";

/**
 * Reason for showing {@linkcode PembatasanAkses}:
 * - `"belum_masuk"`: visitor has no authenticated session.
 * - `"tanpa_keanggotaan"`: authenticated user has zero active Satuan Pendidikan memberships.
 * - `"izin_terbatas"`: active member lacks the required module permission.
 */
export type AlasanPembatasanAkses =
  | "belum_masuk"
  | "tanpa_keanggotaan"
  | "izin_terbatas";

/**
 * Pembatasan Akses — delegates between the AstryX Split-Pane Login Boarding
 * Portal (unauthenticated) and governance checkpoint cards (authenticated
 * without membership or module permission).
 */
export function PembatasanAkses({
  authenticated = false,
  alasan,
}: {
  authenticated?: boolean;
  alasan?: AlasanPembatasanAkses;
}) {
  const mode: AlasanPembatasanAkses =
    alasan ?? (authenticated ? "tanpa_keanggotaan" : "belum_masuk");

  if (mode === "belum_masuk") {
    return <PortalMasukSplit />;
  }

  return <KartuStatusAkses mode={mode} />;
}
