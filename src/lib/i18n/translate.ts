import { en } from "./en";
import { si } from "./si";
import { ta } from "./ta";
import type { Locale, PartialDictionary, TranslationKey } from "./types";

const dictionaries: Record<Locale, PartialDictionary> = { en, si, ta };

function lookup(dict: unknown, key: string): string | undefined {
  let node: unknown = dict;
  for (const part of key.split(".")) {
    if (node === null || typeof node !== "object") return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : undefined;
}

export type TranslateVars = Record<string, string | number>;

/**
 * Look up `key` for `locale`, falling back to English, and replace `{name}`
 * placeholders with `vars`.
 */
export function translate(locale: Locale, key: TranslationKey, vars?: TranslateVars): string {
  const raw = lookup(dictionaries[locale], key) ?? lookup(en, key) ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}
