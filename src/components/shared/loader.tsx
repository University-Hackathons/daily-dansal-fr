"use client";

import { Spinner } from "@/components/ui/spinner";
import { useT } from "@/lib/i18n/use-t";

type LoaderProps = {
  size?: number;
  stroke?: number;
  /** Seconds per rotation. */
  speed?: number;
  /** Any CSS colour; defaults to the primary theme token. */
  color?: string;
  className?: string;
};

export function Loader({
  size = 40,
  stroke = 3,
  speed = 2,
  color = "var(--primary)",
  className,
}: LoaderProps) {
  const t = useT();
  return (
    <div className={className} role="status" aria-label={t("common.loading")}>
      <Spinner
        style={{ width: size, height: size, animationDuration: `${speed}s`, color }}
        strokeWidth={stroke}
        role="presentation"
        aria-label={undefined}
        aria-hidden="true"
      />
    </div>
  );
}

export default Loader;
