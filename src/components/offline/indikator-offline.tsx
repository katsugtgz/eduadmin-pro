"use client";

import { useSyncExternalStore } from "react";
import { Cloud, CloudOff } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Mode Offline (#21) — compact online/offline badge using AstryX INV11
 * paired status colors.
 */
function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

function getServerSnapshot() {
  return true;
}

export function IndikatorOffline({ className }: { className?: string }) {
  const online = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const sedangOffline = online === false;
  const Ikon = sedangOffline ? CloudOff : Cloud;

  return (
    <output
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        sedangOffline
          ? "border-warning/30 bg-warning-muted text-on-warning-muted"
          : "border-success/25 bg-success-muted text-on-success-muted",
        className
      )}
    >
      <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
      {sedangOffline ? "Mode Offline" : "Online"}
    </output>
  );
}
