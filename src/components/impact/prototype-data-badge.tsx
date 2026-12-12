"use client";

import { FlaskConicalIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/** Marks numbers that come from the prototype's synthetic data. */
export function PrototypeDataBadge({ className }: { className?: string }) {
  const t = useT();
  return (
    <Badge variant="outline" className={cn("gap-1 text-muted-foreground", className)}>
      <FlaskConicalIcon aria-hidden />
      {t("impact.prototypeData")}
    </Badge>
  );
}
