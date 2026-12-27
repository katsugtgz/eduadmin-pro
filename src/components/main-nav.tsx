"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";
import {
  Activity,
  Bell,
  Building2,
  ChevronRight,
  CircleHelp,
  FileText,
  GraduationCap,
  LayoutGrid,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { PRIMARY_NAV, type NavItem } from "@/components/main-nav-items";
import {
  STASIUN_KODE,
  TRANSIT_LINES,
  type TransitLineId,
} from "@/components/ui/transit-line-meta";
import { cn } from "@/lib/utils";

type CorridorKey = "hub" | "ops" | "academic" | "docs" | "gov" | "help" | "public";

interface WorkspaceNavItem extends NavItem {
  readonly line?: TransitLineId;
  readonly corridor: CorridorKey;
}

interface CorridorStationLink {
  readonly code: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly href: string;
}

const CORRIDOR_STATIONS: Record<TransitLineId, readonly CorridorStationLink[]> = {
  ops: [
    { code: STASIUN_KODE.sinkronisasi, label: "Sinkronisasi Data", shortLabel: "Sinkron", href: "/dashboard/sinkronisasi" },
    { code: STASIUN_KODE.absensi, label: "Absensi Harian", shortLabel: "Absensi", href: "/dashboard/absensi" },
    { code: STASIUN_KODE.notifikasi, label: "Notifikasi", shortLabel: "Notifikasi", href: "/dashboard/notifikasi" },
  ],
  academic: [
    { code: STASIUN_KODE.pesertaDidik, label: "Peserta Didik", shortLabel: "Siswa", href: "/dashboard/peserta-didik" },
    { code: STASIUN_KODE.rombonganBelajar, label: "Rombel", shortLabel: "Rombel", href: "/dashboard/rombongan-belajar" },
    { code: STASIUN_KODE.tahunAjaran, label: "Tahun Ajaran", shortLabel: "TA", href: "/dashboard/tahun-ajaran" },
    { code: STASIUN_KODE.bebanMengajar, label: "Beban Mengajar", shortLabel: "Beban", href: "/dashboard/beban-mengajar" },
    { code: STASIUN_KODE.kurikulum, label: "Kurikulum", shortLabel: "Kurikulum", href: "/dashboard/kurikulum" },
  ],
  docs: [
    { code: STASIUN_KODE.penilaian, label: "Penilaian", shortLabel: "Nilai", href: "/dashboard/penilaian" },
    { code: STASIUN_KODE.eraport, label: "E-Raport", shortLabel: "Raport", href: "/dashboard/eraport" },
    { code: STASIUN_KODE.cetak, label: "Cetak Dokumen", shortLabel: "Cetak", href: "/dashboard/cetak" },
    { code: STASIUN_KODE.bankSoal, label: "Bank Soal", shortLabel: "Soal", href: "/dashboard/bank-soal" },
    { code: STASIUN_KODE.perangkatAjar, label: "Perangkat Ajar", shortLabel: "Modul", href: "/dashboard/perangkat-ajar" },
    { code: STASIUN_KODE.permintaanAi, label: "Permintaan AI", shortLabel: "AI", href: "/dashboard/permintaan-ai" },
  ],
  gov: [
    { code: STASIUN_KODE.akses, label: "Manajemen Akses", shortLabel: "Akses", href: "/dashboard/akses" },
    { code: STASIUN_KODE.imporPesertaDidik, label: "Impor/Ekspor", shortLabel: "Impor", href: "/dashboard/impor-peserta-didik" },
    { code: STASIUN_KODE.arsip, label: "Arsip", shortLabel: "Arsip", href: "/dashboard/arsip" },
    { code: STASIUN_KODE.profilSekolah, label: "Pengaturan Sekolah", shortLabel: "Profil", href: "/dashboard/pengaturan" },
  ],
};

export type WorkspaceStatus = {
  readonly orgName: string | null;
  readonly unreadCount: number;
  readonly roleLabel: string | null;
};

const EMPTY_WORKSPACE_STATUS: WorkspaceStatus = {
  orgName: null,
  unreadCount: 0,
  roleLabel: null,
};

function canPollWorkspaceStatus(): boolean {
  if (typeof window === "undefined" || typeof window.fetch !== "function") {
    return false;
  }
  return typeof process === "undefined" || process.env.NODE_ENV !== "test";
}

export function useWorkspaceStatus(enabled: boolean): WorkspaceStatus {
  const pathname = usePathname() ?? "";
  const [status, setStatus] = useState<WorkspaceStatus>(EMPTY_WORKSPACE_STATUS);

  useEffect(() => {
    if (!enabled || !canPollWorkspaceStatus()) return;
    const ctrl = new AbortController();
    let active = true;
    window
      .fetch("/api/workspace-status", {
        credentials: "same-origin",
        signal: ctrl.signal,
      })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            orgName?: unknown;
            unreadCount?: unknown;
            roleLabel?: unknown;
          } | null
        ) => {
          if (!active || !data) return;
          setStatus({
            orgName: typeof data.orgName === "string" ? data.orgName : null,
            unreadCount:
              typeof data.unreadCount === "number" ? data.unreadCount : 0,
            roleLabel:
              typeof data.roleLabel === "string" ? data.roleLabel : null,
          });
        }
      )
      .catch(() => {});
    return () => {
      active = false;
      ctrl.abort();
    };
  }, [enabled, pathname]);

  return enabled ? status : EMPTY_WORKSPACE_STATUS;
}

