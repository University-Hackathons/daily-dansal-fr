import { SoupIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** The Daily Dansal logo tile. Decorative: always pair it with the app name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      data-slot="brand-mark"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground",
        className,
      )}
    >
      <SoupIcon className="size-5" />
    </span>
  );
}
