"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Palette } from "lucide-react";

import {
  MATERIAL_SEEDS,
  useMaterialYou,
} from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Dynamic Color seed switcher tailored to four curated Indonesian palettes.
 * Portaled cleanly outside the backdrop-filter header bar, implements WAI-ARIA APG
 * menu keyboard navigation, and avoids stale focus/hover states.
 */
export function PemilihWarna() {
  const { seed, setSeed } = useMaterialYou();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; right: number }>({
    top: 84,
    right: 24,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuCardRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingFocusRef = useRef<"active" | "first" | "last">("active");

  const menuId = useId();
  const headingId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setMenuPos({
      top: Math.round(rect.bottom + 10),
      right: Math.max(16, Math.round(window.innerWidth - rect.right)),
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    updatePosition();

    const targetIdx =
      pendingFocusRef.current === "last"
        ? MATERIAL_SEEDS.length - 1
        : pendingFocusRef.current === "first"
          ? 0
          : Math.max(
              0,
              MATERIAL_SEEDS.findIndex((item) => item.id === seed)
            );
    itemRefs.current[targetIdx]?.focus();

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !containerRef.current?.contains(target) &&
        !menuCardRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, seed, updatePosition]);

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      pendingFocusRef.current = "first";
      setOpen(true);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      pendingFocusRef.current = "last";
      setOpen(true);
    }
  }

  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const items = itemRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    if (items.length === 0) return;

    const currentIndex = items.findIndex(
      (el) => el === document.activeElement
    );

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(currentIndex + 1 + items.length) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === "Tab") {
      triggerRef.current?.focus();
      setOpen(false);
    }
  }

  const menuOverlay =
    mounted && open
      ? createPortal(
          <>
            <div
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-scrim/15 sm:hidden"
              onClick={() => setOpen(false)}
            />
            <div
              ref={menuCardRef}
              style={
                {
                  "--menu-top": `${menuPos.top}px`,
                  "--menu-right": `${menuPos.right}px`,
                } as React.CSSProperties
              }
              className="m3-frosted-card fixed inset-x-4 top-[calc(5.25rem+env(safe-area-inset-top))] z-50 mx-auto max-w-xs rounded-[24px] border border-outline-variant/75 p-2 text-on-surface sm:inset-x-auto sm:mx-0 sm:top-[var(--menu-top)] sm:right-[var(--menu-right)] sm:w-64 sm:max-w-none"
            >
              <p
                id={headingId}
                className="px-3 pb-1.5 pt-1 text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant"
              >
                Tema Warna
              </p>
              <div
                id={menuId}
                role="menu"
                aria-labelledby={headingId}
                onKeyDown={handleMenuKeyDown}
                className="flex flex-col gap-1"
              >
                {MATERIAL_SEEDS.map((item, idx) => {
                  const active = item.id === seed;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      tabIndex={-1}
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => {
                        setSeed(item.id);
                        setOpen(false);
                        triggerRef.current?.focus();
                      }}
                      className={cn(
                        "m3-segmented-item flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active
                          ? "bg-primary-container text-on-primary-container ring-1 ring-primary/25"
                          : "hover:bg-on-surface/[0.08]"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="relative flex h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-outline-variant"
                      >
                        <span
                          className="h-full w-1/2"
                          style={{ backgroundColor: item.swatchPrimary }}
                        />
                        <span
                          className="h-full w-1/2"
                          style={{ backgroundColor: item.swatchTertiary }}
                        />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="text-sm font-semibold leading-tight">
                          {item.label}
                        </span>
                        <span
                          className={cn(
                            "truncate text-xs",
                            active
                              ? "text-on-primary-container/90"
                              : "text-on-surface-variant"
                          )}
                        >
                          {item.deskripsi}
                        </span>
                      </span>
                      {active && (
                        <Check
                          className="h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </>,
          document.body
        )
      : null;

  return (
    <div ref={containerRef} className="relative">
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => {
          pendingFocusRef.current = "active";
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleTriggerKeyDown}
        aria-label="Pilih tema warna"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="menu"
        className={cn(
          open
            ? "bg-primary-container text-on-primary-container hover:bg-primary-container hover:text-on-primary-container"
            : "text-on-surface-variant [@media(hover:hover)]:hover:bg-primary-container/60 [@media(hover:hover)]:hover:text-on-primary-container"
        )}
      >
        <Palette className="h-[18px] w-[18px]" aria-hidden="true" />
      </Button>

      {menuOverlay}
    </div>
  );
}
