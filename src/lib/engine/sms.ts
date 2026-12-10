import { translate, type TranslateVars } from "@/lib/i18n/translate";
import type { Locale, TranslationKey } from "@/lib/i18n/types";

/* ───────────────────────── Segments ───────────────────────── */

/** GSM 03.38 basic characters (1 unit each). */
const GSM_BASIC = new Set(
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà",
);
/** GSM extension characters (an escape + the character: 2 units each). */
const GSM_EXTENDED = new Set("^{}\\[~]|€");

export const SMS_LIMITS = {
  gsm: { single: 160, multi: 153 },
  unicode: { single: 70, multi: 67 },
} as const;

export interface SmsSegments {
  /** Characters as a phone counts them (GSM units, or UTF-16 units for Unicode). */
  length: number;
  /** Sinhala/Tamil script needs Unicode (UCS-2): 70 per SMS instead of 160. */
  unicode: boolean;
  /** Limit for one SMS in this encoding. */
  perMessage: number;
  messages: number;
}

/**
 * How many SMS a basic phone receives for `text`. English fits 160 GSM
 * characters per SMS (153 each when split); Sinhala and Tamil need Unicode,
 * 70 per SMS (67 each when split).
 */
export function smsSegments(text: string): SmsSegments {
  const chars = [...text];
  const unicode = chars.some((c) => !GSM_BASIC.has(c) && !GSM_EXTENDED.has(c));
  const length = unicode ? text.length : chars.reduce((n, c) => n + (GSM_EXTENDED.has(c) ? 2 : 1), 0);
  const limit = unicode ? SMS_LIMITS.unicode : SMS_LIMITS.gsm;
  const messages = length === 0 ? 0 : length <= limit.single ? 1 : Math.ceil(length / limit.multi);
  return { length, unicode, perMessage: limit.single, messages };
}

/* ───────────────────────── Text ───────────────────────── */

/** Food item keys in a broadcast are stored comma-separated and translated per phone language. */
export const FOODS_SEPARATOR = ",";

/**
 * The text a phone set to `locale` receives. Broadcast food types are kept
 * as keys so each language gets its own words.
 */
export function smsText(message: { body: TranslationKey; vars: TranslateVars }, locale: Locale): string {
  const { foods, ...vars } = message.vars;
  const food =
    typeof foods === "string" && foods.length > 0
      ? foods
          .split(FOODS_SEPARATOR)
          .map((k) => translate(locale, `data.foodItems.${k}` as TranslationKey))
          .join(", ")
      : undefined;
  return translate(locale, message.body, food === undefined ? vars : { ...vars, food });
}
