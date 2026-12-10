"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

const PIECES = 28;
const TONES = ["bg-primary", "bg-success", "bg-warning", "bg-chart-2", "bg-chart-4"];

/**
 * A short burst of confetti after "Accept & serve". Renders nothing when
 * motion is reduced (settings, low-data mode or the OS). Decorative only.
 */
export function Confetti({ burst }: { burst: number }) {
  const reduce = useReducedMotionPreference();
  if (reduce || burst === 0) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {Array.from({ length: PIECES }, (_, i) => {
        // Deterministic spread so renders are pure.
        const x = ((i * 37) % 100) - 50;
        const delay = (i % 7) * 0.04;
        const rotate = ((i * 53) % 360) - 180;
        return (
          <motion.span
            key={`${burst}-${i}`}
            className={`absolute top-1/3 left-1/2 block h-2.5 w-1.5 rounded-sm ${TONES[i % TONES.length]}`}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: `${x}vw`, y: `${40 + ((i * 17) % 40)}vh`, opacity: 0, rotate }}
            transition={{ duration: 1.6, delay, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
