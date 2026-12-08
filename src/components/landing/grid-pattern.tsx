import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export interface GridPatternProps extends ComponentProps<"svg"> {
  /** Cell size in px. */
  size?: number;
  /** Highlighted cells as [column, row] pairs. */
  squares?: [number, number][];
}

/** Thin SVG grid lines with a few filled cells. Decorative only. */
export function GridPattern({ size = 20, squares = [], className, ...props }: GridPatternProps) {
  const id = useId();
  return (
    <svg aria-hidden data-low-data-hide className={cn("absolute inset-0 size-full", className)} {...props}>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" x="-12" y="4">
          <path d={`M.5 ${size}V.5H${size}`} fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      <svg x="-12" y="4" className="overflow-visible">
        {squares.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            strokeWidth={0}
            width={size + 1}
            height={size + 1}
            x={x * size}
            y={y * size}
          />
        ))}
      </svg>
    </svg>
  );
}

/**
 * The faded grid in the top-right corner of a card. Fixed `squares` (not
 * random) so server and client render the same markup.
 */
export function CardGrid({ squares, size = 20 }: { squares: [number, number][]; size?: number }) {
  return (
    <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 size-full mask-[linear-gradient(white,transparent)]">
      <div className="absolute inset-0 bg-linear-to-r from-muted/40 to-muted-foreground/10 mask-[radial-gradient(farthest-side_at_top,white,transparent)]">
        <GridPattern
          size={size}
          squares={squares}
          className="fill-foreground/5 stroke-foreground/10"
        />
      </div>
    </div>
  );
}
