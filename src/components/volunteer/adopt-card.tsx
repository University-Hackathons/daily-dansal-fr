"use client";

import { RepeatIcon } from "lucide-react";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDonor } from "@/lib/data";
import type { AdoptionSuggestion } from "@/lib/engine/volunteer";
import { useT } from "@/lib/i18n/use-t";
import { formatClock12 } from "./format";
import { weekdayPluralKey } from "./labels";

/**
 * Adopt-a-Rescue suggestion from the donor's surplus history, e.g.
 * "Adopt Fridays 8:30 PM at Sunrise Bakery?". Rules only, with the reasons shown.
 */
export function AdoptCard({
  suggestion,
  onAdopt,
  onDismiss,
}: {
  suggestion: AdoptionSuggestion;
  onAdopt: () => void;
  onDismiss: () => void;
}) {
  const t = useT();
  const donor = getDonor(suggestion.donorId);
  return (
    <Card className="bg-primary/5 ring-primary/20">
      <CardHeader className="gap-1">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <RepeatIcon aria-hidden className="size-4 shrink-0 text-primary" />
            {t("volunteer.adopt.question", {
              days: t(weekdayPluralKey(suggestion.weekday)),
              time: formatClock12(suggestion.time),
              donor: donor?.name ?? "",
            })}
          </CardTitle>
          <SimulatedBadge className="-mt-2" />
        </div>
        <p className="text-sm text-muted-foreground">
          {t("volunteer.adopt.body")}
        </p>
      </CardHeader>
      <CardContent>
        <p className="mb-1 text-sm font-medium">{t("volunteer.adopt.why")}</p>
        <ul className="list-disc ps-5 text-sm text-muted-foreground">
          {suggestion.reasons.map((r) => (
            <li key={r.key}>{t(r.key, r.vars)}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex gap-2 max-[359px]:flex-col">
        <Button
          variant="outline"
          size="lg"
          className="h-11 flex-1 sm:flex-none"
          onClick={onDismiss}
        >
          {t("volunteer.adopt.notNow")}
        </Button>
        <Button
          size="lg"
          className="h-11 flex-1 sm:flex-none"
          onClick={onAdopt}
        >
          {t("volunteer.adopt.accept")}
        </Button>
      </CardFooter>
    </Card>
  );
}