const WORKSPACE_NAV_DESKTOP: readonly WorkspaceNavItem[] = [
  { href: "/dashboard", label: "Dashboard", shortLabel: "Dashboard", icon: LayoutGrid, corridor: "hub" },
  { href: "/dashboard/absensi", label: "Operasional", shortLabel: "Operasional", icon: Activity, line: "ops", corridor: "ops" },
  { href: "/dashboard/peserta-didik", label: "Akademik", shortLabel: "Akademik", icon: GraduationCap, line: "academic", corridor: "academic" },
  { href: "/dashboard/eraport", label: "Dokumen", shortLabel: "Dokumen", icon: FileText, line: "docs", corridor: "docs" },
  { href: "/dashboard/akses", label: "Kelola", shortLabel: "Kelola", icon: ShieldCheck, line: "gov", corridor: "gov" },
];

const WORKSPACE_NAV_MOBILE: readonly WorkspaceNavItem[] = WORKSPACE_NAV_DESKTOP;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const PUBLIC_NAV: readonly WorkspaceNavItem[] = PRIMARY_NAV.map((item) => ({
  ...item,
  corridor: item.href === "/bantuan" ? "help" : "public",
}));

function resolveCorridor(pathname: string): CorridorKey {
  if (pathname === "/dashboard") return "hub";
  if (
    pathname.startsWith("/dashboard/absensi") ||
    pathname.startsWith("/dashboard/notifikasi") ||
    pathname.startsWith("/dashboard/sinkronisasi")
  ) {
    return "ops";
  }
  if (
    pathname.startsWith("/dashboard/peserta-didik") ||
    pathname.startsWith("/dashboard/rombongan-belajar") ||
    pathname.startsWith("/dashboard/tahun-ajaran") ||
    pathname.startsWith("/dashboard/beban-mengajar") ||
    pathname.startsWith("/dashboard/kurikulum")
  ) {
    return "academic";
  }
  if (
    pathname.startsWith("/dashboard/penilaian") ||
    pathname.startsWith("/dashboard/eraport") ||
    pathname.startsWith("/dashboard/cetak") ||
    pathname.startsWith("/dashboard/bank-soal") ||
    pathname.startsWith("/dashboard/perangkat-ajar") ||
    pathname.startsWith("/dashboard/permintaan-ai")
  ) {
    return "docs";
  }
  if (
    pathname.startsWith("/dashboard/akses") ||
    pathname.startsWith("/dashboard/impor-peserta-didik") ||
    pathname.startsWith("/dashboard/arsip") ||
    pathname.startsWith("/dashboard/pengaturan")
  ) {
    return "gov";
  }
  if (pathname.startsWith("/bantuan") || pathname.startsWith("/dashboard/bantuan")) {
    return "help";
  }
  return "public";
}

