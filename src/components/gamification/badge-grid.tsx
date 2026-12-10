"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { AwardIcon, LockIcon, ShieldCheckIcon, SnowflakeIcon, TimerIcon, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { useDemoNow } from "@/hooks/use-demo-now";
import type { BadgeId } from "@/lib/data/types";
import { useT } from "@/lib/i18n/use-t";
import { badgesFor, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { QuizDialog } from "./quiz-dialog";

const ICONS: Record<BadgeId, LucideIcon> = {
  "safe-starter": ShieldCheckIcon,
  "cold-chain-keeper": SnowflakeIcon,
  "clock-beater": TimerIcon,
  "zero-waste-week": AwardIcon,
};

/**
 * Badges for reliability and safety (never volume). Two columns on phones,
 * four on desktop; locked badges show progress ("4/5"). A newly unlocked
 * badge gets a toast and a small pop (skipped when motion is reduced).
 */
export function BadgeGrid({ personId, role }: { personId: string; role: "donor" | "volunteer" }) {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const reduce = useReducedMotionPreference();
  const state = useRescueStore();
  const markSeen = useRescueStore((s) => s.markBadgesSeen);
  const badges = useMemo(() => badgesFor(state, personId, role, now), [state, personId, role, now]);
  const seen = state.badgesSeen[personId];
  const [fresh, setFresh] = useState<string[]>([]);
  const toasted = useRef(new Set<string>());

  useEffect(() => {
    if (!hydrated) return;
    const unlocked = badges.filter((b) => b.unlocked).map((b) => b.badge.id);
    // First visit: badges already earned are known, not news.
    if (!seen) {
      markSeen(personId, unlocked);
      return;
    }
    const news = unlocked.filter((id) => !seen.includes(id) && !toasted.current.has(id));
    if (news.length === 0) return;
    for (const id of news) {
      toasted.current.add(id);
      const b = badges.find((x) => x.badge.id === id)!;
      toast.success(t("gamification.badges.unlocked", { badge: t(b.badge.name) }));
    }
    setFresh((f) => [...f, ...news]);
    markSeen(personId, news);
  }, [hydrated, badges, seen, personId, markSeen, t]);

  return (
    <section aria-labelledby="badges-title" className="flex flex-col gap-4">
      <div>
        <h2 id="badges-title" className="text-lg font-semibold">
          {t("gamification.badges.title")}
        </h2>
        <p className="text-sm text-muted-foreground">{t("gamification.badges.hint")}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {badges.map(({ badge, current, target, unlocked }) => {
          const Icon = ICONS[badge.id];
          const pop = fresh.includes(badge.id) && !reduce;
          return (
            <li key={badge.id}>
              <motion.div
                initial={pop ? { scale: 0.85, opacity: 0.6 } : false}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
                className={cn(
                  "flex h-full flex-col gap-3 rounded-xl p-4 ring-1",
                  unlocked ? "bg-success/10 ring-success/40" : "bg-card ring-foreground/10",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full",
                      unlocked ? "bg-success/20 text-success" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium">
                    {unlocked ? null : <LockIcon aria-hidden className="size-3.5" />}
                    {unlocked ? t("gamification.badges.earned") : t("gamification.badges.locked")}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold">{t(badge.name)}</h3>
                  <p className="text-sm text-muted-foreground">{t(badge.description)}</p>
                </div>
                <div className="mt-auto flex flex-col gap-2">
                  {badge.criterion.type === "quiz" ? (
                    unlocked ? null : hydrated ? <QuizDialog personId={personId} /> : null
                  ) : (
                    <>
                      <Progress
                        value={(current / target) * 100}
                        aria-label={t("gamification.badges.progressLabel", { badge: t(badge.name) })}
                        aria-valuetext={t("gamification.badges.progress", { current, target })}
                      />
                      <p className="text-sm font-medium tabular-nums">
                        {hydrated ? t("gamification.badges.progress", { current, target }) : "–"}
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
