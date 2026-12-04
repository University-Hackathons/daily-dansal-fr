"use client";

import { useEffect } from "react";
import { usePreferences, type PreferencesState } from "@/lib/store/preferences";

function applyToDocument({ locale, textSize, contrast, theme }: PreferencesState) {
  const root = document.documentElement;
  root.lang = locale;
  if (textSize === "large") root.dataset.text = "large";
  else delete root.dataset.text;
  if (contrast === "high") root.dataset.contrast = "high";
  else delete root.dataset.contrast;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

/**
 * Loads saved preferences from localStorage after mount, then mirrors them onto
 * <html> (lang, data-text, data-contrast, .dark). Renders nothing.
 */
export function PreferencesSync() {
  useEffect(() => {
    const unsubscribe = usePreferences.subscribe(applyToDocument);
    void Promise.resolve(usePreferences.persist.rehydrate()).then(() =>
      applyToDocument(usePreferences.getState()),
    );
    return unsubscribe;
  }, []);

  return null;
}
