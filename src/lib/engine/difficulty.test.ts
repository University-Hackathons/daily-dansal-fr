import { describe, expect, it } from "vitest";
import { predictDifficulty } from "./difficulty";

const regular = { completedRescues: 12, averagePortions: 20, averageHandoverMinutes: 6 };

describe("predictDifficulty", () => {
  it("marks donors with fewer than 3 past rescues as new_donor, whatever the size", () => {
    const r = predictDifficulty({ portions: 5, storage: "room_temp" }, { ...regular, completedRescues: 2 });
    expect(r.level).toBe("new_donor");
    expect(r.reasons[0].text).toContain("2 past rescues");
    expect(predictDifficulty({ portions: 5, storage: "room_temp" }, { ...regular, completedRescues: 3 }).level).not.toBe("new_donor");
  });
  it("is easy for a small room-temperature pickup with quick handovers", () => {
    expect(predictDifficulty({ portions: 15, storage: "room_temp" }, regular).level).toBe("easy");
  });
  it("is moderate for mid-size or hot-held food", () => {
    expect(predictDifficulty({ portions: 30, storage: "room_temp" }, regular).level).toBe("moderate");
    expect(predictDifficulty({ portions: 10, storage: "hot_held" }, regular).level).toBe("moderate");
  });
  it("is heavy for big loads or slow handovers, and lists every reason", () => {
    const big = predictDifficulty({ portions: 80, storage: "hot_held" }, regular);
    expect(big.level).toBe("heavy");
    expect(big.reasons).toHaveLength(2);
    expect(predictDifficulty({ portions: 10, storage: "room_temp" }, { ...regular, averageHandoverMinutes: 20 }).level).toBe("heavy");
  });
});