function isNavItemActive(
  pathname: string,
  authenticated: boolean,
  item: WorkspaceNavItem
): boolean {
  if (authenticated) {
    const activeCorridor = resolveCorridor(pathname);
    return activeCorridor === item.corridor;
  }
  if (item.href === "/") return pathname === "/";
  if (item.href === "/bantuan") {
    return (
      pathname === "/bantuan" ||
      pathname.startsWith("/bantuan/") ||
      pathname === "/dashboard/bantuan"
    );
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function activeDotClass(line?: TransitLineId): string {
  return line ? TRANSIT_LINES[line].dotClass : "bg-foreground";
}

function mobileActivePillClass(line?: TransitLineId): string {
  return line
    ? TRANSIT_LINES[line].pillClass
    : "border-border-emphasized bg-secondary text-foreground";
}

function mobileActiveTextClass(line?: TransitLineId): string {
  if (!line) return "font-semibold text-foreground";
  if (line === "ops") return "font-semibold text-line-ops-fg";
  if (line === "academic") return "font-semibold text-line-academic-fg";
  if (line === "docs") return "font-semibold text-line-docs-fg";
  return "font-semibold text-line-gov-fg";
}

function mobileInactiveIconClass(_line?: TransitLineId): string {
  return "text-muted-foreground";
}

function HubMicroGrid({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-2.5 shrink-0 grid-cols-2 gap-[1.5px] transition-opacity duration-150",
        active ? "opacity-100" : "opacity-75"
      )}
    >
      <span className="size-1 rounded-full bg-line-ops" />
      <span className="size-1 rounded-full bg-line-academic" />
      <span className="size-1 rounded-full bg-line-docs" />
      <span className="size-1 rounded-full bg-line-gov" />
    </span>
  );
}

export function DesktopNav() {
  const pathname = usePathname() ?? "";
  const { user } = useAuth();
  const authenticated = Boolean(user);
  const items = authenticated ? WORKSPACE_NAV_DESKTOP : PUBLIC_NAV;

  return (
    <nav
      aria-label="Navigasi utama"
      className="ml-1 mr-auto hidden shrink-0 items-center gap-0.5 md:flex lg:ml-1.5"
    >
      {items.map((item) => {
        const active = isNavItemActive(pathname, authenticated, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-[var(--radius-element)] border px-2 text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
              active
                ? item.line
                  ? cn("font-semibold", TRANSIT_LINES[item.line].pillClass)
                  : "border-border-emphasized bg-secondary font-semibold text-foreground"
                : "border-transparent font-medium text-muted-foreground hover:bg-overlay-hover hover:text-foreground"
            )}
          >
            {item.corridor === "hub" ? (
              <HubMicroGrid active={active} />
            ) : (
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-150",
                  active
                    ? activeDotClass(item.line)
                    : item.line
                      ? cn(TRANSIT_LINES[item.line].dotClass, "opacity-80")
                      : "bg-transparent"
                )}
              />
            )}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AuthUtilityDivider() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <span
      aria-hidden="true"
      className="mr-0.5 hidden h-5 w-px bg-border sm:block"
    />
  );
}

function formatShortRole(roleLabel: string | null): string | null {
  if (!roleLabel) return null;
  const trimmed = roleLabel.trim();
  if (!trimmed) return null;
  if (trimmed === "Admin Satuan Pendidikan") return "Admin";
  if (trimmed === "Kepala Sekolah") return "Kepsek";
  if (trimmed === "Wali Kelas") return "Wali";
  if (trimmed === "Guru Mata Pelajaran") return "Guru";
  return trimmed.split(/\s+/)[0] ?? trimmed;
}

