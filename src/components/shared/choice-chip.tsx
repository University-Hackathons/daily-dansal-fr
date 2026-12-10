"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export interface ChoiceChipProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** A checkbox styled as a 44px pill, for multi-select tags. */
export function ChoiceChip({ label, checked, onCheckedChange }: ChoiceChipProps) {
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 ring-foreground/15 transition-colors select-none hover:bg-muted/60 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-reduce:transition-none",
        checked && "bg-primary/10 ring-primary",
      )}
    >
      <Checkbox checked={checked} onCheckedChange={(value) => onCheckedChange(value === true)} />
      {label}
    </label>
  );
}
