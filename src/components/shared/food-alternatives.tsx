"use client";

import { PhoneIcon, RecycleIcon, SproutIcon } from "lucide-react";
import { FOOD_PARTNERS } from "@/lib/data";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/**
 * Where food that can't go to people can still go (fictional partners):
 * compost or animal feed. Shown for blocked, expired and rejected food.
 */
export function FoodAlternatives({ className }: { className?: string }) {
  const t = useT();
  return (
    <section
      aria-labelledby="food-alternatives-title"
      className={cn("flex flex-col gap-3 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/10", className)}
    >
      <h3 id="food-alternatives-title" className="flex items-center gap-2 font-semibold">
        <RecycleIcon aria-hidden className="size-5 text-primary" />
        {t("exceptions.alternatives.title")}
      </h3>
      <p className="text-sm text-muted-foreground">{t("exceptions.alternatives.body")}</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {FOOD_PARTNERS.map((p) => (
          <li key={p.id} className="flex flex-col gap-1 rounded-lg bg-card p-3 ring-1 ring-foreground/10">
            <span className="flex items-center gap-2 font-medium">
              <SproutIcon aria-hidden className="size-4 text-primary" />
              {p.name}
            </span>
            <span className="text-sm text-muted-foreground">
              {t(`exceptions.alternatives.kinds.${p.kind}`)} · {p.area} · {p.hours}
            </span>
            <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="flex min-h-11 items-center gap-2 self-start text-sm font-medium underline underline-offset-4">
              <PhoneIcon aria-hidden className="size-4" />
              {p.phone}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{t("exceptions.alternatives.fictional")}</p>
    </section>
  );
}
