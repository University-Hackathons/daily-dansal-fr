import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "@/app/page";

afterEach(cleanup);

describe("Home page", () => {
  it("renders the prototype placeholder", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Daily Dansal — prototype coming soon" }),
    ).toBeDefined();
  });
});
