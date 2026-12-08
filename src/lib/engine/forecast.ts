import type { SurplusDay } from "@/lib/data/types";
import { explain, type Explanation } from "./explain";
import { slClock } from "./time";

export const FORECAST_WEEKS = 8;
export const POYA_MULTIPLIER = 1.3;
export const RAIN_MULTIPLIER = 0.8;

export interface ForecastOptions {
  isPoya: boolean;
  isRainy: boolean;
}

export interface SurplusForecast {
  low: number;
  high: number;
  /** Adjusted average. */
  expected: number;
  /** Same-weekday evenings used. */
  sampleSize: number;
  method: Explanation;
}

/** Sri Lanka date "YYYY-MM-DD" → weekday, via noon UTC (no time-zone edge cases). */
function weekdayOf(date: string): number {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

/**
 * Expected surplus for `date`: the average of the same weekday over the past
 * 8 weeks ± 1 standard deviation, using ordinary days only (poya and rainy
 * days would skew the baseline), then ×1.3 for poya and ×0.8 for rain.
 */
export function forecastSurplus(
  history: SurplusDay[],
  date: Date | string,
  { isPoya, isRainy }: ForecastOptions,
): SurplusForecast {
  const target = typeof date === "string" && date.length === 10 ? date : slClock(date).date;
  const targetMs = new Date(`${target}T12:00:00Z`).getTime();
  const earliestMs = targetMs - FORECAST_WEEKS * 7 * 86_400_000;
  const weekday = weekdayOf(target);

  const samples = history
    .filter((day) => {
      const ms = new Date(`${day.date}T12:00:00Z`).getTime();
      return ms < targetMs && ms >= earliestMs && day.weekday === weekday && !day.isPoya && !day.isRainy;
    })
    .map((day) => day.portions);

  if (samples.length === 0) {
    return { low: 0, high: 0, expected: 0, sampleSize: 0, method: explain("engine.forecast.methodNoData") };
  }

  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  const sd = Math.sqrt(samples.reduce((a, b) => a + (b - mean) ** 2, 0) / samples.length);
  const multiplier = (isPoya ? POYA_MULTIPLIER : 1) * (isRainy ? RAIN_MULTIPLIER : 1);
  const vars = { count: samples.length, mean: Math.round(mean), sd: Math.round(sd) };
  const key = isPoya && isRainy
    ? "engine.forecast.methodPoyaRain"
    : isPoya
      ? "engine.forecast.methodPoya"
      : isRainy
        ? "engine.forecast.methodRain"
        : "engine.forecast.method";

  return {
    low: Math.max(0, Math.round((mean - sd) * multiplier)),
    high: Math.round((mean + sd) * multiplier),
    expected: Math.round(mean * multiplier),
    sampleSize: samples.length,
    method: explain(key, vars),
  };
}
