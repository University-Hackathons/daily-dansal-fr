"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@/components/ui/radio-group";
import { useT } from "@/lib/i18n/use-t";
import { ROLE_ICONS, ROLE_LABELS, ROLE_PERSONAS, ROLES, type Role } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export interface RolePickerProps {
  id: string;
  value: Role | "";
  onChange: (role: Role) => void;
  onBlur?: () => void;
  invalid?: boolean;
  describedBy?: string;
  labelledBy: string;
}

/**
 * Donor / Volunteer / Dansal Point host as large radio cards (icon + role +
 * demo persona). Recipients never get an account (CLAUDE.md rule 6), so they
 * are not listed. Each card is a ≥44px target and fully keyboard operable.
 */
export function RolePicker({ id, value, onChange, onBlur, invalid, describedBy, labelledBy }: RolePickerProps) {
  const t = useT();

  return (
    <RadioGroup
      id={id}
      value={value}
      onValueChange={(v) => onChange(v as Role)}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      className="grid-cols-1 gap-2 sm:grid-cols-3"
    >
      {ROLES.map((role) => {
        const Icon = ROLE_ICONS[role];
        const checked = value === role;
        return (
          <Radio.Root
            key={role}
            value={role}
            onBlur={onBlur}
            aria-label={`${t(ROLE_LABELS[role])}, ${t(ROLE_PERSONAS[role].name)}`}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-lg border bg-card p-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex-col sm:items-start sm:gap-2",
              checked ? "border-primary bg-primary/5" : "border-foreground/10 high-contrast:border-input hover:bg-muted",
              invalid && !value && "border-destructive",
            )}
          >
            <Icon aria-hidden className={cn("size-5 shrink-0", checked ? "text-primary" : "text-muted-foreground")} />
            <span className="grid min-w-0 leading-tight">
              <span className="font-medium text-foreground">{t(ROLE_LABELS[role])}</span>
              <span className="text-sm text-muted-foreground">{t(ROLE_PERSONAS[role].name)}</span>
            </span>
          </Radio.Root>
        );
      })}
    </RadioGroup>
  );
}
