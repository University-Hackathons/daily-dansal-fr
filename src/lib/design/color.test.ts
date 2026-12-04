import { describe, expect, it } from "vitest";
import { contrastRatio, parseOklch, resolveColor, rgbToHex, wcagLevel } from "./color";

describe("parseOklch", () => {
  it("parses plain and alpha forms", () => {
    expect(parseOklch("oklch(0.508 0.118 165.612)")).toEqual({
      l: 0.508,
      c: 0.118,
      h: 165.612,
      alpha: 1,
    });
    expect(parseOklch("oklch(1 0 0 / 10%)")?.alpha).toBeCloseTo(0.1);
  });

  it("rejects other formats", () => {
    expect(parseOklch("#ffffff")).toBeNull();
  });
});

describe("resolveColor", () => {
  it("converts tokens to the expected sRGB hex", () => {
    expect(rgbToHex(resolveColor("oklch(1 0 0)")!)).toBe("#ffffff");
    expect(rgbToHex(resolveColor("oklch(0.145 0 0)")!)).toBe("#0a0a0a");
    // Brand primary matches Tailwind's emerald-700.
    expect(rgbToHex(resolveColor("oklch(0.508 0.118 165.612)")!)).toBe("#007a55");
  });

  it("composites alpha over the backdrop", () => {
    const black = resolveColor("oklch(0 0 0)")!;
    // 25% white over black = 0.25 × 255 ≈ 64 = 0x40.
    expect(rgbToHex(resolveColor("oklch(1 0 0 / 25%)", black)!)).toBe("#404040");
  });
});

describe("contrastRatio", () => {
  it("is 21:1 for black on white and 1:1 for identical colours", () => {
    const white = resolveColor("oklch(1 0 0)")!;
    const black = resolveColor("oklch(0 0 0)")!;
    expect(contrastRatio(white, black)).toBeCloseTo(21, 1);
    expect(contrastRatio(white, white)).toBe(1);
  });

  it("keeps the brand primary pair at AA or better", () => {
    const ratio = contrastRatio(
      resolveColor("oklch(0.508 0.118 165.612)")!,
      resolveColor("oklch(0.979 0.021 166.113)")!,
    );
    expect(wcagLevel(ratio)).toBe("AA");
  });
});

describe("wcagLevel", () => {
  it("maps ratios to WCAG levels", () => {
    expect(wcagLevel(7.1)).toBe("AAA");
    expect(wcagLevel(4.5)).toBe("AA");
    expect(wcagLevel(3.2)).toBe("AA Large");
    expect(wcagLevel(2)).toBe("Fail");
  });
});