export function DesktopTenantLink() {
  const { user } = useAuth();
  const { orgName, roleLabel } = useWorkspaceStatus(Boolean(user));
  if (!user) return null;
  const displayOrg = orgName ?? user.email;
  const shortRole = formatShortRole(roleLabel);
  const accountTitle = orgName
    ? `${orgName}${roleLabel ? ` · ${roleLabel}` : ""} (${user.email ?? ""})`
    : (user.email ?? undefined);
  return (
    <Link
      href="/dashboard/pengaturan"
      title={accountTitle}
      className="hidden h-9 max-w-[16.25rem] items-center gap-1 rounded-full border border-border bg-muted/65 px-2.5 font-sans text-[11.5px] font-medium text-foreground/85 transition-colors hover:border-border-emphasized hover:bg-muted xl:inline-flex 2xl:max-w-[19rem]"
    >
      <Building2 className="size-3.5 shrink-0 text-line-gov-fg" aria-hidden="true" />
      <span className="truncate">{displayOrg}</span>
      {shortRole ? (
        <span className="shrink-0 rounded-full border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-muted-foreground">
          {shortRole}
        </span>
      ) : null}
      <ChevronRight className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  );
}

export function MobileSignOutDivider() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <span
      aria-hidden="true"
      className="mx-0.5 h-5 w-px shrink-0 bg-border sm:hidden"
    />
  );
}

