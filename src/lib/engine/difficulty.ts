import type { DonorHistory, Listing } from "@/lib/data/types";
import { explain, type Explanation } from "./explain";

export type Difficulty = "easy" | "moderate" | "heavy" | "new_donor";

export const NEW_DONOR_RESCUES = 3;

export interface DifficultyPrediction {
  level: Difficulty;
  reasons: Explanation[];
}

/**
 * How hard this pickup is likely to be, so the right volunteer is offered it.
 * new_donor (fewer than 3 past rescues) wins over everything else, because
 * the first handovers need someone experienced.
 */
export function predictDifficulty(
  listing: Pick<Listing, "portions" | "storage">,
  history: DonorHistory,
): DifficultyPrediction {
  if (history.completedRescues < NEW_DONOR_RESCUES) {
    return {
      level: "new_donor",
      reasons: [explain("engine.difficulty.reason.newDonor", { count: history.completedRescues })],
    };
  }

  const heavy: Explanation[] = [];
  const moderate: Explanation[] = [];
  if (listing.portions > 60) heavy.push(explain("engine.difficulty.reason.manyPortions", { portions: listing.portions }));
  else if (listing.portions > 25) moderate.push(explain("engine.difficulty.reason.somePortions", { portions: listing.portions }));
  if (history.averageHandoverMinutes > 15) {
    heavy.push(explain("engine.difficulty.reason.slowHandover", { minutes: history.averageHandoverMinutes }));
  } else if (history.averageHandoverMinutes > 10) {
    moderate.push(explain("engine.difficulty.reason.someWait", { minutes: history.averageHandoverMinutes }));
  }
  if (listing.storage === "hot_held") moderate.push(explain("engine.difficulty.reason.hotHeld"));

  if (heavy.length) return { level: "heavy", reasons: [...heavy, ...moderate] };
  if (moderate.length) return { level: "moderate", reasons: moderate };
  return {
    level: "easy",
    reasons: [
      explain("engine.difficulty.reason.easy", {
        portions: listing.portions,
        minutes: history.averageHandoverMinutes,
      }),
    ],
  };
}
