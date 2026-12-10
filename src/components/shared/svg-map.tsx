"use client";

import { MapPinIcon } from "lucide-react";
import type { GridPoint } from "@/lib/data/types";
import { KM_PER_GRID_UNIT, gridDistance } from "@/lib/engine/matching";
import { routeLengthKm } from "@/lib/engine/volunteer";
import { useT } from "@/lib/i18n/use-t";
import { usePreferences } from "@/lib/store/preferences";
import { cn } from "@/lib/utils";

export interface SvgMapPlace {
  location: GridPoint;
  label: string;
}

export type SvgMapProps =
  | {
      /** Trip mode: donor → Point, with the volunteer's usual route dashed. */
      donor: SvgMapPlace;
      point: SvgMapPlace;
      route?: GridPoint[];
      routeEnds?: never;
      className?: string;
    }
  | {
      /** Route mode: the volunteer's usual route, drawn solid, start and end labelled. */
      donor?: never;
      point?: never;
      route: GridPoint[];
      routeEnds: { start: string; end: string };
      className?: string;
    };

const PAD = 12;
const MIN_SPAN = 32;
const ASPECT = 4 / 3;

/**
 * 4:3 viewBox around the donor and the Point (0–100 grid), padded and at
 * least MIN_SPAN wide. The volunteer's route runs off the edges.
 */
export function frame(points: GridPoint[]) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  let w = Math.max(MIN_SPAN, maxX - minX + PAD * 2);
  let h = maxY - minY + PAD * 2;
  if (w / h < ASPECT) w = h * ASPECT;
  else h = w / ASPECT;
  return { x: (minX + maxX) / 2 - w / 2, y: (minY + maxY) / 2 - h / 2, w, h };
}

/**
 * Lightweight map (no tiles, CLAUDE.md rule 9): donor → Point on the
 * corridor's 0–100 grid (north up), scaled to its container. In low-data
 * mode it becomes a one-line text summary.
 */
export function SvgMap({ donor, point, route = [], routeEnds, className }: SvgMapProps) {
  const t = useT();
  const lowData = usePreferences((s) => s.lowDataMode);
  const trip = donor && point ? { donor, point } : null;
  const routeKm = routeLengthKm(route).toFixed(1);
  const km = trip
    ? (gridDistance(trip.donor.location, trip.point.location) * KM_PER_GRID_UNIT).toFixed(1)
    : routeKm;
  const summary = trip
    ? t("map.summary", { from: trip.donor.label, to: trip.point.label, km })
    : t("map.routeSummary", { from: routeEnds?.start ?? "", to: routeEnds?.end ?? "", km });

  if (lowData) {
    return (
      <p className={cn("flex items-start gap-2 rounded-xl bg-muted p-4 text-sm", className)}>
        <MapPinIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
        {summary}
      </p>
    );
  }

  const box = frame(trip ? [trip.donor.location, trip.point.location] : route);
  // Stroke widths and marker sizes in grid units, relative to the frame.
  const unit = box.w / 100;
  const line = (pts: GridPoint[]) => pts.map((p) => `${p.x},${p.y}`).join(" ");
  const places = trip
    ? [
        { place: trip.donor, tone: "fill-primary" },
        { place: trip.point, tone: "fill-success" },
      ]
    : route.length > 0 && routeEnds
      ? [
          { place: { location: route[0], label: routeEnds.start }, tone: "fill-primary" },
          { place: { location: route[route.length - 1], label: routeEnds.end }, tone: "fill-success" },
        ]
      : [];
  const pct = (p: GridPoint) => ({ left: ((p.x - box.x) / box.w) * 100, top: ((p.y - box.y) / box.h) * 100 });

  return (
    <figure className={cn("overflow-hidden rounded-xl bg-muted/40 ring-1 ring-foreground/10", className)}>
      <div className="relative">
        <svg
          viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
          role="img"
          aria-label={summary}
          className="block aspect-[4/3] w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <pattern id="dd-grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M5 0H0V5" fill="none" className="stroke-foreground/10" strokeWidth={0.4 * unit} />
            </pattern>
          </defs>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="url(#dd-grid)" />
          {route.length > 1 ? (
            <polyline
              points={line(route)}
              fill="none"
              className={trip ? "stroke-muted-foreground" : "stroke-primary"}
              strokeWidth={(trip ? 1.2 : 2.4) * unit}
              strokeDasharray={trip ? `${3 * unit} ${2.5 * unit}` : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          {trip ? (
            <line
              x1={trip.donor.location.x}
              y1={trip.donor.location.y}
              x2={trip.point.location.x}
              y2={trip.point.location.y}
              className="stroke-primary"
              strokeWidth={2.4 * unit}
              strokeLinecap="round"
            />
          ) : null}
          {places.map(({ place, tone }) => (
            <circle
              key={place.label}
              cx={place.location.x}
              cy={place.location.y}
              r={3.6 * unit}
              className={cn(tone, "stroke-background")}
              strokeWidth={1.2 * unit}
            />
          ))}
        </svg>
        {/* Labels in HTML so they stay readable at any map size. */}
        {places.map(({ place }) => {
          const { left, top } = pct(place.location);
          const flip = left > 55;
          return (
            <span
              key={place.label}
              aria-hidden
              className={cn(
                "absolute max-w-[45%] -translate-y-1/2 truncate rounded bg-background/85 px-1.5 py-0.5 text-xs font-medium whitespace-nowrap",
                flip ? "-translate-x-[calc(100%+0.875rem)]" : "translate-x-3.5",
              )}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              {place.label}
            </span>
          );
        })}
      </div>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 px-3 py-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-0.5 w-4 rounded bg-primary" />
          {trip ? t("map.trip", { km }) : t("map.routeLength", { km })}
        </span>
        {trip && route.length > 1 ? (
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="w-4 border-t-2 border-dashed border-muted-foreground" />
            {t("map.route")}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
