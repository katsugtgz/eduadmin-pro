# EduAdmin Pro Premium Design System

## 1. Atmosphere & Identity

EduAdmin Pro Premium uses an **AstryX-referenced Transit Map** design system:
restrained architectural surfaces, semantic CSS variable tokens, concentric
geometry, crisp dark-mode bezel elevation, and a canonical 4-line transit
system organizing Indonesian school administration workflows.

The 4 canonical transit lines:

| Line | Code | Role | Scope |
| --- | --- | --- | --- |
| **L1** | `OP` | Operasional | Daily attendance (`Absensi Harian`; live QR capture Post-MVP), offline sync, notifications |
| **L2** | `AK` | Akademik | `Peserta Didik`, `Rombongan Belajar`, `Tahun Ajaran`, `Kurikulum` |
| **L3** | `DK` | Dokumen & AI | `Penilaian`, `E-Raport`, `Cetak`, `Bank Soal`, `Perangkat Ajar`, `Permintaan AI` |
| **L4** | `TK` | Tata Kelola | `Profil Sekolah`, `Pengaturan Sekolah`, `Manajemen Akses`, `Impor/Ekspor`, `Arsip` |

## 2. Color & Token Cascade

Token values live in `src/app/globals.css`: `:root` defines light mode, `.dark`
defines dark mode, and `@theme inline` maps semantic tokens into Tailwind v4
utilities.

### Core Surface & Action Tokens

| Role | Token | Usage |
| --- | --- | --- |
| Surface/canvas | `--background` | Architectural map-paper canvas (`oklch(0.968 0.003 95)` / `#f5f4f2` light, `oklch(0.145 0.007 260)` / `#080a0d` dark) |
| Surface/card | `--card` | Crisp primary cards and panels (`oklch(1 0 0)` / `#ffffff` light, `oklch(0.22 0.008 260)` / `#181b1e` dark) |
| Surface/popover | `--popover` | Menus, tooltips, modals |
| Text/primary | `--foreground` | Primary headings and body copy |
| Text/muted | `--muted-foreground` | Secondary copy, station codes, metadata |
| Brand/primary | `--primary` | Primary buttons, transit interchange emblem |
| Accent/action | `--accent` | Signal Cobalt focus, active links, primary emphasis |
| Overlay/hover | `--overlay-hover` | Subtle translucent hover tint preserving underlying surface |
| Control/border | `--input` / `--border-control` | 3:1+ visible edges on inputs and interactive controls |

### Status Pairs (INV11)

Every semantic status (`--info`, `--success`, `--warning`, `--destructive`)
provides a paired strong fill (`--<status>` + `--<status>-foreground`) and a
muted pill fill (`--<status>-muted` + `--on-<status>-muted`). For warning text
and icons placed directly on neutral surfaces, use `--warning-text`.

### Transit Line Tokens

Each line (`ops`, `academic`, `docs`, `gov`) defines `--line-<id>`,
`--line-<id>-muted`, `--line-<id>-fg`, and `--line-<id>-border` calibrated for
legibility across light and dark modes.

## 3. Typography

- **Sans & Display**: `Figtree` (`--font-sans`, `--font-display`, weights
  400–800) with tight display tracking (`-0.028em`) and crisp leading (`1.06`).
- **Mono**: `Geist Mono` (`--font-mono`) for station codes (`OP-01`, `AK-01`,
  `DK-01`, `TK-01`), NISN/NIS numbers, telemetry, and version stamps.
- Tabular figures (`font-variant-numeric: tabular-nums`) are enabled globally.
- Coarse touch viewports (`pointer: coarse` below `1024px`) enforce a 16px body
  floor.
- UI copy uses Bahasa Indonesia following `docs/domain-glossary.md`.

## 4. Concentric Radii, Spacing & Layout

- `--radius-inner`: `0.375rem` (6px) — inner badges, icon pills
- `--radius-element`: `0.5rem` (8px) — buttons, inputs, nav items
- `--radius-container`: `0.75rem` (12px) — operational cards, tables, panels
- `--radius-page`: `1rem` (16px) — hero spreads, page headers, modals
- Max content width: `max-w-6xl`; shell gutters: `px-4 sm:px-6`.
- Minimum target size: `44px × 44px` (`min-h-11 min-w-11`) for shared non-link `Button` and icon controls, and `44px` minimum height (`h-11` / `min-h-11`) for shared `Input` and primary navigation links; legacy inline form controls (`h-9` / `h-10`) in older modules migrate progressively.

## 5. Elevation & Surface Strategy

- **Light mode**: crisp hairline borders (`--border`) paired with quiet ambient
  elevation (`--shadow-low`, `--shadow-med`, `--shadow-high`).
- **Dark mode**: deepened drops paired with a 1px white inset rim bezel
  (`inset 0 0 0 1px oklch(1 0 0 / 8%..15%)`) so elevated surfaces separate
  cleanly against dark obsidian backgrounds.
- Static containers (`KPI cards`, `FAQ cards`, `onboarding step cards`) never
  use deceptive hover-lift animations; `.t-lift` is reserved for interactive links
  and clickable cards.

## 6. Motion & Accessibility

- Snappy AstryX timing (`150–160ms` micro interactions, `320ms` reveals with
  `cubic-bezier(0.2, 0.8, 0.2, 1)`).
- `prefers-reduced-motion: reduce` disables transitions and animations.
- Single `h1` per page, semantic landmarks, skip link `#konten-utama`, and
  unchanged `@page` / `@media print` A4 rules in `src/app/globals.css`.
