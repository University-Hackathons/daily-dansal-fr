import { describe, expect, it } from "vitest";
import { SMS_LIMITS, smsSegments, smsText } from "./sms";

describe("smsSegments", () => {
  it("counts English as GSM: 160 in one SMS, 153 per part after that", () => {
    expect(smsSegments("a".repeat(160))).toMatchObject({ length: 160, unicode: false, perMessage: 160, messages: 1 });
    expect(smsSegments("a".repeat(161)).messages).toBe(2);
    expect(smsSegments("a".repeat(306)).messages).toBe(2);
    expect(smsSegments("a".repeat(307)).messages).toBe(3);
  });

  it("counts GSM extension characters twice", () => {
    expect(smsSegments("[x]").length).toBe(5);
  });

  it("switches to Unicode for Sinhala/Tamil: 70 per SMS", () => {
    const si = smsSegments("ආහාර");
    expect(si.unicode).toBe(true);
    expect(si.perMessage).toBe(SMS_LIMITS.unicode.single);
    expect(smsSegments("ආ".repeat(71)).messages).toBe(2);
  });

  it("is zero messages for an empty text", () => {
    expect(smsSegments("").messages).toBe(0);
  });
});

describe("smsText", () => {
  const message = {
    body: "rescue.sms.broadcast" as const,
    vars: { point: "St. Anne's Hall", address: "5 Church Street, Moratuwa", from: "18:00", until: "22:30", foods: "rice_curry,buns" },
  };

  it("fills the template and translates food types per phone language", () => {
    const en = smsText(message, "en");
    expect(en).toContain("18:00-22:30");
    expect(en).toContain("Rice & curry, Buns");
    expect(en).toContain("All welcome");
    expect(en).toContain("BATH <number>");
    expect(en).not.toContain("{");
  });

  it("the default English broadcast fits in one SMS", () => {
    expect(smsSegments(smsText(message, "en")).messages).toBe(1);
  });

  it("gives Sinhala and Tamil text (Unicode)", () => {
    expect(smsSegments(smsText(message, "si")).unicode).toBe(true);
    expect(smsSegments(smsText(message, "ta")).unicode).toBe(true);
  });
});
