/**
 * Colour helpers: parse the `oklch()` values authored in globals.css, convert
 * them to sRGB hex, and compute WCAG 2.x contrast ratios. Pure functions, no
 * DOM access. (The built CSS may serialise tokens as lab(), so the design
 * system page resolves live values through a canvas instead of parseOklch.)
 */

export interface Oklch {
  l: number;
  c: number;
  h: number;
  alpha: number;
}

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

const OKLCH_RE = /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)$/i;

function parseNumberOrPercent(value: string, percentScale = 1): number {
  return value.endsWith("%")
    ? (Number.parseFloat(value) / 100) * percentScale
    : Number.parseFloat(value);
}

/** Parse an `oklch(L C H [/ alpha])` string. Returns null for anything else. */
export function parseOklch(input: string): Oklch | null {
  const match = OKLCH_RE.exec(input.trim());
  if (!match) return null;
  const [, l, c, h, alpha] = match;
  return {
    l: parseNumberOrPercent(l),
    c: Number.parseFloat(c),
    h: Number.parseFloat(h),
    alpha: alpha === undefined ? 1 : parseNumberOrPercent(alpha),
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** OKLCH → linear sRGB (0–1, clipped to gamut). */
export function oklchToLinearRgb({ l, c, h }: Oklch): Rgb {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);

  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return {
    r: clamp01(4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_),
    g: clamp01(-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_),
    b: clamp01(-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_),
  };
}

const encode = (v: number) =>
  v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
const decode = (v: number) =>
  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;

/** Linear sRGB → gamma-encoded sRGB (0–1). */
export function linearToSrgb({ r, g, b }: Rgb): Rgb {
  return { r: encode(r), g: encode(g), b: encode(b) };
}

/** Alpha-composite `fg` (gamma-encoded sRGB) over an opaque `bg`. */
export function composite(fg: Rgb, alpha: number, bg: Rgb): Rgb {
  return {
    r: fg.r * alpha + bg.r * (1 - alpha),
    g: fg.g * alpha + bg.g * (1 - alpha),
    b: fg.b * alpha + bg.b * (1 - alpha),
  };
}

/** Gamma-encoded sRGB (0–1) → `#rrggbb`. */
export function rgbToHex({ r, g, b }: Rgb): string {
  const to = (v: number) =>
    Math.round(clamp01(v) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}

/** WCAG relative luminance of a gamma-encoded sRGB colour. */
export function relativeLuminance({ r, g, b }: Rgb): number {
  return 0.2126 * decode(r) + 0.7152 * decode(g) + 0.0722 * decode(b);
}

/** WCAG 2.x contrast ratio between two opaque colours (1–21). */
export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Resolve a CSS oklch string to opaque sRGB, compositing any alpha over
 * `backdrop` (defaults to white).
 */
export function resolveColor(
  value: string,
  backdrop: Rgb = { r: 1, g: 1, b: 1 },
): Rgb | null {
  const parsed = parseOklch(value);
  if (!parsed) return null;
  const rgb = linearToSrgb(oklchToLinearRgb(parsed));
  return parsed.alpha < 1 ? composite(rgb, parsed.alpha, backdrop) : rgb;
}

export type WcagLevel = "AAA" | "AA" | "AA Large" | "Fail";

/** WCAG level for normal-size text at a given contrast ratio. */
export function wcagLevel(ratio: number): WcagLevel {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "Fail";
}