export function MobileTenantBar() {
  const pathname = usePathname() ?? "";
  const { user } = useAuth();
  const { orgName, roleLabel } = useWorkspaceStatus(Boolean(user));
  if (!user) return null;
  const helpActive =
    pathname.startsWith("/dashboard/bantuan") || pathname.startsWith("/bantuan");
  const shortRole = formatShortRole(roleLabel);
  return (
    <div className="border-b border-border bg-muted/45 xl:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-1.5 text-xs sm:px-6">
        <Link
          href="/dashboard/pengaturan"
          title={orgName ?? "Satuan Pendidikan Aktif"}
          className="inline-flex h-9 min-h-9 min-w-0 max-w-[17.5rem] items-center gap-1.5 rounded-full border border-border-emphasized bg-card px-3 text-[11.5px] font-medium text-foreground shadow-2xs transition-colors hover:bg-overlay-hover sm:max-w-[20rem]"
        >
          <Building2 className="size-3.5 shrink-0 text-line-gov-fg" aria-hidden="true" />
          <span className="truncate">
            {orgName ?? "Satuan Pendidikan Aktif"}
          </span>
          {shortRole ? (
            <span className="shrink-0 rounded-full border border-border bg-muted/65 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold leading-none text-muted-foreground">
              {shortRole}
            </span>
          ) : null}
          <ChevronRight className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/dashboard/bantuan"
            aria-label="Pusat Bantuan"
            aria-current={helpActive ? "page" : undefined}
            className={cn(
              "inline-flex h-9 min-h-9 items-center gap-1 rounded-full border px-2.5 text-[11px] font-medium transition-colors sm:hidden",
              helpActive
                ? "border-foreground/45 bg-foreground/[0.08] font-semibold text-foreground ring-1 ring-inset ring-foreground/20 [&_svg]:text-foreground dark:border-white/80 dark:bg-white/[0.28] dark:text-white dark:ring-white/35 dark:[&_svg]:text-white"
                : "border-border bg-card text-foreground/85 hover:bg-overlay-hover"
            )}
          >
            <CircleHelp className="size-3.5 text-muted-foreground" aria-hidden="true" />
            <span>Bantuan</span>
          </Link>
          {pathname !== "/dashboard" ? (
            <Link
              href="/dashboard/pengaturan"
              className="hidden shrink-0 font-mono text-[11px] font-semibold text-accent hover:underline sm:inline"
            >
              Pengaturan →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function NotificationBellLink() {
  const pathname = usePathname() ?? "";
  const { user } = useAuth();
  const { unreadCount } = useWorkspaceStatus(Boolean(user));
  if (!user) return null;
  const active = pathname.startsWith("/dashboard/notifikasi");

  return (
    <Link
      href="/dashboard/notifikasi"
      aria-label={
        unreadCount > 0
          ? `Notifikasi (${unreadCount} belum dibaca)`
          : "Notifikasi"
      }
      title={
        unreadCount > 0
          ? `Notifikasi (${unreadCount} belum dibaca)`
          : "Notifikasi"
      }
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex size-10 min-h-10 min-w-10 shrink-0 items-center justify-center rounded-[var(--radius-element)] border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:size-9 sm:min-h-9 sm:min-w-9",
        active
          ? "border-foreground/45 bg-foreground/[0.08] font-semibold text-foreground ring-1 ring-inset ring-foreground/20 [&_svg]:text-foreground dark:border-white/80 dark:bg-white/[0.28] dark:text-white dark:ring-white/35 dark:[&_svg]:text-white"
          : "border-border-control bg-card text-foreground/85 hover:border-foreground/60 hover:bg-overlay-hover hover:text-foreground"
      )}
    >
      <Bell className="size-4" aria-hidden="true" />
      {unreadCount > 0 ? (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 font-mono text-[9.5px] font-bold leading-none text-slate-950 ring-2 ring-card"
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      ) : null}
    </Link>
  );
}

export function MobileHelpButton() {
  const pathname = usePathname() ?? "";
  const { user } = useAuth();
  if (!user) return null;
  const active =
    pathname.startsWith("/dashboard/bantuan") || pathname.startsWith("/bantuan");

  return (
    <Link
      href="/dashboard/bantuan"
      aria-label="Pusat Bantuan"
      title="Pusat Bantuan"
      aria-current={active ? "page" : undefined}
      className={cn(
        "hidden shrink-0 items-center justify-center rounded-[var(--radius-element)] border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:inline-flex sm:size-9 sm:min-h-9 sm:min-w-9",
        active
          ? "border-foreground/45 bg-foreground/[0.08] font-semibold text-foreground ring-1 ring-inset ring-foreground/20 [&_svg]:text-foreground dark:border-white/80 dark:bg-white/[0.28] dark:text-white dark:ring-white/35 dark:[&_svg]:text-white"
          : "border-border-control bg-card text-foreground/85 hover:border-foreground/60 hover:bg-overlay-hover hover:text-foreground"
      )}
    >
      <CircleHelp className="size-4" aria-hidden="true" />
    </Link>
  );
}

type CorridorLine = keyof typeof CORRIDOR_STATIONS;
type MaskEdge = "none" | "right" | "left" | "both";

const MASK_CLASS_BY_EDGE: Record<MaskEdge, string> = {
  none: "",
  right: "corridor-mask-right",
  left: "corridor-mask-left",
  both: "corridor-mask-both",
};

function isCorridorLine(value: string): value is CorridorLine {
  return (
    value === "ops" ||
    value === "academic" ||
    value === "docs" ||
    value === "gov"
  );
}

function computeMaskEdge(el: HTMLElement): MaskEdge {
  const lastChip = el.querySelector<HTMLElement>("a:last-of-type");
  const lastRight = lastChip ? lastChip.offsetLeft + lastChip.offsetWidth : 0;
  const hasLeft = el.scrollLeft > 4;
  const hasRight = lastRight > el.scrollLeft + el.clientWidth - 2;
  if (hasLeft && hasRight) return "both";
  if (hasLeft) return "left";
  if (hasRight) return "right";
  return "none";
}

function computeStripScrollLeft(
  navEl: HTMLElement,
  corridor: CorridorLine,
  pathname: string
): number | null {
  const activeEl = navEl.querySelector<HTMLElement>('[aria-current="page"]');
  if (!activeEl) return null;
  const activeIdx = CORRIDOR_STATIONS[corridor].findIndex(
    (st) => pathname === st.href || pathname.startsWith(`${st.href}/`)
  );
  if (
    activeIdx <= 0 ||
    activeEl.offsetLeft + activeEl.offsetWidth <= navEl.clientWidth - 16
  ) {
    return 0;
  }
  const chips = Array.from(navEl.querySelectorAll<HTMLElement>("a"));
  const activeRight = activeEl.offsetLeft + activeEl.offsetWidth;
  const availableWidth = Math.max(0, navEl.clientWidth - 28);
  let targetLeft = Math.max(0, activeEl.offsetLeft - 4);
  for (let k = 0; k <= activeIdx && k < chips.length; k += 1) {
    const startLeft = Math.max(0, chips[k].offsetLeft - 4);
    if (activeRight - startLeft <= availableWidth) {
      targetLeft = startLeft;
      break;
    }
  }
  const maxScroll = Math.max(0, navEl.scrollWidth - navEl.clientWidth);
  return Math.min(maxScroll, Math.max(0, targetLeft));
}

export function CorridorStationStrip() {
  const pathname = usePathname() ?? "";
  const { user, loading } = useAuth();
  const navRef = useRef<HTMLElement | null>(null);
  const [maskEdge, setMaskEdge] = useState<MaskEdge>("none");
  const corridor = resolveCorridor(pathname);
  const visibleCorridor =
    (Boolean(user) || loading) && isCorridorLine(corridor) ? corridor : null;

  const updateMask = useCallback((el: HTMLElement) => {
    setMaskEdge(computeMaskEdge(el));
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!visibleCorridor || !navRef.current) return;
    const navEl = navRef.current;
    const nextLeft = computeStripScrollLeft(navEl, visibleCorridor, pathname);
    if (nextLeft !== null) navEl.scrollLeft = nextLeft;
    updateMask(navEl);
  }, [visibleCorridor, pathname, updateMask]);

  if (!visibleCorridor) return null;

  const lineMeta = TRANSIT_LINES[visibleCorridor];
  const stations = CORRIDOR_STATIONS[visibleCorridor];

  return (
    <div className="border-b border-border bg-card md:bg-card/75 md:backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-3 py-1 sm:px-6 sm:py-1.5">
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-foreground">
          <span
            aria-hidden="true"
            className={cn("h-2 w-2 rounded-full", lineMeta.dotClass)}
          />
          <span>{lineMeta.code}</span>
          <span className="hidden sm:inline text-muted-foreground">· {lineMeta.label}</span>
        </span>
        <span aria-hidden="true" className="h-4 w-px shrink-0 bg-border" />
        <nav
          ref={navRef}
          onScroll={(e) => updateMask(e.currentTarget)}
          aria-label={`Stasiun jalur ${lineMeta.label}`}
          className={cn(
            "relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-0.5 pr-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden",
            MASK_CLASS_BY_EDGE[maskEdge]
          )}
        >
          {stations.map((st) => {
            const isCurrent =
              pathname === st.href || pathname.startsWith(`${st.href}/`);
            return (
              <Link
                key={st.href}
                href={st.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-xs",
                  isCurrent
                    ? cn("font-semibold", lineMeta.pillClass)
                    : "border-transparent text-muted-foreground hover:border-border hover:bg-overlay-hover hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10.5px] sm:text-[11px]",
                    isCurrent ? "opacity-95" : "text-foreground/75"
                  )}
                >
                  {st.code}
                </span>
                <span className="sm:hidden">{st.shortLabel}</span>
                <span className="hidden sm:inline">{st.label}</span>
              </Link>
            );
          })}
          {stations.length > 3 ? (
            <span aria-hidden="true" className="w-24 shrink-0 sm:hidden" />
          ) : null}
        </nav>
      </div>
    </div>
  );
}

