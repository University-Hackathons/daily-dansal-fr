"use client";

import { useId } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export interface OptionGroupProps<T extends string> {
  legend: string;
  options: readonly { value: T; label: string; description?: string }[];
  value: T | "";
  onChange: (value: T) => void;
  error?: string;
  /** Grid columns at sm and up (cards stack on phones). */
  columns?: 2 | 3 | 4;
  className?: string;
}

const COLS = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

/** A radio group drawn as 44 px option cards, with legend and error wired up. */
export function OptionGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
  error,
  columns = 2,
  className,
}: OptionGroupProps<T>) {
  const id = useId();
  return (
    <fieldset
      className={cn("flex flex-col gap-2", className)}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className="mb-2 font-medium">{legend}</legend>
      <RadioGroup
        value={value}
        onValueChange={(v) => onChange(v as T)}
        aria-invalid={error ? true : undefined}
        className={cn("grid grid-cols-1 gap-2", COLS[columns])}
      >
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex min-h-11 cursor-pointer items-start gap-3 rounded-lg p-3 ring-1 ring-foreground/15 transition-colors hover:bg-muted/60 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-reduce:transition-none",
              value === o.value && "bg-primary/10 ring-primary",
            )}
          >
            <RadioGroupItem
              value={o.value}
              className="mt-0.5"
              aria-labelledby={`${id}-${o.value}`}
              aria-describedby={
                o.description ? `${id}-${o.value}-d` : undefined
              }
            />
            <span className="flex min-w-0 flex-col">
              <span id={`${id}-${o.value}`} className="font-medium">
                {o.label}
              </span>
              {o.description ? (
                <span
                  id={`${id}-${o.value}-d`}
                  className="text-sm text-muted-foreground"
                >
                  {o.description}
                </span>
              ) : null}
            </span>
          </label>
        ))}
      </RadioGroup>
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
