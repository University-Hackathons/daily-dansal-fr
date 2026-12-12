"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

export interface MealsWeekRow {
  label: string;
  meals: number;
}

/** Bars of host-confirmed meals per week. Loaded on demand (recharts is heavy, CLAUDE.md rule 9). */
export default function MealsWeekChart({ rows, seriesLabel }: { rows: MealsWeekRow[]; seriesLabel: string }) {
  const config = { meals: { label: seriesLabel, color: "var(--primary)" } } satisfies ChartConfig;
  return (
    <ChartContainer config={config} className="aspect-auto h-60 w-full" aria-hidden>
      {/* Decorative: the same numbers are in a table for screen readers, so no keyboard layer. */}
      <BarChart accessibilityLayer={false} data={rows} margin={{ left: -16, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} interval={0} fontSize={12} />
        <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={40} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="meals" fill="var(--color-meals)" radius={4} isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  );
}
