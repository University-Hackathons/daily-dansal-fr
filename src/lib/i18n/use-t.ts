"use client";

import { useCallback } from "react";
import { usePreferences } from "@/lib/store/preferences";
import { translate, type TranslateVars } from "./translate";
import type { TranslationKey } from "./types";

/** Returns `t(key, vars?)` bound to the current locale. Client components only. */
export function useT() {
  const locale = usePreferences((s) => s.locale);
  return useCallback(
    (key: TranslationKey, vars?: TranslateVars) => translate(locale, key, vars),
    [locale],
  );
}
