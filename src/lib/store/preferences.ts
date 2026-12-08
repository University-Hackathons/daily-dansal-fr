import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Locale } from "@/lib/i18n/types";

export type Theme = "light" | "dark";

export interface PreferencesState {
  language: Locale;
  largeText: boolean;
  highContrast: boolean;
  /** Hides images, charts and animations to save data on slow networks. */
  lowDataMode: boolean;
  /** null = follow the system "reduce motion" setting. */
  reducedMotion: boolean | null;
  theme: Theme;
  setLanguage: (language: Locale) => void;
  setLargeText: (on: boolean) => void;
  setHighContrast: (on: boolean) => void;
  setLowDataMode: (on: boolean) => void;
  setReducedMotion: (on: boolean) => void;
  setTheme: (theme: Theme) => void;
}

type PersistedPreferences = Pick<
  PreferencesState,
  "language" | "largeText" | "highContrast" | "lowDataMode" | "reducedMotion" | "theme"
>;

/** localStorage key. The no-flash script in the root layout reads it too. */
export const PREFERENCES_STORAGE_KEY = "dd-preferences";

export const DEFAULT_PREFERENCES: PersistedPreferences = {
  language: "en",
  largeText: false,
  highContrast: false,
  lowDataMode: false,
  reducedMotion: null,
  theme: "light",
};

/** Upgrades the version-0 shape ({ locale, textSize, contrast, theme }). */
export function migratePreferences(persisted: unknown, version: number): PersistedPreferences {
  const old = (persisted ?? {}) as Record<string, unknown>;
  if (version >= 1) return { ...DEFAULT_PREFERENCES, ...(old as Partial<PersistedPreferences>) };
  return {
    ...DEFAULT_PREFERENCES,
    language: (old.locale as Locale | undefined) ?? DEFAULT_PREFERENCES.language,
    largeText: old.textSize === "large",
    highContrast: old.contrast === "high",
    theme: old.theme === "dark" ? "dark" : "light",
  };
}

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      ...DEFAULT_PREFERENCES,
      setLanguage: (language) => set({ language }),
      setLargeText: (largeText) => set({ largeText }),
      setHighContrast: (highContrast) => set({ highContrast }),
      setLowDataMode: (lowDataMode) => set({ lowDataMode }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: PREFERENCES_STORAGE_KEY,
      version: 1,
      migrate: migratePreferences,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ language, largeText, highContrast, lowDataMode, reducedMotion, theme }) => ({
        language,
        largeText,
        highContrast,
        lowDataMode,
        reducedMotion,
        theme,
      }),
      // Rehydrated after mount by <PreferencesSync> so server and first client
      // render match.
      skipHydration: true,
    },
  ),
);

/**
 * Whether animations should be skipped: low-data mode, an explicit choice,
 * or (by default) the system setting. For event handlers; components use
 * the useReducedMotionPreference() hook.
 */
export function shouldReduceMotion(
  { lowDataMode, reducedMotion }: Pick<PreferencesState, "lowDataMode" | "reducedMotion">,
  systemPrefersReduced: boolean,
): boolean {
  return lowDataMode || (reducedMotion ?? systemPrefersReduced);
}
