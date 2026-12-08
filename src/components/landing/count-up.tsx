"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

export interface CountUpProps {
  to: number;
  from?: number;
  /** Seconds. */
  duration?: number;
  className?: string;
}

/**
 * Counts from `from` to `to` once it scrolls into view. Renders the final
 * value on the server and when motion is reduced (settings, low-data mode or OS), and screen
 * readers always get the final value (the animated digits are aria-hidden).
 */
export function CountUp({ to, from = 0, duration = 1, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotionPreference();
  const value = useMotionValue(to);
  const text = useTransform(value, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView || reduceMotion || from === to) return;
    value.set(from);
    const controls = animate(value, to, { duration, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, reduceMotion, from, to, duration, value]);

  return (
    <span ref={ref} className={className}>
      <motion.span aria-hidden>{text}</motion.span>
      <span className="sr-only">{to.toLocaleString()}</span>
    </span>
  );
}
