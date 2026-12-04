"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { refreshSession, signOut, withAuth } from "@workos-inc/authkit-nextjs";

import { listMembershipsForUser } from "@/lib/auth/membership";
import {
  ACTIVE_TENANT_COOKIE,
  ACTIVE_TENANT_MAX_AGE,
  requireAuth,
} from "@/lib/auth/server";

export async function signOutAction() {
  // Defense-in-depth: react-doctor server-auth-actions gate. On public routes
  // (`/`, `/panduan`, `/bantuan`) that intentionally stay outside AuthKit
  // middleware (`src/middleware.test.ts`), `requireAuth()` -> `withAuth()`
  // throws because `x-workos-middleware` is absent. Fall back to verifying
  // the sealed httpOnly cookie via `refreshSession()` only for that error.
  try {
    await requireAuth();
  } catch (error) {
    if (
      !(error instanceof Error) ||
      !error.message.includes("isn't covered by the AuthKit middleware")
    ) {
      throw error;
    }
    const refreshed = await refreshSession();
    if (!refreshed.user) {
      throw new Error("Belum terautentikasi.");
    }
  }
  await signOut();
}

/**
 * Store the Pengguna's choice of active Satuan Pendidikan. The `orgId` is
 * validated server-side against actual Keanggotaan before storing — a browser
 * cannot inject a tenant it is not a member of.
 */
export async function pilihSatuanPendidikanAction(formData: FormData) {
  await requireAuth();
  const orgId = String(formData.get("orgId") ?? "");

  const auth = await withAuth();
  if (!auth.user) {
    throw new Error("Belum terautentikasi.");
  }

  const memberships = await listMembershipsForUser(auth.user.id);
  const valid = memberships.some((membership) => membership.orgId === orgId);
  if (!valid) {
    throw new Error("Keanggotaan Satuan Pendidikan tidak valid.");
  }

  (await cookies()).set(ACTIVE_TENANT_COOKIE, orgId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: ACTIVE_TENANT_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });

  revalidatePath("/dashboard");
}
