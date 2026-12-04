import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Locale } from "@/lib/i18n/types";

export type TextSize = "normal" | "large";
export type Contrast = "normal" | "high";
export type Theme = "light" | "dark";

export interface PreferencesState {
  locale: Locale;
  textSize: TextSize;
  contrast: Contrast;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTextSize: (textSize: TextSize) => void;
  setContrast: (contrast: Contrast) => void;
  setTheme: (theme: Theme) => void;
}

/** localStorage key. The no-flash script in the root layout reads it too. */
export const PREFERENCES_STORAGE_KEY = "dd-preferences";

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      locale: "en",
      textSize: "normal",
      contrast: "normal",
      theme: "light",
      setLocale: (locale) => set({ locale }),
      setTextSize: (textSize) => set({ textSize }),
      setContrast: (contrast) => set({ contrast }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: PREFERENCES_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ locale, textSize, contrast, theme }) => ({
        locale,
        textSize,
        contrast,
        theme,
      }),
      // Rehydrated after mount by <PreferencesSync> so server and first client
      // render match.
      skipHydration: true,
    },
  ),
);
