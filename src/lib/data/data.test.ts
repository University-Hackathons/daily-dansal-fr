import { describe, expect, it } from "vitest";
import { BADGES, DANSAL_POINTS, DONORS, MISSIONS, SAMPLE_LISTINGS, TEAMS, VOLUNTEERS } from "@/lib/data";

describe("synthetic seed data", () => {
  it("has the people and places from the brief", () => {
    expect(DONORS).toHaveLength(6);
    expect(DONORS.find((d) => d.name === "Sunrise Bakery")?.owner).toBe("Ruwan Fernando");
    expect(VOLUNTEERS).toHaveLength(8);
    expect(VOLUNTEERS.some((v) => v.name === "Hashini Perera")).toBe(true);
    expect(DANSAL_POINTS.map((p) => p.kind).sort()).toEqual(["church", "mosque", "temple"]);
    expect(TEAMS.map((t) => t.name)).toEqual(["Rotaract UoM", "Faculty of IT", "Sunrise Staff"]);
    expect(MISSIONS).toHaveLength(2);
  });
  it("keeps 8 weeks of history per donor, with poya spikes and rainy days", () => {
    for (const donor of DONORS) expect(donor.surplusHistory).toHaveLength(56);
    const all = DONORS.flatMap((d) => d.surplusHistory);
    expect(all.some((d) => d.isPoya)).toBe(true);
    expect(all.some((d) => d.isRainy)).toBe(true);
  });
  it("keeps every coordinate on the 0–100 grid", () => {
    const points = [
      ...DONORS.map((d) => d.location),
      ...DANSAL_POINTS.map((p) => p.location),
      ...VOLUNTEERS.flatMap((v) => v.route),
    ];
    expect(points.every((p) => p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100)).toBe(true);
  });
  it("links every reference", () => {
    const teamIds = new Set(TEAMS.map((t) => t.id));
    expect(VOLUNTEERS.every((v) => teamIds.has(v.teamId))).toBe(true);
    const donorIds = new Set(DONORS.map((d) => d.id));
    expect(SAMPLE_LISTINGS.every((l) => donorIds.has(l.donorId))).toBe(true);
  });
  it("never rewards volume in badges", () => {
    expect(BADGES.every((b) => !JSON.stringify(b.criterion).includes("kg"))).toBe(true);
  });
});
