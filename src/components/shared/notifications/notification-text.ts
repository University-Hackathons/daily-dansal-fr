import type { TFunction } from "@/lib/i18n/language-provider";
import type { DemoNotification, StoredListing } from "@/lib/store/rescue-store";

/** The dish name in the reader's language (or as the donor typed it). */
export function listingName(listing: StoredListing | undefined, t: TFunction): string {
  if (!listing) return "";
  return listing.name ?? t(listing.title);
}

/** Title and body of a notification, with {dish} filled in. */
export function notificationText(
  notification: DemoNotification,
  listings: Record<string, StoredListing>,
  t: TFunction,
): { title: string; body: string } {
  const dish = listingName(notification.listingId ? listings[notification.listingId] : undefined, t);
  const vars = { ...notification.vars, dish };
  return { title: t(notification.title, vars), body: t(notification.body, vars) };
}
