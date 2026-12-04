"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { PRIMARY_NAV } from "@/components/main-nav-items";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname() ?? "";
  return (
    <nav
      aria-label="Navigasi utama"
      className="ml-2 hidden min-w-0 flex-1 items-center gap-1 lg:ml-4 lg:flex"
    >
      {PRIMARY_NAV.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-[background-color,color,transform] duration-200 ease-[var(--spring-spatial-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] xl:px-4",
              active
                ? "bg-primary-container text-on-primary-container ring-1 ring-primary/20 shadow-warm dark:ring-primary/35"
                : "text-on-surface-variant hover:bg-on-surface/[0.07] hover:text-on-surface"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="xl:hidden">{item.shortLabel}</span>
            <span className="hidden xl:inline">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileTabBar() {
  const pathname = usePathname() ?? "";
  return (
    <>
      {/* Subtle bottom scrim prevents text clutter peeking below the floating dock */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[calc(6rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-surface via-surface/88 to-transparent lg:hidden"
      />
      <nav
        aria-label="Navigasi bawah"
        className="m3-frosted-bar fixed inset-x-4 z-40 mx-auto grid max-w-md grid-cols-4 rounded-full border border-outline-variant/80 p-1.5 lg:hidden"
        style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "text-on-surface"
                  : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-7 w-12 items-center justify-center rounded-full transition-[background-color,transform] duration-250 ease-[var(--spring-spatial-fast)]",
                  active
                    ? "scale-100 bg-primary-container text-on-primary-container ring-1 ring-primary/20 dark:ring-primary/35"
                    : "bg-transparent group-hover:bg-on-surface/[0.08] group-active:scale-95"
                )}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="leading-none">{item.shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
