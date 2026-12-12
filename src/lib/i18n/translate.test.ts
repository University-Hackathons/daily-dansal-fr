import { describe, expect, it } from "vitest";
import { en } from "./en";
import { si } from "./si";
import { ta } from "./ta";
import { translate } from "./translate";
import type { TranslationKey } from "./types";

describe("translate", () => {
  it("returns the English string", () => {
    expect(translate("en", "status.picked_up")).toBe("Picked up");
  });

  it("uses the locale's string when present", () => {
    expect(translate("ta", "status.listed")).toBe("பட்டியலிடப்பட்டது");
  });

  it("returns the key itself when no dictionary has it", () => {
    expect(translate("si", "missing.key" as TranslationKey)).toBe("missing.key");
  });
});

describe("dictionaries", () => {
  type Tree = { [key: string]: string | Tree };
  const flatten = (tree: Tree, prefix = ""): Record<string, string> =>
    Object.entries(tree).reduce<Record<string, string>>(
      (acc, [key, value]) =>
        typeof value === "string" ? { ...acc, [prefix + key]: value } : { ...acc, ...flatten(value, `${prefix}${key}.`) },
      {},
    );
  const english = flatten(en as unknown as Tree);
  const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(",");

  it.each([
    ["si", si],
    ["ta", ta],
  ])("%s has every English key, no extras, and the same placeholders", (_, dictionary) => {
    const local = flatten(dictionary as unknown as Tree);
    expect(Object.keys(english).filter((key) => !(key in local))).toEqual([]);
    expect(Object.keys(local).filter((key) => !(key in english))).toEqual([]);
    expect(Object.keys(local).filter((key) => placeholders(local[key]) !== placeholders(english[key]))).toEqual([]);
  });
});
