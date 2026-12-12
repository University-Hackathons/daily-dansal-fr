"use client";

import { useCallback, useMemo } from "react";
import { useT } from "@/lib/i18n/use-t";

export const MONTH_KEYS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] as const;

/**
 * Short, translated date labels from "YYYY-MM-DD" / "YYYY-MM" strings
 * (Sri Lanka dates, so no time-zone shifts): "7 Dec", "Dec 2026".
 */
export function useDateLabels() {
  const t = useT();
  const monthName = useCallback((index: number) => t(`gamification.months.${MONTH_KEYS[index]}`), [t]);
  return useMemo(
    () => ({
      monthName,
      /** "7 Dec" */
      day: (date: string) => `${Number(date.slice(8, 10))} ${monthName(Number(date.slice(5, 7)) - 1)}`,
      /** "Dec 2026" */
      month: (month: string) => `${monthName(Number(month.slice(5, 7)) - 1)} ${month.slice(0, 4)}`,
    }),
    [monthName],
  );
}
