"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { shouldReduceMotion, usePreferences } from "@/lib/store/preferences";

/** True when animations should be skipped (settings, low-data mode or the OS). */
export function useReducedMotionPreference(): boolean {
  const lowDataMode = usePreferences((s) => s.lowDataMode);
  const reducedMotion = usePreferences((s) => s.reducedMotion);
  const system = useMediaQuery("(prefers-reduced-motion: reduce)");
  return shouldReduceMotion({ lowDataMode, reducedMotion }, system);
}
