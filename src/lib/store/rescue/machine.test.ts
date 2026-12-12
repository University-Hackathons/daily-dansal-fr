import { describe, expect, it } from "vitest";
import {
  ALLOWED_TRANSITIONS,
  FINAL_STATES,
  PRE_DELIVERY_STATES,
  canTransition,
  transition,
} from "./machine";
import { emptyData } from "./scenarios";
import type { RescueData, RescueStatus } from "./types";

const AT = "2026-12-11T14:30:00.000Z";

function withRescue(status: RescueStatus): RescueData {
  const data = emptyData();
  data.rescues["r-1"] = {
    id: "r-1",
    listingId: "l-1",
    donorId: "d-sunrise",
    status,
    createdAt: AT,
    updatedAt: AT,
    safeUntil: AT,
    offer: null,
    declinedBy: [],
  };
  return data;
}

describe("rescue state machine", () => {
  it.each<[RescueStatus, RescueStatus]>([
    ["draft", "listed"],
    ["listed", "matched"],
    ["matched", "picked_up"],
    ["picked_up", "delivered"],
    ["delivered", "confirmed"],
    ["listed", "flagged"],
    ["flagged", "listed"],
    ["flagged", "cancelled"],
    ["listed", "no_volunteer"],
    ["listed", "escalated"],
    ["listed", "cancelled"],
    ["no_volunteer", "cancelled"],
    ["no_volunteer", "escalated"],
    ["escalated", "matched"],
    ["escalated", "expired"],
    ["delivered", "rejected_at_hub"],
  ])("allows %s → %s", (from, to) => {
    expect(canTransition(from, to)).toBe(true);
  });

  it.each<[RescueStatus, RescueStatus]>([
    ["draft", "matched"],
    ["listed", "confirmed"],
    ["listed", "delivered"],
    ["matched", "confirmed"],
    ["no_volunteer", "matched"],
    ["picked_up", "confirmed"],
    ["delivered", "expired"],
    ["confirmed", "rejected_at_hub"],
    ["rejected_at_hub", "confirmed"],
    ["confirmed", "cancelled"],
  ])("refuses %s → %s", (from, to) => {
    expect(canTransition(from, to)).toBe(false);
  });

  it("lets every pre-delivery state expire, and nothing after delivery", () => {
    for (const status of PRE_DELIVERY_STATES) expect(canTransition(status, "expired")).toBe(true);
    expect(canTransition("delivered", "expired")).toBe(false);
  });

  it("has no way out of a final state", () => {
    for (const status of FINAL_STATES) expect(ALLOWED_TRANSITIONS[status]).toHaveLength(0);
  });

  it("applies a valid move and logs it with a timestamp", () => {
    const data = withRescue("listed");
    expect(transition(data, "r-1", "matched", AT, "test")).toBe(true);
    expect(data.rescues["r-1"].status).toBe("matched");
    expect(data.rescues["r-1"].updatedAt).toBe(AT);
    expect(data.eventLog.at(-1)).toMatchObject({ at: AT, from: "listed", to: "matched", ok: true });
  });

  it("refuses an invalid move, keeps the status and logs the refusal", () => {
    const data = withRescue("listed");
    expect(transition(data, "r-1", "confirmed", AT, "test")).toBe(false);
    expect(data.rescues["r-1"].status).toBe("listed");
    expect(data.eventLog.at(-1)).toMatchObject({ from: "listed", to: "confirmed", ok: false });
  });

  it("refuses and logs a move on an unknown rescue", () => {
    const data = emptyData();
    expect(transition(data, "nope", "listed", AT, "test")).toBe(false);
    expect(data.eventLog.at(-1)).toMatchObject({ rescueId: "nope", ok: false });
  });
});
