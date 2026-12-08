"use client";

import { useEffect } from "react";
import { usePreferences, type PreferencesState } from "@/lib/store/preferences";
import { useSession } from "@/lib/store/session";

/**
 * Mirrors settings onto <html> so plain CSS can react to them:
 * data-text="large", data-contrast="high", data-low-data="on",
 * data-motion="reduced" | "full" (absent = follow the system), and .dark.
 * <html lang> is kept in step by LanguageProvider.
 */
export function applyPreferencesToDocument(
  { largeText, highContrast, lowDataMode, reducedMotion, theme }: PreferencesState,
  root: HTMLElement = document.documentElement,
) {
  const set = (name: string, value: string | null) => {
    if (value === null) delete root.dataset[name];
    else root.dataset[name] = value;
  };
  set("text", largeText ? "large" : null);
  set("contrast", highContrast ? "high" : null);
  set("lowData", lowDataMode ? "on" : null);
  set("motion", reducedMotion === null ? null : reducedMotion ? "reduced" : "full");
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

/**
 * Loads saved preferences (and the demo session) from localStorage after
 * mount, then keeps <html> in sync with them. Renders nothing.
 */
export function PreferencesSync() {
  useEffect(() => {
    const apply = (state: PreferencesState) => applyPreferencesToDocument(state);
    const unsubscribe = usePreferences.subscribe(apply);
    void Promise.resolve(usePreferences.persist.rehydrate()).then(() =>
      apply(usePreferences.getState()),
    );
    // The demo session (login/register) is also loaded after mount.
    void useSession.persist.rehydrate();
    return unsubscribe;
  }, []);

  return null;
}
