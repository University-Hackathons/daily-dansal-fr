import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface StickyActionBarProps {
  /** Primary (and optional secondary) actions. Put the primary action last. */
  children: ReactNode;
  className?: string;
}

/**
 * Page-level primary actions (CLAUDE.md "Primary actions").
 * Mobile: sticks to the bottom of the screen, above the BottomNav (AppShell
 * sets --bottom-nav-offset), with full-width buttons. Place it as the last
 * child of a PageContainer. Tablet/desktop: an ordinary inline row, right-aligned.
 */
export function StickyActionBar({ children, className }: StickyActionBarProps) {
  return (
    <div
      data-slot="sticky-action-bar"
      className={cn(
        "sticky bottom-(--bottom-nav-offset,0px) z-30 -mx-4 flex sm:-mx-6 sm:px-6 flex-col-reverse gap-2 border-t border-border bg-background/95 px-4 pt-3 pb-3 backdrop-blur supports-backdrop-filter:bg-background/80 *:w-full",
        "md:static md:mx-0 md:flex-row md:justify-end md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none md:*:w-auto",
        className,
      )}
    >
      {children}
    </div>
  );
}
