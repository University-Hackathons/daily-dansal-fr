import { describe, expect, it } from "vitest";
import { BATH_MAX, parseReply } from "./sms-reply";

describe("parseReply", () => {
  it("reads BATH with a number, any case and spacing", () => {
    expect(parseReply("BATH 3")).toEqual({ kind: "bath", plates: 3 });
    expect(parseReply("  bath   2 ")).toEqual({ kind: "bath", plates: 2 });
  });

  it("rejects BATH without a valid number", () => {
    for (const text of ["BATH", "BATH 0", `BATH ${BATH_MAX + 1}`, "BATH two", "BATH 2.5", "BATH 2 3"]) {
      expect(parseReply(text)).toEqual({ kind: "bathInvalid" });
    }
  });

  it("switches language with SI, TA and EN", () => {
    expect(parseReply("si")).toEqual({ kind: "language", locale: "si" });
    expect(parseReply("TA")).toEqual({ kind: "language", locale: "ta" });
    expect(parseReply("En")).toEqual({ kind: "language", locale: "en" });
  });

  it("knows STOP, START and HELP; anything else is unknown", () => {
    expect(parseReply("stop").kind).toBe("stop");
    expect(parseReply("START").kind).toBe("start");
    expect(parseReply("help").kind).toBe("help");
    expect(parseReply("hello").kind).toBe("unknown");
    expect(parseReply("STOP please").kind).toBe("unknown");
    expect(parseReply("   ").kind).toBe("unknown");
  });
});
