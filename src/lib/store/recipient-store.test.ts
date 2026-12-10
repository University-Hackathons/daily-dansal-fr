import { beforeEach, describe, expect, it } from "vitest";
import { smsSegments, smsText } from "@/lib/engine/sms";
import { en } from "@/lib/i18n/en";
import { hostStats, phoneThread, pointFoodTonight, useRescueStore } from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const thread = () => phoneThread(store());
const lastText = () => thread().at(-1)!.text;

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("tonight");
});

describe("the shared basic phone", () => {
  it("starts subscribed to St. Anne's with a welcome and tonight's SMS, no names or numbers", () => {
    const items = thread();
    expect(items[0].text).toContain("St. Anne's Hall");
    expect(items.some((i) => i.text.includes("open tonight"))).toBe(true);
    expect(JSON.stringify(store().smsPhone)).not.toMatch(/07\d|\+94|Kamala/);
  });

  it("BATH counts plates in the host's anonymous demand, latest reply only", () => {
    const before = hostStats(store()).peopleExpected;
    store().phoneReply("BATH 3", at("20:01"));
    expect(hostStats(store()).peopleExpected).toBe(before + 3);
    expect(lastText()).toContain("St. Anne's Hall expects you (3 plates)");
    store().phoneReply("bath 2", at("20:02"));
    expect(hostStats(store()).peopleExpected).toBe(before + 2);
  });

  it("BATH without a valid number gets a gentle hint and changes nothing", () => {
    const before = hostStats(store()).peopleExpected;
    store().phoneReply("BATH 50", at("20:01"));
    expect(lastText()).toContain("BATH 2");
    expect(hostStats(store()).peopleExpected).toBe(before);
  });

  it("SI switches later messages to Sinhala, earlier ones stay as received", () => {
    store().phoneReply("SI", at("20:01"));
    const before = thread().length;
    store().broadcastSms("p-st-annes", { from: "18:00", until: "22:30", foods: ["buns"] }, at("20:05"));
    const items = thread();
    expect(items).toHaveLength(before + 1);
    expect(items.at(-1)!.locale).toBe("si");
    expect(items.at(-1)!.segments.unicode).toBe(true);
    expect(items.find((i) => i.text.includes("open tonight"))?.locale).toBe("en");
  });

  it("STOP unsubscribes: no new broadcasts until START", () => {
    store().phoneReply("STOP", at("20:01"));
    expect(store().smsPhone.subscribed).toBe(false);
    const n = thread().length;
    store().broadcastSms("p-st-annes", { from: "18:00", until: "22:30", foods: ["buns"] }, at("20:05"));
    expect(thread()).toHaveLength(n);
    store().phoneReply("BATH 2", at("20:06"));
    expect(lastText()).toContain("START");
    store().phoneReply("START", at("20:10"));
    expect(store().smsPhone.subscribed).toBe(true);
    store().broadcastSms("p-st-annes", { from: "18:00", until: "22:30", foods: ["buns"] }, at("20:15"));
    expect(thread().at(-1)!.text).toContain("All welcome");
  });

  it("keeps replies to one SMS and refuses empty ones", () => {
    expect(store().phoneReply("   ", at("20:01"))).toBeNull();
    store().phoneReply("x".repeat(400), at("20:01"));
    const sent = thread().filter((i) => i.direction === "sent").at(-1)!;
    expect(sent.text).toHaveLength(160);
  });

  it("orders a reply before its answer within the same minute", () => {
    store().phoneReply("HELP", at("20:01"));
    const [a, b] = thread().slice(-2);
    expect([a.direction, b.direction]).toEqual(["sent", "received"]);
  });
});

describe("English automatic SMS fit one message (160)", () => {
  const vars = { point: "Masjid Al-Noor Community Kitchen", plates: 10, max: 10, from: "18:30", until: "23:00", meals: 80 };
  const keys = [
    ...Object.keys(en.rescue.phone.reply).map((k) => `rescue.phone.reply.${k}`),
    "rescue.sms.openTonight",
    "rescue.sms.mealsReady",
  ];
  it.each(keys)("%s", (key) => {
    const seg = smsSegments(smsText({ body: key as never, vars }, "en"));
    expect(seg.unicode).toBe(false);
    expect(seg.messages).toBe(1);
  });
});

describe("public Points list", () => {
  it("lists tonight's food per Point from rescues and broadcasts, no people", () => {
    store().broadcastSms("p-st-annes", { from: "18:00", until: "22:30", foods: ["kottu"] }, at("20:00"));
    const food = pointFoodTonight(store(), at("20:00"));
    expect(food["p-st-annes"].keys).toContain("kottu");
    expect(food["p-st-annes"].listings.length).toBeGreaterThan(0);
    expect(JSON.stringify(food)).not.toMatch(/volunteer|Hashini|Tharindu/i);
  });
});
