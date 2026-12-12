/**
 * System Usability Scale (Brooke, 1996): 10 items, each 1 (strongly
 * disagree) to 5 (strongly agree). Odd items are positive, even items
 * negative. Score = 2.5 × Σ(odd − 1 and 5 − even), from 0 to 100.
 */
export const SUS_ITEM_COUNT = 10;

export type SusAnswers = (number | null)[];

export const emptySus = (): SusAnswers => Array.from({ length: SUS_ITEM_COUNT }, () => null);

export const susComplete = (answers: SusAnswers): answers is number[] =>
  answers.length === SUS_ITEM_COUNT && answers.every((a) => typeof a === "number" && a >= 1 && a <= 5);

/** 0–100, or null until every item has an answer. */
export function susScore(answers: SusAnswers): number | null {
  if (!susComplete(answers)) return null;
  const sum = answers.reduce((acc, a, i) => acc + (i % 2 === 0 ? a - 1 : 5 - a), 0);
  return sum * 2.5;
}
