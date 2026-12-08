"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { usePreferences } from "@/lib/store/preferences";
import { translate, type TranslateVars } from "./translate";
import type { Locale, TranslationKey } from "./types";

export type TFunction = (key: TranslationKey, vars?: TranslateVars) => string;

interface LanguageContextValue {
  language: Locale;
  setLanguage: (language: Locale) => void;
  t: TFunction;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Provides the current language and a typed `t()`. The language itself is a
 * saved preference (settings store → localStorage); this keeps <html lang>
 * in step so screen readers and fonts switch with it.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = usePreferences((s) => s.language);
  const setLanguage = usePreferences((s) => s.setLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback<TFunction>((key, vars) => translate(language, key, vars), [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Current language and setter. Works outside the provider too (tests). */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  const language = usePreferences((s) => s.language);
  const setLanguage = usePreferences((s) => s.setLanguage);
  const t = useCallback<TFunction>((key, vars) => translate(language, key, vars), [language]);
  return context ?? { language, setLanguage, t };
}
