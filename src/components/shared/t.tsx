"use client";

import { useT } from "@/lib/i18n/use-t";
import type { TranslateVars } from "@/lib/i18n/translate";
import type { TranslationKey } from "@/lib/i18n/types";

/** Renders a translated string. Lets server components show localised text. */
export function T({ k, vars }: { k: TranslationKey; vars?: TranslateVars }) {
  const t = useT();
  return <>{t(k, vars)}</>;
}
