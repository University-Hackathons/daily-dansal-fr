import { describe, expect, it } from "vitest";
import { translate } from "./translate";

describe("translate", () => {
  it("returns the English string", () => {
    expect(translate("en", "status.picked_up")).toBe("Picked up");
  });

  it("uses the locale's string when present", () => {
    expect(translate("ta", "status.listed")).toBe("பட்டியலிடப்பட்டது");
  });

  it("falls back to English for keys a locale doesn't have yet", () => {
    expect(translate("si", "designSystem.title")).toBe("Design system");
  });
});
