import { translate, type TranslateVars } from "@/lib/i18n/translate";
import type { TranslationKey } from "@/lib/i18n/types";

/**
 * A plain-language reason. `key` + `vars` let the UI show it in any language
 * (t(key, vars)); `text` is the English sentence, for tests and logs.
 */
export interface Explanation {
  key: TranslationKey;
  vars?: TranslateVars;
  text: string;
}

export function explain(key: TranslationKey, vars?: TranslateVars): Explanation {
  return { key, vars, text: translate("en", key, vars) };
}
