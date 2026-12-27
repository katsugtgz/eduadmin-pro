import Link from "next/link";

import {
  AuthUtilityDivider,
  CorridorStationStrip,
  DesktopNav,
  DesktopTenantLink,
  MobileHelpButton,
  MobileSignOutDivider,
  MobileTabBar,
  MobileTenantBar,
  NotificationBellLink,
} from "@/components/main-nav";
import { NavAuth } from "@/components/nav-auth";
import { TombolTema } from "@/components/tombol-tema";
import { TRANSIT_LINE_ORDER } from "@/components/ui/transit-line-meta";

export function AppShell({ children }: { children: React.ReactNode }) {
  const tahunSekarang = new Date().getFullYear();

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip text-foreground">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-element)] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground focus:shadow-warm-lg"
      >
        Langsung ke konten
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-card md:bg-card/90 md:backdrop-blur-md md:supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-1.5 px-3 sm:h-16 sm:gap-2.5 sm:px-6">
          <Link
            href="/"
            className="group flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--radius-element)] font-display text-base leading-tight tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:gap-2.5"
            aria-label="Beranda EduAdmin Pro Premium"
          >
            {/* Obsidian emblem tile stays dark in both themes so line strokes never wash out */}
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-element)] border border-black/10 bg-[#141619] text-white shadow-warm transition-transform duration-150 group-hover:scale-[1.03] dark:border-border-emphasized"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 16.5L10.5 10H20"
                  stroke="#38d39f"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 7.5H10.5L16.5 13.5H20"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="10.5"
                  cy="10"
                  r="3.1"
                  fill="#141619"
                  stroke="#ffffff"
                  strokeWidth="2.1"
                />
                <circle cx="17.5" cy="13.5" r="1.9" fill="#ff944d" />
              </svg>
            </span>
            <span className="inline-flex items-baseline gap-1 text-[13px] tracking-tight sm:text-base">
              <span className="font-bold text-foreground">EduAdmin</span>
              <span className="font-medium text-foreground/80">Pro</span>
              <span className="hidden font-medium text-foreground/80 2xl:inline">
                Premium
              </span>
            </span>
          </Link>

          <DesktopNav />

          <div className="ml-auto flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
            <DesktopTenantLink />
            <AuthUtilityDivider />
            <NotificationBellLink />
            <MobileHelpButton />
            <TombolTema />
            <MobileSignOutDivider />
            <NavAuth />
          </div>
        </div>
      </header>

      <MobileTenantBar />
      <CorridorStationStrip />

      <main
        id="konten-utama"
        className="mx-auto flex min-w-0 w-full max-w-6xl flex-1 flex-col px-4 pb-24 pt-2.5 sm:px-6 sm:pt-4 md:pb-10 md:pt-5"
      >
        {children}
      </main>

      <footer className="hidden border-t border-border bg-card/75 py-5 text-sm text-muted-foreground md:block">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p className="text-xs sm:text-sm">
            © {tahunSekarang}{" "}
            <span className="font-semibold text-foreground">EduAdmin</span>{" "}
            <span className="font-medium text-muted-foreground">
              Pro Premium
            </span>{" "}
            · Administrasi Satuan Pendidikan Indonesia.
          </p>
          <div className="flex items-center gap-3.5">
            <div
              aria-hidden="true"
              className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex"
            >
              {TRANSIT_LINE_ORDER.map((line) => (
                <span
                  key={line.id}
                  className="inline-flex items-center gap-1 font-mono text-[11px]"
                  title={`${line.code} ${line.label}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${line.dotClass}`}
                  />
                  {line.code}
                </span>
              ))}
            </div>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-border lg:block"
            />
            <p className="font-mono text-xs font-medium tracking-normal tabular-nums text-muted-foreground">
              v0.1.0
            </p>
          </div>
        </div>
      </footer>

      <MobileTabBar />
    </div>
  );
}
