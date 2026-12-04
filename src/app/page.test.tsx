import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Hero } from "@/components/landing/Hero";

afterEach(cleanup);

describe("Landing hero", () => {
  it("renders the headline and links into the app", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Tonight's surplus, tomorrow's shared meal.",
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("link", { name: "Start guided demo" }).getAttribute("href"),
    ).toBe("/test");
  });
});
