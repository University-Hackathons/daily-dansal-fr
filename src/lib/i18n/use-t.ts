"use client";

import { useLanguage, type TFunction } from "./language-provider";

/** Returns a typed `t(key, vars?)` bound to the current language. Client components only. */
export function useT(): TFunction {
  return useLanguage().t;
}
