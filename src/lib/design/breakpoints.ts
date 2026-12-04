/**
 * Layout breakpoints (match Tailwind's md / lg). Mobile-first:
 * mobile < 768px, tablet 768–1023px, desktop ≥ 1024px.
 */
export const BREAKPOINTS = { md: 768, lg: 1024 } as const;

export const MEDIA = {
  /** Tablet and up. */
  md: `(min-width: ${BREAKPOINTS.md}px)`,
  /** Desktop and up. */
  lg: `(min-width: ${BREAKPOINTS.lg}px)`,
} as const;

export type Breakpoint = "mobile" | "tablet" | "desktop";
