import { z } from "zod";
import { FOOD_ITEM_KEYS } from "@/lib/engine/draft";
import type { TranslationKey } from "@/lib/i18n/types";

/** Host forms (/host). Error messages are i18n keys. */

const msg = (key: TranslationKey) => ({ message: key });
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export interface ServingsValues {
  /** "" while the input is empty. */
  servings: number | "";
}

/** Servings counted at the Point: 1 to the portions listed. */
export const servingsSchema = (maxPortions: number) =>
  z.object({
    servings: z
      .number(msg("host.check.errors.servings"))
      .int(msg("host.check.errors.servings"))
      .min(1, msg("host.check.errors.servings"))
      .max(maxPortions, msg("host.check.errors.servingsMax")),
  });

export interface BroadcastValues {
  from: string;
  until: string;
  foods: string[];
}

export const broadcastSchema = z
  .object({
    from: z.string().regex(TIME, msg("host.broadcast.errors.time")),
    until: z.string().regex(TIME, msg("host.broadcast.errors.time")),
    foods: z.array(z.enum(FOOD_ITEM_KEYS)).min(1, msg("host.broadcast.errors.foods")),
  })
  .refine((v) => v.from !== v.until, { path: ["until"], message: "host.broadcast.errors.sameTime" });
