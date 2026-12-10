import type { TFunction } from "@/lib/i18n/language-provider";
import type { TranslationKey } from "@/lib/i18n/types";
import type { StoredListing } from "@/lib/store/rescue-store";

/** Diet labels for a listing: the quick-list tags, or the sample listing's dietary tags. */
export function dietLabels(listing: StoredListing, t: TFunction): string[] {
  if (listing.dietTags?.length) return listing.dietTags.map((d) => t(`data.diet.${d}`));
  return listing.dietary.map((d) => t((d === "no_pork" ? "host.diet.no_pork" : `data.diet.${d}`) as TranslationKey));
}

/** Allergen chips: the donor's list, or what the sample listing's flags imply. */
export function allergenLabels(listing: StoredListing, t: TFunction): string[] {
  const keys = listing.allergens?.length
    ? listing.allergens
    : listing.containsDairyOrEgg
      ? (["dairy", "egg"] as const)
      : [];
  return keys.map((a) => t(`data.allergens.${a}`));
}
