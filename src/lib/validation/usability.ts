import { z } from "zod";
import type { TranslationKey } from "@/lib/i18n/types";
import { DEVICE_TYPES, EXCEPTION_SCENARIOS, TESTER_ROLES } from "@/lib/usability/tasks";

const msg = (key: TranslationKey) => ({ message: key });

/** P01, P2, P123: a participant code, never a name. */
export const PARTICIPANT_CODE = /^P\d{1,3}$/i;

export const sessionSetupSchema = z.object({
  participant: z.string().trim().regex(PARTICIPANT_CODE, msg("usability.setup.errors.code")),
  role: z.enum(TESTER_ROLES, msg("usability.setup.errors.role")),
  device: z.enum(DEVICE_TYPES, msg("usability.setup.errors.device")),
  exception: z.enum(EXCEPTION_SCENARIOS, msg("usability.setup.errors.scenario")),
  consent: z.literal(true, msg("usability.setup.errors.consent")),
});

export const feedbackSchema = z.object({
  ease: z.number(msg("usability.feedback.errors.ease")).int().min(1, msg("usability.feedback.errors.ease")).max(5),
  confusing: z.string().max(1000, msg("usability.feedback.errors.long")),
  liked: z.string().max(1000, msg("usability.feedback.errors.long")),
});
