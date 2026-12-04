"use client";

import { useId } from "react";
import { ContrastIcon, LanguagesIcon, MoonIcon, TypeIcon, type LucideIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/use-t";
import { LOCALES, type Locale } from "@/lib/i18n/types";
import { usePreferences } from "@/lib/store/preferences";

function SettingRow({
  icon: Icon,
  label,
  hint,
  checked,
  onCheckedChange,
}: {
  icon: LucideIcon;
  label: string;
  hint: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex min-h-14 items-center gap-3 py-2">
      <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
      <div className="min-w-0 flex-1">
        <Label htmlFor={id} className="text-base font-medium">
          {label}
        </Label>
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      </div>
      <Switch
        id={id}
        aria-describedby={`${id}-hint`}
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
    </div>
  );
}

export interface DisplaySettingsProps {
  className?: string;
}

/** Large text, high contrast, dark mode and language: saved on this device. */
export function DisplaySettings({ className }: DisplaySettingsProps) {
  const t = useT();
  const languageId = useId();
  const { textSize, contrast, theme, locale, setTextSize, setContrast, setTheme, setLocale } =
    usePreferences();

  return (
    <div data-slot="display-settings" className={cn("divide-y", className)}>
      <SettingRow
        icon={TypeIcon}
        label={t("settings.largeText")}
        hint={t("settings.largeTextHint")}
        checked={textSize === "large"}
        onCheckedChange={(on) => setTextSize(on ? "large" : "normal")}
      />
      <SettingRow
        icon={ContrastIcon}
        label={t("settings.highContrast")}
        hint={t("settings.highContrastHint")}
        checked={contrast === "high"}
        onCheckedChange={(on) => setContrast(on ? "high" : "normal")}
      />
      <SettingRow
        icon={MoonIcon}
        label={t("settings.darkMode")}
        hint={t("settings.darkModeHint")}
        checked={theme === "dark"}
        onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
      />
      <div className="flex min-h-14 flex-wrap items-center gap-3 py-2">
        <LanguagesIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <Label id={languageId} className="flex-1 text-base font-medium">
          {t("settings.language")}
        </Label>
        <Select
          value={locale}
          onValueChange={(value) => {
            if (value) setLocale(value as Locale);
          }}
          items={LOCALES.map((l) => ({ value: l, label: t(`settings.languages.${l}`) }))}
        >
          <SelectTrigger aria-labelledby={languageId} className="min-w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LOCALES.map((l) => (
              <SelectItem key={l} value={l} lang={l}>
                {t(`settings.languages.${l}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
