import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SafetyClock, announcementStage } from "./safety-clock";

afterEach(cleanup);

const NOW = new Date("2026-12-11T20:00:00+05:30");
const cookedMinutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

describe("announcementStage", () => {
  it("warns at 45 and 15 minutes and on expiry", () => {
    expect(announcementStage(90)).toBeNull();
    expect(announcementStage(46)).toBeNull();
    expect(announcementStage(45)).toBe(45);
    expect(announcementStage(16)).toBe(45);
    expect(announcementStage(15)).toBe(15);
    expect(announcementStage(1)).toBe(15);
    expect(announcementStage(0)).toBe("expired");
  });
});

describe("SafetyClock", () => {
  it("shows minutes left, safe-until and a text status", () => {
    render(<SafetyClock cookedAt={cookedMinutesAgo(10)} storage="room_temp" now={NOW} />);
    expect(screen.getByText("110")).toBeTruthy();
    expect(screen.getByText("Safe until 21:50")).toBeTruthy();
    expect(screen.getByText("Safe")).toBeTruthy();
  });

  it("says hurry and announces under 45 minutes", () => {
    const { container } = render(<SafetyClock cookedAt={cookedMinutesAgo(100)} storage="room_temp" now={NOW} size="sm" />);
    expect(screen.getByText("Hurry")).toBeTruthy();
    expect(container.querySelector("[aria-live]")?.textContent).toContain("45 minutes left");
  });

  it("locks when expired", () => {
    const { container } = render(<SafetyClock cookedAt={cookedMinutesAgo(130)} storage="room_temp" now={NOW} />);
    expect(screen.getByText("Expired")).toBeTruthy();
    expect(screen.getByText("Expired 10 min ago")).toBeTruthy();
    expect(container.querySelector("[aria-live]")?.textContent).toContain("expired");
  });
});