export function MobileTabBar() {
  const pathname = usePathname() ?? "";
  const { user } = useAuth();
  const authenticated = Boolean(user);
  const items = authenticated ? WORKSPACE_NAV_MOBILE : PUBLIC_NAV;

  return (
    <nav
      aria-label="Navigasi bawah"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid border-t border-border bg-card md:hidden",
        items.length === 5 ? "grid-cols-5" : "grid-cols-3"
      )}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {items.map((item) => {
        const Icon: LucideIcon = item.icon;
        const active = isNavItemActive(pathname, authenticated, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-16 flex-col items-center justify-center gap-1 px-0.5 py-1.5 text-[10.5px] tracking-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-1 sm:text-[11px] sm:tracking-normal",
              active
                ? mobileActiveTextClass(item.line)
                : "font-medium text-muted-foreground hover:text-foreground"
            )}
          >
            <span
              className={cn(
                "relative flex h-7 w-11 items-center justify-center rounded-full border transition-colors duration-150",
                active
                  ? mobileActivePillClass(item.line)
                  : "border-transparent bg-transparent"
              )}
            >
              <Icon
                className={cn("h-4.5 w-4.5", !active && mobileInactiveIconClass(item.line))}
                aria-hidden="true"
              />
            </span>
            <span className="max-w-full truncate">{item.shortLabel}</span>
          </Link>
        );
      })}
    </nav>
  );
}
