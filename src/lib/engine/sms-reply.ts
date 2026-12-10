import type { Locale } from "@/lib/i18n/types";

/** Plates one phone can ask for with BATH <n> (a household, not a crowd). */
export const BATH_MAX = 10;

/** Keywords a basic phone can reply with (case and spacing don't matter). */
export const REPLY_KEYWORDS = ["BATH", "SI", "TA", "EN", "STOP", "START", "HELP"] as const;
export type ReplyKeyword = (typeof REPLY_KEYWORDS)[number];

export type ReplyCommand =
  | { kind: "bath"; plates: number }
  | { kind: "bathInvalid" }
  | { kind: "language"; locale: Locale }
  | { kind: "stop" }
  | { kind: "start" }
  | { kind: "help" }
  | { kind: "unknown" };

const LANGUAGE: Record<string, Locale> = { EN: "en", SI: "si", TA: "ta" };

/**
 * Reads a reply like "bath 3", "SI" or "stop". Simple keyword rules (no AI):
 * the first word is the keyword, BATH needs a whole number 1–BATH_MAX.
 */
export function parseReply(text: string): ReplyCommand {
  const words = text.trim().toUpperCase().split(/\s+/).filter(Boolean);
  const [word, arg] = words;
  if (!word) return { kind: "unknown" };
  if (word === "BATH") {
    const plates = arg !== undefined && /^\d+$/.test(arg) ? Number(arg) : NaN;
    return Number.isInteger(plates) && plates >= 1 && plates <= BATH_MAX && words.length === 2
      ? { kind: "bath", plates }
      : { kind: "bathInvalid" };
  }
  if (words.length > 1) return { kind: "unknown" };
  if (word in LANGUAGE) return { kind: "language", locale: LANGUAGE[word] };
  if (word === "STOP") return { kind: "stop" };
  if (word === "START") return { kind: "start" };
  if (word === "HELP") return { kind: "help" };
  return { kind: "unknown" };
}
