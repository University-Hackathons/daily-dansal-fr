import { z } from "zod";
import type { TranslationKey } from "@/lib/i18n/types";
import { ROLES } from "@/lib/navigation";

/**
 * Demo login / register schemas. Error messages are i18n keys: forms render
 * them with `t(message)`. Nothing here is ever sent to a server
 * (CLAUDE.md rule 1).
 */

const msg = (key: TranslationKey) => ({ message: key });

/** Sri Lankan mobile: 07X XXX XXXX. Spaces and dashes are ignored. */
export const SL_MOBILE = /^07\d{8}$/;

export const normalisePhone = (value: string) => value.replace(/[\s-]/g, "");

const phone = z
  .string()
  .trim()
  .min(1, msg("auth.errors.phoneRequired"))
  .transform(normalisePhone)
  .refine((v) => SL_MOBILE.test(v), msg("auth.errors.phone"));

const role = z.enum(ROLES, msg("auth.errors.role"));

export const loginSchema = z.object({
  phone,
  password: z.string().min(1, msg("auth.errors.passwordRequired")),
  role,
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, msg("auth.errors.name")),
  phone,
  email: z.union([z.literal(""), z.email(msg("auth.errors.email"))]),
  password: z.string().min(8, msg("auth.errors.passwordShort")),
  role,
});

export type LoginValues = z.input<typeof loginSchema>;
export type RegisterValues = z.input<typeof registerSchema>;
