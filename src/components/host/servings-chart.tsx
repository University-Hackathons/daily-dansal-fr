"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

export interface ServingsChartRow {
  label: string;
  servings: number;
  tonight: boolean;
}

/** Bars of servings per night. Loaded on demand (recharts is heavy, CLAUDE.md rule 9). */
export default function ServingsChart({ rows, seriesLabel }: { rows: ServingsChartRow[]; seriesLabel: string }) {
  const config = { servings: { label: seriesLabel, color: "var(--primary)" } } satisfies ChartConfig;
  return (
    <ChartContainer config={config} className="aspect-auto h-64 w-full md:h-72" aria-hidden>
      {/* Decorative: the same numbers are in a table for screen readers, so no keyboard layer. */}
      <BarChart accessibilityLayer={false} data={rows} margin={{ left: -16, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} interval="preserveStartEnd" />
        <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={40} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="servings" fill="var(--color-servings)" radius={4} isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  );
}
