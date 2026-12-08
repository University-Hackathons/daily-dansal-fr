import { describe, expect, it } from "vitest";
import { activeBottomNavId } from "@/components/shared/layout/bottom-nav";
import {
  getMobileTabs,
  getNavGroupsForRole,
  isNavItemActive,
  roleFromPath,
} from "./navigation";

describe("roleFromPath", () => {
  it("reads the role from the first segment", () => {
    expect(roleFromPath("/volunteer/route")).toBe("volunteer");
    expect(roleFromPath("/donor")).toBe("donor");
    expect(roleFromPath("/design-system")).toBeNull();
    expect(roleFromPath("/")).toBeNull();
  });
});

describe("isNavItemActive", () => {
  it("matches nested paths unless exact", () => {
    expect(isNavItemActive("/donor/records/42", "/donor/records")).toBe(true);
    expect(isNavItemActive("/donor/records", "/donor", true)).toBe(false);
    expect(isNavItemActive("/donor/", "/donor", true)).toBe(true);
  });
});

describe("navigation per role", () => {
  it("only returns the role's own items", () => {
    const hrefs = getNavGroupsForRole("host").flatMap((g) => g.items.map((i) => i.href));
    expect(hrefs.every((href) => href.startsWith("/host"))).toBe(true);
  });

  it("gives each role the pages from the brief", () => {
    const labels = (role: "donor" | "volunteer" | "host") =>
      getMobileTabs(role).map((item) => item.href);
    expect(labels("donor")).toEqual(["/donor", "/donor/new", "/donor/records", "/donor/profile"]);
    expect(labels("volunteer")).toEqual([
      "/volunteer",
      "/volunteer/active",
      "/volunteer/adopted",
      "/volunteer/profile",
    ]);
    expect(labels("host")).toEqual(["/host", "/host/broadcast", "/host/history"]);
  });

  it("keeps the bottom nav to four items plus More", () => {
    for (const role of ["donor", "volunteer", "host"] as const) {
      expect(getMobileTabs(role).length).toBeLessThanOrEqual(4);
    }
  });

  it("picks the most specific tab", () => {
    const tabs = getMobileTabs("donor");
    expect(activeBottomNavId("/donor", tabs)).toBe("donorHome");
    expect(activeBottomNavId("/donor/records/7", tabs)).toBe("records");
  });
});
