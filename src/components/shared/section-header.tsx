import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** Optional trailing control, e.g. a "See all" button. */
  action?: ReactNode;
  /** Heading level; defaults to h2. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  /** Extra classes for the heading itself, e.g. to keep a fixed visual size. */
  titleClassName?: string;
}

export function SectionHeader({
  title,
  description,
  action,
  as: Heading = "h2",
  id,
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      data-slot="section-header"
      className={cn("flex flex-wrap items-end justify-between gap-x-4 gap-y-2", className)}
    >
      <div className="min-w-0 flex-1 space-y-1">
        <Heading
          id={id}
          className={cn(
            "font-heading font-semibold tracking-tight text-foreground",
            Heading === "h1" && "text-3xl",
            Heading === "h2" && "text-2xl",
            Heading === "h3" && "text-lg",
            titleClassName,
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p className="max-w-prose text-base text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
