/**
 * Returns `true` when `pathname` is covered by `src/middleware.ts`
 * (`authkitMiddleware()`). Public pages (`/`, `/panduan`, `/bantuan`) stay
 * outside the matcher, so `AuthKitProvider` must skip its mount `getAuthAction`
 * call there to avoid calling `withAuth()` without `x-workos-middleware`.
 */
export function isAuthMiddlewarePath(
  pathname: string | null | undefined,
): boolean {
  if (!pathname) return false;
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/onboarding"
  );
}
