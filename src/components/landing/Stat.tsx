"use client";

import type { LucideIcon } from "lucide-react";
import { HeartHandshakeIcon, LanguagesIcon, TimerIcon, UsersIcon } from "lucide-react";
import { CountUp } from "@/components/landing/count-up";
import { CardGrid } from "@/components/landing/grid-pattern";
import { useT } from "@/lib/i18n/use-t";

interface Fact {
  value: number;
  unit?: string;
  label: string;
  icon: LucideIcon;
  squares: [number, number][];
}

/**
 * "Why Daily Dansal" facts. These are the product's design rules (2-hour
 * window, 3 languages, 0 recipient accounts, 4 roles), never usage numbers:
 * CLAUDE.md forbids fake stats.
 */
export function Stat() {
  const t = useT();
  const facts: Fact[] = [
    {
      value: 2,
      unit: t("landing.overview.safetyUnit"),
      label: t("landing.overview.safetyLabel"),
      icon: TimerIcon,
      squares: [[7, 1], [9, 3], [8, 5], [10, 2], [7, 4]],
    },
    {
      value: 3,
      label: t("landing.overview.languagesLabel"),
      icon: LanguagesIcon,
      squares: [[8, 2], [10, 4], [7, 3], [9, 1], [10, 6]],
    },
    {
      value: 0,
      label: t("landing.overview.accountsLabel"),
      icon: HeartHandshakeIcon,
      squares: [[9, 2], [7, 5], [10, 1], [8, 4], [9, 6]],
    },
    {
      value: 4,
      label: t("landing.overview.rolesLabel"),
      icon: UsersIcon,
      squares: [[10, 3], [8, 1], [7, 2], [9, 5], [8, 6]],
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("landing.overview.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
          {t("landing.overview.description")}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {facts.map(({ value, unit, label, icon: Icon, squares }) => (
          <li
            key={label}
            className="relative flex flex-col items-center justify-center overflow-clip rounded-3xl border border-border bg-linear-to-b from-muted to-card p-6 text-center shadow-sm"
          >
            <CardGrid squares={squares} />
            <Icon aria-hidden className="relative z-10 mb-4 size-8 text-foreground" />
            <p className="relative z-10 flex items-baseline gap-1 text-4xl font-bold text-foreground">
              <CountUp to={value} />
              {unit ? <span className="text-2xl">{unit}</span> : null}
            </p>
            <p className="relative z-10 mt-2 text-base text-foreground">{label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
