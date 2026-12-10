import { z } from "zod";
import type { Area, ClockTime, Vehicle, Weekday } from "@/lib/data/types";
import { CORRIDOR_AREAS } from "@/lib/engine/volunteer";
import type { TranslationKey } from "@/lib/i18n/types";

/**
 * Volunteer setup (/volunteer/setup). Error messages are i18n keys; the form
 * shows them with t(message).
 */

const msg = (key: TranslationKey) => ({ message: key });

export const VEHICLES = [
  "walk",
  "bicycle",
  "scooter",
  "three_wheeler",
  "car",
] as const satisfies readonly Vehicle[];
export const MAX_CAPACITY = 200;
export const MIN_WEEKLY_CAP = 1;
export const MAX_WEEKLY_CAP = 10;
export const DEFAULT_WEEKLY_CAP = 3;
/** Week starting Monday, as shown in the chips. */
export const WEEK_ORDER: Weekday[] = [1, 2, 3, 4, 5, 6, 0];

const AREAS = CORRIDOR_AREAS as [Area, ...Area[]];
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const time = (key: TranslationKey) =>
  z.string().regex(TIME, msg(key)) as unknown as z.ZodType<ClockTime>;

export interface VolunteerSetupValues {
  vehicle: Vehicle;
  /** "" while the input is empty. */
  capacity: number | "";
  routeStart: Area;
  routeEnd: Area;
  days: Weekday[];
  start: string;
  end: string;
  weeklyCap: number;
  quietStart: string;
  quietEnd: string;
}

export const volunteerSetupSchema = z
  .object({
    vehicle: z.enum(VEHICLES, msg("volunteer.setup.errors.vehicle")),
    capacity: z
      .number(msg("volunteer.setup.errors.capacity"))
      .int(msg("volunteer.setup.errors.capacity"))
      .min(1, msg("volunteer.setup.errors.capacity"))
      .max(MAX_CAPACITY, msg("volunteer.setup.errors.capacity")),
    routeStart: z.enum(AREAS, msg("volunteer.setup.errors.area")),
    routeEnd: z.enum(AREAS, msg("volunteer.setup.errors.area")),
    days: z
      .array(z.number().int().min(0).max(6) as unknown as z.ZodType<Weekday>)
      .min(1, msg("volunteer.setup.errors.days")),
    start: time("volunteer.setup.errors.time"),
    end: time("volunteer.setup.errors.time"),
    weeklyCap: z
      .number()
      .int()
      .min(MIN_WEEKLY_CAP, msg("volunteer.setup.errors.cap"))
      .max(MAX_WEEKLY_CAP, msg("volunteer.setup.errors.cap")),
    quietStart: time("volunteer.setup.errors.time"),
    quietEnd: time("volunteer.setup.errors.time"),
  })
  .superRefine((v, ctx) => {
    if (v.routeStart === v.routeEnd) {
      ctx.addIssue({
        code: "custom",
        path: ["routeEnd"],
        message: "volunteer.setup.errors.sameArea",
      });
    }
    if (v.start === v.end) {
      ctx.addIssue({
        code: "custom",
        path: ["end"],
        message: "volunteer.setup.errors.sameTime",
      });
    }
    if (v.quietStart === v.quietEnd) {
      ctx.addIssue({
        code: "custom",
        path: ["quietEnd"],
        message: "volunteer.setup.errors.sameTime",
      });
    }
  });

export type VolunteerSetup = z.infer<typeof volunteerSetupSchema>;

/** Order of fields for "focus the first error". */
export const VOLUNTEER_SETUP_FIELDS: (keyof VolunteerSetupValues)[] = [
  "vehicle",
  "capacity",
  "routeStart",
  "routeEnd",
  "days",
  "start",
  "end",
  "weeklyCap",
  "quietStart",
  "quietEnd",
];
