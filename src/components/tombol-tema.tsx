"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

export function TombolTema() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-pressed={mounted ? isDark : undefined}
      aria-label="Mode gelap"
      className="text-on-surface-variant [@media(hover:hover)]:hover:bg-primary-container/60 [@media(hover:hover)]:hover:text-on-primary-container"
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
      <Moon className="block h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
    </Button>
  );
}
