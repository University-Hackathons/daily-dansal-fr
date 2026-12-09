import { z } from "zod";
import type { Storage } from "@/lib/data/types";
import { ALLERGENS, DIET_TAGS, FOOD_ITEM_KEYS, MAX_PORTIONS, type Allergen, type DietTag, type FoodItem } from "@/lib/engine/draft";
import { getSafeUntil } from "@/lib/engine/safety";
import { slTimeOnDate } from "@/lib/engine/time";
import type { TranslationKey } from "@/lib/i18n/types";

/**
 * Quick-list form (donor /donor/new), one schema per step. Error messages
 * are i18n keys; the form shows them with t(message). The time rules depend
 * on the demo clock, so the schemas are built for a given `now`.
 */

const msg = (key: TranslationKey) => ({ message: key });

export const STORAGES = ["room_temp", "hot_held", "refrigerated"] as const satisfies readonly Storage[];
export const MAX_DESCRIPTION = 300;
export const MAX_ITEM_NAME = 40;
export const MAX_NOTES = 200;

export interface QuickListValues {
  hasPhoto: boolean;
  hasVoice: boolean;
  description: string;
  items: FoodItem[];
  /** "" while the input is empty. */
  portions: number | "";
  diet: DietTag[];
  allergens: Allergen[];
  allergensConfirmed: boolean;
  /** "HH:mm", Sri Lanka time, on the demo date. */
  cookedTime: string;
  storage: Storage;
  notes: string;
}

export const foodItemSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("key"), key: z.enum(FOOD_ITEM_KEYS) }),
  z.object({
    kind: z.literal("text"),
    text: z.string().trim().min(1, msg("donor.new.errors.items")).max(MAX_ITEM_NAME, msg("donor.new.errors.itemLong")),
  }),
]);

export const captureSchema = z
  .object({
    hasPhoto: z.boolean(),
    hasVoice: z.boolean(),
    description: z.string().max(MAX_DESCRIPTION, msg("donor.new.errors.descriptionLong")),
  })
  .refine((v) => v.hasPhoto || v.hasVoice || v.description.trim().length >= 3, {
    ...msg("donor.new.errors.capture"),
    path: ["description"],
  });

export const draftSchema = z.object({
  items: z.array(foodItemSchema).min(1, msg("donor.new.errors.items")),
  portions: z
    .number(msg("donor.new.errors.portions"))
    .int(msg("donor.new.errors.portions"))
    .min(1, msg("donor.new.errors.portions"))
    .max(MAX_PORTIONS, msg("donor.new.errors.portions")),
  diet: z.array(z.enum(DIET_TAGS)),
  allergens: z.array(z.enum(ALLERGENS)),
  allergensConfirmed: z.literal(true, msg("donor.new.errors.allergensConfirm")),
});

/** The cooked/off-heat time as a Date on the demo date. */
export const cookedAtFor = (cookedTime: string, now: Date) => slTimeOnDate(now, cookedTime);

export function safetySchema(now: Date) {
  return z
    .object({
      cookedTime: z.string().regex(/^\d{2}:\d{2}$/, msg("donor.new.errors.cookedTime")),
      storage: z.enum(STORAGES),
      notes: z.string().max(MAX_NOTES, msg("donor.new.errors.notesLong")),
    })
    .superRefine((v, ctx) => {
      if (!/^\d{2}:\d{2}$/.test(v.cookedTime)) return;
      const cookedAt = cookedAtFor(v.cookedTime, now);
      if (cookedAt.getTime() > now.getTime()) {
        ctx.addIssue({ code: "custom", path: ["cookedTime"], message: "donor.new.errors.cookedFuture" });
      } else if (getSafeUntil(cookedAt, v.storage).getTime() <= now.getTime()) {
        ctx.addIssue({ code: "custom", path: ["cookedTime"], message: "donor.new.errors.cookedExpired" });
      }
    });
}

/** The three step schemas, in order. */
export function quickListSchemas(now: Date) {
  return [captureSchema, draftSchema, safetySchema(now)] as const;
}

/** Fields that belong to each step (to mark them touched on Next). */
export const QUICK_LIST_STEP_FIELDS: (keyof QuickListValues)[][] = [
  ["hasPhoto", "hasVoice", "description"],
  ["items", "portions", "diet", "allergens", "allergensConfirmed"],
  ["cookedTime", "storage", "notes"],
];
