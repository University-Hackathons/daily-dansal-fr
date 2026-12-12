/**
 * The guided demo for the video: one donation, listing → match →
 * collection → impact, across all four sides. Each step names the page,
 * the element to point at ([data-tour="…"]), and what has to have happened
 * first (the store does that for real when the step is first reached).
 */

export type DemoPrepare = "list" | "accept" | "deliver" | "confirm";

export interface DemoStep {
  id: string;
  /** The page; `{id}` is the demo rescue. */
  href: string;
  /** data-tour value of the element to highlight; null for a centred card. */
  target: string | null;
  prepare?: DemoPrepare;
}

export const DEMO_STEPS: DemoStep[] = [
  { id: "donorHome", href: "/donor", target: "donor-new" },
  { id: "quickList", href: "/donor/new", target: "quick-list" },
  { id: "safetyClock", href: "/donor/rescue/{id}", target: "safety-clock", prepare: "list" },
  { id: "whyMatch", href: "/donor/rescue/{id}", target: "why-match" },
  { id: "offer", href: "/volunteer", target: "mission-offer" },
  { id: "mission", href: "/volunteer/active/{id}", target: "mission-header", prepare: "accept" },
  { id: "hostCheck", href: "/host", target: "host-incoming", prepare: "deliver" },
  { id: "impact", href: "/donor/impact/{id}", target: "impact-card", prepare: "confirm" },
  { id: "sms", href: "/sms", target: "sms-thread" },
  { id: "end", href: "/test", target: null },
];

export const demoHref = (step: DemoStep, rescueId: string | null) => step.href.replace("{id}", rescueId ?? "");

export type Placement = "below" | "above" | "right" | "left" | "centre";

/**
 * Where the coach card goes on tablet/desktop: under the target if it fits,
 * else over it, else beside it (right, then left) for tall elements, else
 * centred. Always kept on screen.
 */
export function placeCard(
  target: { top: number; bottom: number; left: number; right: number } | null,
  card: { width: number; height: number },
  viewport: { width: number; height: number; top: number },
  gap = 12,
  margin = 16,
): { top: number; left: number; placement: Placement } {
  const minTop = viewport.top + margin;
  const maxTop = viewport.height - card.height - margin;
  const clampTop = (top: number) => Math.max(minTop, Math.min(top, maxTop));
  const centred = {
    top: Math.max(minTop, (viewport.height - card.height) / 2),
    left: Math.max(margin, (viewport.width - card.width) / 2),
    placement: "centre" as const,
  };
  if (!target) return centred;
  const left = Math.min(Math.max(margin, target.left), viewport.width - card.width - margin);
  if (target.bottom + gap + card.height <= viewport.height - margin) {
    return { top: target.bottom + gap, left, placement: "below" };
  }
  if (target.top - gap - card.height >= minTop) {
    return { top: target.top - gap - card.height, left, placement: "above" };
  }
  const top = clampTop(Math.max(target.top, minTop));
  if (target.right + gap + card.width <= viewport.width - margin) {
    return { top, left: target.right + gap, placement: "right" };
  }
  if (target.left - gap - card.width >= margin) {
    return { top, left: target.left - gap - card.width, placement: "left" };
  }
  return centred;
}
