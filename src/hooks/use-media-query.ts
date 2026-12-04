"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MEDIA, type Breakpoint } from "@/lib/design/breakpoints";

/**
 * Subscribe to a CSS media query. Returns false during SSR and the first
 * client render (mobile-first), then the real value.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Current layout breakpoint: "mobile" | "tablet" | "desktop". */
export function useBreakpoint(): Breakpoint {
  const isTablet = useMediaQuery(MEDIA.md);
  const isDesktop = useMediaQuery(MEDIA.lg);
  return isDesktop ? "desktop" : isTablet ? "tablet" : "mobile";
}
