"use client";

import type { ReactNode } from "react";
import { SectionHeader } from "@/components/shared/section-header";
import { useInAppShell, usePageHeadingLevel } from "./heading-level";
import { cn } from "@/lib/utils";

const WIDTHS = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

export interface PageContainerProps {
  /** Page heading: the h1, unless AppShell's TopBar already holds it (then h2). */
  title?: ReactNode;
  /** Override the heading level from PageHeadingLevel. */
  titleAs?: "h1" | "h2";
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
  titleAs,
  width = "default",
  className,
  children,
}: PageContainerProps) {
  const level = usePageHeadingLevel();
  const inAppShell = useInAppShell();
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
          as={titleAs ?? level}
          titleClassName={inAppShell ? "text-2xl" : undefined}
          description={description}
          action={actions}
        />
      ) : null}
      {children}
    </div>
  );
}
