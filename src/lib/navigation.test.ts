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
    expect(isNavItemActive("/donor/listings/42", "/donor/listings")).toBe(true);
    expect(isNavItemActive("/donor/listings", "/donor", true)).toBe(false);
    expect(isNavItemActive("/donor/", "/donor", true)).toBe(true);
  });
});

describe("navigation per role", () => {
  it("only returns the role's own items", () => {
    const hrefs = getNavGroupsForRole("host").flatMap((g) => g.items.map((i) => i.href));
    expect(hrefs.every((href) => href.startsWith("/host"))).toBe(true);
  });

  it("keeps bottom tabs to four plus More", () => {
    expect(getMobileTabs("volunteer")).toHaveLength(4);
  });

  it("picks the most specific tab", () => {
    const tabs = getMobileTabs("donor");
    expect(activeBottomNavId("/donor", tabs)).toBe("donorDashboard");
    expect(activeBottomNavId("/donor/listings/7", tabs)).toBe("myListings");
  });
});
