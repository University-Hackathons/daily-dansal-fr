"use client";

import { ShieldAlertIcon, ShieldQuestionIcon } from "lucide-react";
import { FoodAlternatives } from "@/components/shared/food-alternatives";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import type { Explanation } from "@/lib/engine/explain";
import type { ScreeningLevel } from "@/lib/engine/screening";
import { useT } from "@/lib/i18n/use-t";

/** "engine.screening.check.allergens" → "allergens". */
const rule = (key: string) => key.slice(key.lastIndexOf(".") + 1);

const BLOCK_RULES = ["expired", "rawAtRoomTemp"] as const;
const CHECK_RULES = ["dairyEgg", "large", "allergens"] as const;
type BlockRule = (typeof BLOCK_RULES)[number];
type CheckRule = (typeof CHECK_RULES)[number];
const isBlock = (r: string): r is BlockRule => (BLOCK_RULES as readonly string[]).includes(r);
const isCheck = (r: string): r is CheckRule => (CHECK_RULES as readonly string[]).includes(r);

export interface ScreeningPanelProps {
  screening: { level: ScreeningLevel; reasons: Explanation[] };
  /** Reason keys the donor has confirmed (check items). */
  confirmed: string[];
  onToggle: (key: string, on: boolean) => void;
  disabled?: boolean;
}

/**
 * What the safety rules found, in kind words (CLAUDE.md rule 4: rules decide,
 * never AI). A block stops the listing and suggests compost or animal feed;
 * a check lists what the donor must fix or confirm before anyone is asked.
 */
export function ScreeningPanel({ screening, confirmed, onToggle, disabled }: ScreeningPanelProps) {
  const t = useT();

  if (screening.level === "block") {
    const blocks = screening.reasons.map((r) => rule(r.key)).filter(isBlock);
    return (
      <div className="flex flex-col gap-4">
        <Alert variant="destructive" role="alert">
          <ShieldAlertIcon aria-hidden />
          <AlertTitle>{t("exceptions.block.title")}</AlertTitle>
          <AlertDescription className="flex flex-col gap-2">
            <ul className="flex flex-col gap-1">
              {blocks.map((b) => (
                <li key={b}>{t(`exceptions.block.why.${b}`)}</li>
              ))}
            </ul>
            <p>{t("exceptions.block.notYou")}</p>
          </AlertDescription>
        </Alert>
        <FoodAlternatives />
      </div>
    );
  }

  if (screening.level !== "check") return null;
  const checks = screening.reasons.filter((r) => isCheck(rule(r.key)));
  return (
    <Alert role="alert" className="border-warning/50 bg-warning/10">
      <ShieldQuestionIcon aria-hidden />
      <AlertTitle>{t("exceptions.check.title")}</AlertTitle>
      <AlertDescription className="flex flex-col gap-3">
        <p>{t("exceptions.check.intro")}</p>
        <fieldset className="flex flex-col gap-1" disabled={disabled}>
          <legend className="sr-only">{t("exceptions.check.legend")}</legend>
          {checks.map((reason) => {
            const r = rule(reason.key) as CheckRule;
            return (
              <label key={reason.key} className="flex min-h-11 cursor-pointer items-start gap-3 py-1 text-foreground">
                <Checkbox
                  className="mt-0.5"
                  checked={confirmed.includes(reason.key)}
                  onCheckedChange={(v) => onToggle(reason.key, v === true)}
                />
                <span className="flex flex-col">
                  <span className="font-medium">{t(`exceptions.check.confirm.${r}`, reason.vars)}</span>
                  <span className="text-sm text-muted-foreground">{t(reason.key, reason.vars)}</span>
                </span>
              </label>
            );
          })}
        </fieldset>
        <p className="text-sm">{t("exceptions.check.host")}</p>
      </AlertDescription>
    </Alert>
  );
}

/** Every check item confirmed? */
export const allChecksConfirmed = (reasons: Explanation[], confirmed: string[]) =>
  reasons.every((r) => confirmed.includes(r.key));
