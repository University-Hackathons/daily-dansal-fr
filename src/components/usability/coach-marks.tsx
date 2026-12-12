"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { useGuidedDemo } from "@/lib/store/guided-demo-store";
import { DEMO_STEPS, demoHref, placeCard } from "@/lib/usability/guided-demo";
import { cn } from "@/lib/utils";

interface Box {
  /** Which step's element this is, so a stale box from the last step is never drawn. */
  key: string;
  top: number;
  left: number;
  width: number;
  height: number;
}

const PAD = 6;
const CARD_W = 352;

/** Top of the usable viewport: under the prototype ribbon (and offline banner). */
function ribbonHeight() {
  const ribbon = document.querySelector<HTMLElement>(
    "[data-slot=prototype-ribbon]",
  );
  const banner = document.querySelector<HTMLElement>(
    "[data-slot=offline-banner]",
  );
  return (ribbon?.offsetHeight ?? 0) + (banner?.offsetHeight ?? 0);
}

/**
 * Coach marks for the guided demo: goes to each step's page, waits for the
 * element, scrolls it into view and rings it; the card sits next to it on
 * tablet/desktop, and at the top or bottom of the screen (away from the
 * element) on phones. Back / Next / End, Esc ends, ←/→ move.
 */
export function CoachMarks() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const { active, step, rescueId, next, back, stop } = useGuidedDemo();
  const wide = useMediaQuery(MEDIA.md);
  const [measured, setBox] = useState<Box | null>(null);
  const [cardH, setCardH] = useState(220);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const current = active ? DEMO_STEPS[step] : undefined;
  const href = current ? demoHref(current, rescueId) : "";
  const stepKey = `${step}:${href}`;
  const box = measured?.key === stepKey ? measured : null;

  useEffect(() => {
    void useGuidedDemo.persist.rehydrate();
  }, []);

  // Go to the step's page.
  useEffect(() => {
    if (current && pathname !== href) router.push(href);
  }, [current, href, pathname, router]);

  // Find the element (pages may show skeletons first), bring it into view, track it.
  const measure = useCallback(() => {
    if (!current?.target) return setBox(null);
    const el = document.querySelector<HTMLElement>(
      `[data-tour="${current.target}"]`,
    );
    if (!el) return setBox(null);
    const r = el.getBoundingClientRect();
    setBox({
      key: stepKey,
      top: r.top - PAD,
      left: r.left - PAD,
      width: r.width + PAD * 2,
      height: r.height + PAD * 2,
    });
  }, [current, stepKey]);

  useEffect(() => {
    if (!current || pathname !== href) return;
    let scrolled = false;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const id = window.setInterval(() => {
      const el = current.target
        ? document.querySelector<HTMLElement>(`[data-tour="${current.target}"]`)
        : null;
      if (el && !scrolled) {
        scrolled = true;
        const behavior = reduce ? "auto" : "smooth";
        if (window.matchMedia(MEDIA.md).matches) {
          el.scrollIntoView({ block: "center", behavior });
        } else {
          // Phones: the element goes to the top (under the sticky top bar), the card sits below it.
          const bar = document.querySelector<HTMLElement>("[data-slot=top-bar]")?.offsetHeight ?? 0;
          const top = window.scrollY + el.getBoundingClientRect().top - ribbonHeight() - bar - 12;
          window.scrollTo({ top: Math.max(0, top), behavior });
        }
      }
      measure();
    }, 200);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [current, href, pathname, measure]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCardH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  // Focus the card's heading on each step, for keyboard and screen-reader users.
  useEffect(() => {
    if (active) headingRef.current?.focus();
  }, [active, step]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLElement &&
        e.target.closest("input, textarea, [contenteditable]");
      if (e.key === "Escape") stop();
      else if (!typing && e.key === "ArrowRight") next();
      else if (!typing && e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, next, back, stop]);

  if (!current) return null;

  const last = step === DEMO_STEPS.length - 1;
  const key = (part: "title" | "body") =>
    `guidedDemo.steps.${current.id}.${part}` as TranslationKey;

  // Card position.
  let style: React.CSSProperties;
  if (wide) {
    const vp = {
      width: window.innerWidth,
      height: window.innerHeight,
      top: ribbonHeight(),
    };
    const target = box
      ? { top: box.top, bottom: box.top + box.height, left: box.left, right: box.left + box.width }
      : null;
    const p = placeCard(target, { width: CARD_W, height: cardH }, vp);
    style = { top: p.top, left: p.left, width: CARD_W };
  } else {
    // Phones: full width at the bottom, above the bottom navigation; the
    // element was scrolled to the top of the screen. With no element, centred.
    style = box
      ? { bottom: "calc(var(--shell-nav-h) + 0.75rem)", left: 12, right: 12 }
      : { top: Math.max(ribbonHeight() + 12, (window.innerHeight - cardH) / 2), left: 12, right: 12 };
  }

  return (
    <>
      {box ? (
        <div
          aria-hidden
          data-slot="coach-spotlight"
          className="pointer-events-none fixed z-[60] rounded-xl ring-3 ring-primary shadow-[0_0_0_9999px] shadow-foreground/40 transition-all duration-200 motion-reduce:transition-none"
          style={{
            top: box.top,
            left: box.left,
            width: box.width,
            height: box.height,
          }}
        />
      ) : (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[60] bg-foreground/40"
        />
      )}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby="coach-title"
        aria-describedby="coach-body"
        data-slot="coach-card"
        className="fixed z-[61] flex flex-col gap-3 rounded-xl bg-popover p-4 text-popover-foreground shadow-xl ring-1 ring-foreground/10"
        style={style}
      >
        <div className="flex items-start gap-2">
          <p className="flex-1 text-xs font-medium text-muted-foreground">
            {t("guidedDemo.progress", {
              n: step + 1,
              total: DEMO_STEPS.length,
            })}
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="-me-2 -mt-2 size-11"
            onClick={stop}
            aria-label={t("guidedDemo.end")}
          >
            <XIcon aria-hidden />
          </Button>
        </div>
        <h2
          id="coach-title"
          ref={headingRef}
          tabIndex={-1}
          className="-mt-3 text-lg font-semibold outline-none"
        >
          {t(key("title"))}
        </h2>
        <p id="coach-body" className="text-sm">
          {t(key("body"))}
        </p>
        <div
          className={cn(
            "flex gap-2",
            step === 0 ? "justify-end" : "justify-between",
          )}
        >
          {step > 0 ? (
            <Button variant="outline" className="h-11" onClick={back}>
              <ArrowLeftIcon aria-hidden data-icon="inline-start" />
              {t("guidedDemo.back")}
            </Button>
          ) : null}
          <Button className="h-11" onClick={next}>
            {last ? (
              <>
                <CheckIcon aria-hidden data-icon="inline-start" />
                {t("guidedDemo.finish")}
              </>
            ) : (
              <>
                {t("guidedDemo.next")}
                <ArrowRightIcon aria-hidden data-icon="inline-end" />
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
