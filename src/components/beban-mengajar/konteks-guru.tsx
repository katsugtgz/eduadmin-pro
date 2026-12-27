import { LineHeader } from "@/components/ui/transit-line";

import type { BarisBebanMengajar } from "./daftar-beban-mengajar";
import { DaftarBebanMengajar } from "./daftar-beban-mengajar";
import type { BarisWaliKelas } from "./daftar-wali-kelas";
import { DaftarWaliKelas } from "./daftar-wali-kelas";

/**
 * AC#4 guru context — read-only personal Beban Mengajar & Wali Kelas lists.
 */
export function KonteksGuru({
  beban,
  wali,
}: {
  beban: readonly BarisBebanMengajar[];
  wali: readonly BarisWaliKelas[];
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <LineHeader
          line="academic"
          title="Beban Mengajar Saya"
          count={`${beban.length} penugasan`}
        />
        <DaftarBebanMengajar
          beban={beban}
          bolehKelola={false}
          hapusAction={() => {}}
        />
      </div>

      <div className="flex flex-col gap-4">
        <LineHeader
          line="academic"
          title="Wali Kelas Saya"
          count={`${wali.length} kelas`}
        />
        <DaftarWaliKelas
          wali={wali}
          bolehKelola={false}
          hapusAction={() => {}}
        />
      </div>
    </div>
  );
}
