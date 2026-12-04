# EduAdmin Pro Premium Design System

## 1. Atmosphere & Identity

EduAdmin Pro Premium applies **Android 17 / Material 3 Expressive (Material You)**
principles tailored for an Indonesian school operations desk: calm,
high-clarity, warm-botanical tonal layering, borderless container hierarchy,
tactile pill and segmented-list geometry, frosted translucent navigation bars,
and physics-based spring motion.

## 2. Color & Material You Seeds

### Tonal Architecture

All tokens are defined in OKLCH inside `src/app/globals.css` across `:root`,
`.dark`, `[data-seed]`, and `@theme inline`.

- **Surface Ladder**: `--surface`, `--surface-dim`, `--surface-bright`,
  `--surface-container-lowest`, `--surface-container-low`,
  `--surface-container`, `--surface-container-high`,
  `--surface-container-highest`, and `--surface-elevated` (lifts from white in
  light mode to `surface-container-high` in dark mode so nested cards stay
  elevated in both modes).
- **On-Surface & Outlines**: `--on-surface`, `--on-surface-variant`,
  `--outline`, `--outline-variant`, `--inverse-surface`, `--inverse-on-surface`,
  `--inverse-primary`, `--scrim`.
- **Chromatic & Tonal Container Pairs**:
  - Primary: `--primary`, `--primary-foreground`, `--primary-container`,
    `--on-primary-container`
  - Secondary: `--secondary`, `--secondary-foreground`,
    `--secondary-container`, `--on-secondary-container`
  - Tertiary: `--tertiary`, `--on-tertiary`, `--tertiary-container`,
    `--on-tertiary-container`
  - Semantic containers (fixed across decorative seeds): `--success-container` /
    `--on-success-container`, `--warning-container` / `--on-warning-container`,
    `--error-container` / `--on-error-container`, `--info` /
    `--info-container` / `--on-info-container`
- **Legacy Shadcn / App Compatibility**: `--background`, `--foreground`,
  `--card`, `--popover`, `--muted`, `--accent`, `--border`, `--input`, `--ring`
  map directly to the M3 surface and role ladder.

### Dynamic Color Seeds (`data-seed` via `PemilihWarna`)

- `zamrud` (default): Indonesian botanical jade primary + warm terracotta-ochre
  tertiary
- `terakota`: Warm laterite earth primary + botanical olive tertiary
- `nilakandi`: Scholarly academic indigo primary + honey amber tertiary
- `soga`: Batik bronze-sienna primary + emerald tertiary

## 3. Shape Scale, Frosted Layers & Segmented Lists

- **Expressive Radii**: `rounded-[32px]` hero sheets, `rounded-[28px]` bento and
  modal sheets, `rounded-[24px]` workspace cards, `rounded-[14px]` inputs, and
  `rounded-full` pills for buttons, badges, and navigation bars.
- **Corner Morphing**: Pill buttons morph toward `active:rounded-[14px]` on
  press; `.m3-segmented-item` interactive rows connect with `28px` outer
  corners, `6px` inner corners, and morph to `18px` on hover/focus;
  `.m3-segmented-static` provides the same grouped geometry for read-only lists
  without false hover affordances.
- **Android 17 Frosted Glass**: `.m3-frosted-bar` (sticky top app bar and
  floating 4-tab mobile dock) and `.m3-frosted-card` (menus and dialogs) combine
  high-clarity tonal fills, `backdrop-filter: blur(...) saturate(...)`, and edge
  fade scrims so scrolled content never ghosts through navigation labels.

## 4. Typography

- **Display**: `Bricolage Grotesque` (`--font-display` -> `--font-bricolage`) for
  headings and operational metrics, with per-scale leading/tracking.
- **Body**: `Plus Jakarta Sans` (`--font-sans` -> `--font-jakarta`) with
  `tabular-nums`, and minimum `12px` across chips and eyebrows.
- **Mono**: `Geist Mono` (`--font-mono` -> `--font-geist-mono`) reserved strictly
  for numeric indices and NIS/NISN data.
- **Domain Language**: Canonical Bahasa Indonesia per `docs/domain-glossary.md`.

## 5. Motion & Physics Springs

- `--spring-spatial-fast` / `--spring-spatial-default`: CSS `linear()`
  damped springs for corner morphs, card lifts (`.t-lift`), and progressive CSS
  reveals (`.t-rise`, `.t-stagger-line`, visible at `opacity: 1` on SSR).
- `--spring-effects-fast`: critically damped `cubic-bezier(0.2, 0, 0, 1)` for
  opacity and tonal color transitions.
- `@media (prefers-reduced-motion: reduce)` suppresses transforms, animations,
  and transitions while preserving immediate visibility.

## 6. Accessibility & Print

- Skip link (`Langsung ke konten` → `#konten-utama` with `tabIndex={-1}`),
  `<html lang="id" dir="ltr">`, synchronous pre-hydration seed script,
  WAI-ARIA APG keyboard menu navigation in `PemilihWarna`, persistent
  underlines on inline links, WCAG 1.4.11 outlines on outline buttons, and
  minimum `44×44px` tap targets (`min-h-11 min-w-11`) across interactive
  controls.
- Print CSS (`@page { size: A4; margin: 12mm; }` and `@media print`) suppresses
  navigation chrome for E-Raport printing.
