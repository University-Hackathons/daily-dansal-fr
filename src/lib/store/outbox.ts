import { DEMO_PERSONAS } from "@/lib/data";
import type { OutboxDraft, OutboxItem } from "./connection";
import type { RescueActions } from "./rescue-store";

type Runner = Pick<RescueActions, "acceptOffer" | "volunteerConfirmPickup" | "volunteerScan">;

/** Runs one saved action as Hashini, at the demo time she did it. */
export function runOutboxItem(store: Runner, item: OutboxDraft): boolean {
  const me = DEMO_PERSONAS.volunteer;
  switch (item.kind) {
    case "accept":
      return store.acceptOffer(item.rescueId, me, item.at);
    case "pickup":
      return store.volunteerConfirmPickup(item.rescueId, me, item.checklist, item.at);
    case "scan":
      return store.volunteerScan(item.rescueId, me, item.place, item.code, item.at);
  }
}

/**
 * Replays the outbox in the order the actions were done. Each one goes
 * through the same rules as when online, so an offer that lapsed (or food
 * whose Safety Clock ran out) while the phone was offline is refused, never
 * forced through.
 */
export function replayOutbox(store: Runner, items: OutboxItem[]): { synced: number; failed: number } {
  let synced = 0;
  let failed = 0;
  for (const item of items) {
    if (runOutboxItem(store, item)) synced += 1;
    else failed += 1;
  }
  return { synced, failed };
}
