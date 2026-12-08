"use client";

import { useSyncExternalStore } from "react";
import { CircleCheckIcon, CircleXIcon, TriangleAlertIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { contrastRatio, rgbToHex, wcagLevel, type Rgb, type WcagLevel } from "@/lib/design/color";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";

/** `pair`: text token on a surface token. `ui`: token measured against --background. */
type Swatch =
  | { kind: "pair"; surface: string; text: string }
  | { kind: "ui"; token: string; decorative?: boolean };

const GROUPS: { title: TranslationKey; swatches: Swatch[] }[] = [
  {
    title: "designSystem.colours.groups.brand",
    swatches: [
      { kind: "pair", surface: "background", text: "foreground" },
      { kind: "pair", surface: "card", text: "card-foreground" },
      { kind: "pair", surface: "primary", text: "primary-foreground" },
      { kind: "pair", surface: "secondary", text: "secondary-foreground" },
      { kind: "pair", surface: "muted", text: "muted-foreground" },
      { kind: "pair", surface: "background", text: "muted-foreground" },
      { kind: "pair", surface: "accent", text: "accent-foreground" },
      { kind: "pair", surface: "background", text: "primary" },
    ],
  },
  {
    title: "designSystem.colours.groups.status",
    swatches: [
      { kind: "pair", surface: "success", text: "success-foreground" },
      { kind: "pair", surface: "warning", text: "warning-foreground" },
      { kind: "pair", surface: "danger", text: "danger-foreground" },
      { kind: "pair", surface: "info", text: "info-foreground" },
      { kind: "pair", surface: "background", text: "destructive" },
    ],
  },
  {
    title: "designSystem.colours.groups.lines",
    swatches: [
      { kind: "ui", token: "input" },
      { kind: "ui", token: "focus" },
      { kind: "ui", token: "ring" },
      { kind: "ui", token: "border", decorative: true },
    ],
  },
  {
    title: "designSystem.colours.groups.charts",
    swatches: [1, 2, 3, 4, 5].map((n) => ({ kind: "ui" as const, token: `chart-${n}` })),
  },
];

const TOKENS = Array.from(
  new Set(
    GROUPS.flatMap((g) =>
      g.swatches.flatMap((s) => (s.kind === "pair" ? [s.surface, s.text] : [s.token])),
    ).concat("background"),
  ),
);

// Re-read token values whenever the theme / contrast / text attributes change.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-contrast", "data-text", "data-low-data"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  const style = getComputedStyle(document.documentElement);
  return TOKENS.map((t) => `${t}=${style.getPropertyValue(`--${t}`).trim()}`).join(";");
}

const getServerSnapshot = () => "";

let paintContext: CanvasRenderingContext2D | null | undefined;

/**
 * Resolve any CSS colour (the build may emit oklch, lab or hex) to sRGB by
 * painting it on a 1×1 canvas over `backdrop`, which also composites alpha.
 */
function resolveCssColor(value: string, backdrop: Rgb = { r: 1, g: 1, b: 1 }): Rgb | null {
  if (!value) return null;
  if (paintContext === undefined) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    paintContext = canvas.getContext("2d", { willReadFrequently: true });
  }
  const ctx = paintContext;
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = rgbToHex(backdrop);
  ctx.fillRect(0, 0, 1, 1);
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return { r: r / 255, g: g / 255, b: b / 255 };
}

function useTokenValues(): Map<string, string> | null {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!snapshot) return null;
  return new Map(snapshot.split(";").map((entry) => entry.split("=") as [string, string]));
}

function LevelChip({ level }: { level: WcagLevel }) {
  const t = useT();
  const Icon =
    level === "Fail" ? CircleXIcon : level === "AA Large" ? TriangleAlertIcon : CircleCheckIcon;
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold text-foreground">
      <Icon
        className={cn(
          "size-3.5",
          level === "Fail" && "text-danger",
          level === "AA Large" && "text-warning-foreground dark:text-warning",
          (level === "AA" || level === "AAA") && "text-success",
        )}
        aria-hidden
      />
      {t(`designSystem.colours.wcag.${level}`)}
    </span>
  );
}

