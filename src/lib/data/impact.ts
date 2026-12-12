// Synthetic data for prototype — not real people

/** One host-confirmed rescue before the demo evening (meals only, never who ate). */
export interface PastRescue {
  /** Sri Lanka date "YYYY-MM-DD". */
  date: string;
  pointId: string;
  meals: number;
}

/**
 * Host-confirmed rescues before the demo evening, per donor, oldest first.
 * Sunrise Bakery's demo week (7–10 Dec) matches BADGE_SEED["d-sunrise"], so
 * tonight's rescue makes 5 days and earns Zero-Waste Week.
 */
export const DONOR_PAST_RESCUES: Record<string, PastRescue[]> = {
  "d-sunrise": [
    { date: "2026-11-02", pointId: "p-st-annes", meals: 16 },
    { date: "2026-11-04", pointId: "p-st-annes", meals: 14 },
    { date: "2026-11-06", pointId: "p-sri-bodhi", meals: 20 },
    { date: "2026-11-10", pointId: "p-st-annes", meals: 12 },
    { date: "2026-11-12", pointId: "p-st-annes", meals: 9 },
    { date: "2026-11-17", pointId: "p-st-annes", meals: 18 },
    { date: "2026-11-19", pointId: "p-sri-bodhi", meals: 15 },
    { date: "2026-11-20", pointId: "p-st-annes", meals: 22 },
    { date: "2026-11-24", pointId: "p-st-annes", meals: 17 },
    { date: "2026-11-27", pointId: "p-st-annes", meals: 19 },
    { date: "2026-12-01", pointId: "p-st-annes", meals: 21 },
    { date: "2026-12-03", pointId: "p-sri-bodhi", meals: 16 },
    { date: "2026-12-04", pointId: "p-st-annes", meals: 24 },
    { date: "2026-12-07", pointId: "p-st-annes", meals: 18 },
    { date: "2026-12-08", pointId: "p-st-annes", meals: 13 },
    { date: "2026-12-09", pointId: "p-sri-bodhi", meals: 20 },
    { date: "2026-12-10", pointId: "p-st-annes", meals: 17 },
  ],
};

/**
 * Donors who chose to appear on the Zero-Waste Wall, with their host-confirmed
 * meals this month before the demo evening. Sunrise Bakery starts opted out:
 * Ruwan decides on /donor/impact.
 */
export const ZERO_WASTE_WALL_SEED: { donorId: string; mealsThisMonth: number }[] = [
  { donorId: "d-lagoon", mealsThisMonth: 186 },
  { donorId: "d-campus", mealsThisMonth: 241 },
  { donorId: "d-seabreeze", mealsThisMonth: 132 },
];

/** The whole corridor this month, before the demo evening ("This month here"). */
export const COMMUNITY_MONTH_SEED = {
  /** Host-confirmed rescues. */
  rescues: 128,
  /** Host-confirmed meals (all areas, including those without a neighbourhood goal). */
  meals: 2415,
  /** Dansal Points that served at least one rescue this month. */
  activePointIds: ["p-st-annes", "p-sri-bodhi", "p-masjid-kitchen"],
} as const;
