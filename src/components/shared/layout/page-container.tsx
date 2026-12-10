import type { ReactNode } from "react";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/lib/utils";

const WIDTHS = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

export interface PageContainerProps {
  /** Page heading (h2: the TopBar holds the h1 on tablet/desktop). */
  title?: ReactNode;
  description?: ReactNode;
  /** Trailing control next to the heading, e.g. a primary button. */
  actions?: ReactNode;
  width?: keyof typeof WIDTHS;
  className?: string;
  children: ReactNode;
}

/**
 * Centres page content at a readable width with the standard gutters
 * (px-4 sm:px-6 lg:px-8). AppShell adds only vertical padding.
 */
export function PageContainer({
  title,
  description,
  actions,
  width = "default",
  className,
  children,
}: PageContainerProps) {
  return (
    <div
      data-slot="page-container"
      className={cn(
        // md:pb-16 lets the last row scroll clear of the floating demo clock (bottom-right).
        "mx-auto flex w-full flex-col gap-6 px-4 sm:px-6 md:pb-16 lg:px-8",
        WIDTHS[width],
        className,
      )}
    >
      {title ? (
        <SectionHeader
          title={title}
          description={description}
          action={actions}
        />
      ) : null}
      {children}
    </div>
  );
}