function UiChip({ pass, decorative }: { pass: boolean; decorative?: boolean }) {
  const t = useT();
  const Icon = pass ? CircleCheckIcon : decorative ? TriangleAlertIcon : CircleXIcon;
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold text-foreground">
      <Icon
        className={cn(
          "size-3.5",
          pass ? "text-success" : decorative ? "text-muted-foreground" : "text-danger",
        )}
        aria-hidden
      />
      {pass
        ? t("designSystem.colours.uiPass")
        : decorative
          ? t("designSystem.colours.decorative")
          : t("designSystem.colours.uiFail")}
    </span>
  );
}

function SwatchCard({ swatch, values }: { swatch: Swatch; values: Map<string, string> | null }) {
  const t = useT();
  const background = values ? resolveCssColor(values.get("background") ?? "") : null;

  let surfaceRgb: Rgb | null = null;
  let textRgb: Rgb | null = null;
  if (values && background) {
    if (swatch.kind === "pair") {
      surfaceRgb = resolveCssColor(values.get(swatch.surface) ?? "", background);
      textRgb = surfaceRgb ? resolveCssColor(values.get(swatch.text) ?? "", surfaceRgb) : null;
    } else {
      surfaceRgb = background;
      textRgb = resolveCssColor(values.get(swatch.token) ?? "", background);
    }
  }
  const ratio = surfaceRgb && textRgb ? contrastRatio(surfaceRgb, textRgb) : null;

  const name =
    swatch.kind === "pair" ? `--${swatch.text} / --${swatch.surface}` : `--${swatch.token}`;

  return (
    <li className="overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10">
      {swatch.kind === "pair" ? (
        <div
          className="flex h-20 items-end justify-between gap-2 p-3"
          style={{ background: `var(--${swatch.surface})`, color: `var(--${swatch.text})` }}
        >
          <span className="text-2xl font-semibold">Aa</span>
          <span className="text-sm font-medium">{t("common.appName")}</span>
        </div>
      ) : (
        <div className="flex h-20 items-center bg-background p-3">
          <div className="h-10 w-full rounded-md" style={{ background: `var(--${swatch.token})` }} />
        </div>
      )}
      <div className="space-y-2 p-3 text-sm">
        <p className="font-mono text-xs font-semibold break-all">{name}</p>
        {ratio === null || !surfaceRgb || !textRgb ? (
          <p className="text-muted-foreground">{t("designSystem.colours.measuring")}</p>
        ) : (
          <>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 font-mono text-xs">
              {swatch.kind === "pair" ? (
                <>
                  <dt className="text-muted-foreground">{t("designSystem.colours.surface")}</dt>
                  <dd>{rgbToHex(surfaceRgb)}</dd>
                  <dt className="text-muted-foreground">{t("designSystem.colours.text")}</dt>
                  <dd>{rgbToHex(textRgb)}</dd>
                </>
              ) : (
                <>
                  <dt className="text-muted-foreground">{swatch.token}</dt>
                  <dd>{rgbToHex(textRgb)}</dd>
                </>
              )}
            </dl>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold tabular-nums">{ratio.toFixed(2)}:1</span>
              {swatch.kind === "pair" ? (
                <LevelChip level={wcagLevel(ratio)} />
              ) : (
                <UiChip pass={ratio >= 3} decorative={swatch.decorative} />
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {swatch.kind === "pair"
                ? t("designSystem.colours.onSurface")
                : t("designSystem.colours.vsBackground")}
            </p>
          </>
        )}
      </div>
    </li>
  );
}

export function ColourSwatches() {
  const t = useT();
  const values = useTokenValues();

  return (
    <div className="space-y-8">
      {GROUPS.map((group) => (
        <div key={group.title} className="space-y-3">
          <h3 className="text-lg font-semibold">{t(group.title)}</h3>
          <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {group.swatches.map((swatch) => (
              <SwatchCard
                key={swatch.kind === "pair" ? `${swatch.surface}-${swatch.text}` : swatch.token}
                swatch={swatch}
                values={values}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
