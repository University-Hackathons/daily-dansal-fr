"use client";

import { useEffect, useState } from "react";
import { demoMsAt, useClockStore } from "@/lib/store/clock-store";

type Resolution = "minute" | "second";

const step = (resolution: Resolution) => (resolution === "minute" ? 60_000 : 1_000);
const floorTo = (ms: number, resolution: Resolution) => Math.floor(ms / step(resolution)) * step(resolution);

/**
 * The demo time as a Date. Re-renders when it changes at the chosen
 * resolution (default: each demo minute), and at once on a jump, pause or reset.
 * Use this instead of `new Date()` in components.
 */
export function useDemoNow(resolution: Resolution = "minute"): Date {
  const baseMs = useClockStore((s) => s.baseMs);
  const anchorMs = useClockStore((s) => s.anchorMs);
  const running = useClockStore((s) => s.running);
  const [ms, setMs] = useState(() => floorTo(baseMs, resolution));

  useEffect(() => {
    const update = () => {
      const next = floorTo(demoMsAt({ baseMs, anchorMs, running }), resolution);
      setMs((prev) => (prev === next ? prev : next));
    };
    update();
    if (!running) return;
    const id = window.setInterval(update, 1_000);
    return () => window.clearInterval(id);
  }, [baseMs, anchorMs, running, resolution]);

  return new Date(ms);
}
