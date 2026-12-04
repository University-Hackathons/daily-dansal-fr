import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { RESCUE_STATUSES, StatusBadge } from "./status-badge";

afterEach(cleanup);

describe("StatusBadge", () => {
  it.each(RESCUE_STATUSES)("shows an icon and a text label for %s", (status) => {
    const { container } = render(<StatusBadge status={status} />);
    const badge = container.querySelector(`[data-status="${status}"]`);
    expect(badge).not.toBeNull();
    expect(badge?.querySelector("svg")).not.toBeNull();
    expect(badge?.textContent?.trim().length).toBeGreaterThan(0);
  });
});
