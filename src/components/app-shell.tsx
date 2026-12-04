import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { DesktopNav, MobileTabBar } from "@/components/main-nav";
import { NavAuth } from "@/components/nav-auth";
import { PemilihWarna } from "@/components/pemilih-warna";
import { TombolTema } from "@/components/tombol-tema";

export function AppShell({ children }: { children: React.ReactNode }) {
  const tahunSekarang = new Date().getFullYear();

  return (
    <div className="flex min-h-dvh flex-col bg-surface text-on-surface">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-warm-lg"
      >
        Langsung ke konten
      </a>

      {/* Top edge scrim seals the gutter above the floating header bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[calc(5.5rem+env(safe-area-inset-top))] bg-[linear-gradient(to_bottom,var(--surface)_0%,var(--surface)_28%,color-mix(in_oklch,var(--surface)_88%,transparent)_62%,transparent_100%)]"
      />

      <header
        className="sticky top-0 z-40"
        style={{ paddingTop: "calc(0.75rem + env(safe-area-inset-top))" }}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="m3-frosted-bar flex h-16 w-full items-center gap-1 rounded-full border border-outline-variant/75 px-1.5 sm:gap-3 sm:px-3.5">
            <Link
              href="/"
              className="group flex min-h-11 shrink-0 items-center gap-1.5 rounded-full py-1 pl-0.5 pr-1 font-display text-[15px] leading-tight tracking-tight whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5 sm:pr-2 sm:text-base"
              aria-label="Beranda EduAdmin Pro"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container transition-transform duration-200 ease-[var(--spring-spatial-fast)] group-hover:scale-105 group-hover:-rotate-3 sm:h-11 sm:w-11"
                aria-hidden="true"
              >
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-on-surface">EduAdmin</span>
                <span className="hidden rounded-full bg-tertiary-container px-2 py-0.5 font-sans text-xs font-bold leading-none text-on-tertiary-container min-[380px]:inline-flex">
                  Pro
                </span>
              </span>
            </Link>

            <DesktopNav />

            <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1.5">
              <PemilihWarna />
              <TombolTema />
              <NavAuth />
            </div>
          </div>
        </div>
      </header>

      <main
        id="konten-utama"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-3.5 focus:outline-none sm:px-6 lg:pb-14 lg:pt-9"
      >
        {children}
      </main>

      <footer className="border-t border-outline-variant/60 bg-surface-container-low/75 pb-[calc(6.75rem+env(safe-area-inset-bottom))] pt-7 text-sm text-on-surface-variant lg:py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex flex-col gap-1">
            <p className="font-display text-base text-on-surface">
              EduAdmin <span className="text-primary">Pro</span>
            </p>
            <p className="text-xs text-on-surface-variant">
              © {tahunSekarang} Dibuat untuk Guru dan Satuan Pendidikan di
              Indonesia.
            </p>
          </div>
          <nav
            aria-label="Navigasi footer"
            className="-ml-3.5 flex flex-wrap items-center gap-1.5 text-xs font-medium sm:ml-0 sm:gap-2 md:-mr-3.5"
          >
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Dashboard
            </Link>
            <Link
              href="/panduan"
              className="inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Panduan
            </Link>
            <Link
              href="/bantuan"
              className="inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Bantuan
            </Link>
          </nav>
        </div>
      </footer>

      <MobileTabBar />
    </div>
  );
}
