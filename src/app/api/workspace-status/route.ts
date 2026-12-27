import { NextResponse } from "next/server";

import { LABEL_PERAN } from "@/components/ui/transit-line-meta";
import { getDb, withTenant } from "@/db/client";
import { hitungBelumDibaca } from "@/db/queries/notifikasi";
import { getAksesSaya } from "@/lib/auth/akses-saya";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const akses = await getAksesSaya();
    if (akses.status !== "active") {
      return NextResponse.json({
        orgName: null,
        unreadCount: 0,
        roleLabel: null,
      });
    }

    let unreadCount = 0;
    const penggunaId = akses.pengguna?.id;
    if (penggunaId) {
      const { db } = getDb();
      unreadCount = await withTenant(db, akses.membership.orgId, (tx) =>
        hitungBelumDibaca(tx, penggunaId)
      );
    }

    return NextResponse.json({
      orgName: akses.membership.orgName,
      unreadCount,
      roleLabel:
        LABEL_PERAN[akses.membership.roleSlug] ?? akses.membership.roleSlug,
    });
  } catch {
    return NextResponse.json({
      orgName: null,
      unreadCount: 0,
      roleLabel: null,
    });
  }
}
