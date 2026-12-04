"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export type MaterialSeed = "zamrud" | "terakota" | "nilakandi" | "soga";

export const MATERIAL_SEEDS: readonly {
  readonly id: MaterialSeed;
  readonly label: string;
  readonly deskripsi: string;
  readonly swatchPrimary: string;
  readonly swatchTertiary: string;
}[] = [
  {
    id: "zamrud",
    label: "Zamrud",
    deskripsi: "Hijau botani & oker",
    swatchPrimary: "oklch(0.45 0.125 158)",
    swatchTertiary: "oklch(0.55 0.14 44)",
  },
  {
    id: "terakota",
    label: "Terakota",
    deskripsi: "Bumi hangat & zaitun",
    swatchPrimary: "oklch(0.51 0.15 36)",
    swatchTertiary: "oklch(0.48 0.115 142)",
  },
  {
    id: "nilakandi",
    label: "Nilakandi",
    deskripsi: "Indigo akademik & madu",
    swatchPrimary: "oklch(0.47 0.145 252)",
    swatchTertiary: "oklch(0.56 0.135 66)",
  },
  {
    id: "soga",
    label: "Soga Batik",
    deskripsi: "Perunggu soga & giok",
    swatchPrimary: "oklch(0.49 0.12 62)",
    swatchTertiary: "oklch(0.47 0.12 162)",
  },
] as const;

const SEED_STORAGE_KEY = "eapp_color_seed";
const VALID_SEEDS = new Set<MaterialSeed>([
  "zamrud",
  "terakota",
  "nilakandi",
  "soga",
]);

type MaterialYouContextValue = {
  seed: MaterialSeed;
  setSeed: (next: MaterialSeed) => void;
};

const MaterialYouContext = React.createContext<MaterialYouContextValue>({
  seed: "zamrud",
  setSeed: () => {},
});

export function useMaterialYou(): MaterialYouContextValue {
  return React.useContext(MaterialYouContext);
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const [seed, setSeedState] = React.useState<MaterialSeed>("zamrud");

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SEED_STORAGE_KEY);
      if (saved && VALID_SEEDS.has(saved as MaterialSeed)) {
        const nextSeed = saved as MaterialSeed;
        setSeedState(nextSeed);
        document.documentElement.dataset.seed = nextSeed;
      } else {
        document.documentElement.dataset.seed = "zamrud";
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, []);

  const setSeed = React.useCallback((next: MaterialSeed) => {
    setSeedState(next);
    document.documentElement.dataset.seed = next;
    try {
      window.localStorage.setItem(SEED_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const value = React.useMemo(() => ({ seed, setSeed }), [seed, setSeed]);

  return (
    <NextThemesProvider {...props}>
      <MaterialYouContext.Provider value={value}>
        {children}
      </MaterialYouContext.Provider>
    </NextThemesProvider>
  );
}
