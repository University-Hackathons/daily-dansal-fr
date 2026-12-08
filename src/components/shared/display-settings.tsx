"use client";

import { useId } from "react";
import {
  ContrastIcon,
  GaugeIcon,
  LanguagesIcon,
  MoonIcon,
  PauseIcon,
  TypeIcon,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/language-provider";
import { translate } from "@/lib/i18n/translate";
import { LOCALES, type Locale, type TranslationKey } from "@/lib/i18n/types";
import { usePreferences } from "@/lib/store/preferences";

function SettingRow({
  icon: Icon,
  label,
  hint,
  checked,
  onCheckedChange,
  disabled,
}: {
  icon: LucideIcon;
  label: string;
  hint: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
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
        disabled={disabled}
      />
    </div>
  );
}

export interface DisplaySettingsProps {
  className?: string;
}

/**
 * Language, large text, high contrast, low-data mode, reduced motion and dark
 * mode. Saved on this device; every change is confirmed with a toast.
 */
export function DisplaySettings({ className }: DisplaySettingsProps) {
  const { language, setLanguage, t } = useLanguage();
  const languageId = useId();
  const {
    largeText,
    highContrast,
    lowDataMode,
    theme,
    setLargeText,
    setHighContrast,
    setLowDataMode,
    setReducedMotion,
    setTheme,
  } = usePreferences();
  const reduceMotion = useReducedMotionPreference();

  const toggle = (label: TranslationKey, apply: (on: boolean) => void) => (on: boolean) => {
    apply(on);
    toast.success(t(on ? "settings.toastOn" : "settings.toastOff", { setting: t(label) }), {
      id: "settings",
    });
  };

  return (
    <div data-slot="display-settings" className={cn("divide-y", className)}>
      <div className="flex min-h-14 flex-wrap items-center gap-3 py-2">
        <LanguagesIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <Label id={languageId} className="flex-1 text-base font-medium">
          {t("settings.language")}
        </Label>
        <Select
          value={language}
          onValueChange={(value) => {
            if (!value) return;
            const next = value as Locale;
            setLanguage(next);
            // Confirm in the language just chosen.
            toast.success(
              translate(next, "settings.toastLanguage", {
                language: translate(next, `settings.languages.${next}`),
              }),
              { id: "settings" },
            );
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
      <SettingRow
        icon={TypeIcon}
        label={t("settings.largeText")}
        hint={t("settings.largeTextHint")}
        checked={largeText}
        onCheckedChange={toggle("settings.largeText", setLargeText)}
      />
      <SettingRow
        icon={ContrastIcon}
        label={t("settings.highContrast")}
        hint={t("settings.highContrastHint")}
        checked={highContrast}
        onCheckedChange={toggle("settings.highContrast", setHighContrast)}
      />
      <SettingRow
        icon={GaugeIcon}
        label={t("settings.lowData")}
        hint={t("settings.lowDataHint")}
        checked={lowDataMode}
        onCheckedChange={toggle("settings.lowData", setLowDataMode)}
      />
      <SettingRow
        icon={PauseIcon}
        label={t("settings.reducedMotion")}
        hint={t(lowDataMode ? "settings.reducedMotionLowData" : "settings.reducedMotionHint")}
        checked={reduceMotion}
        disabled={lowDataMode}
        onCheckedChange={toggle("settings.reducedMotion", setReducedMotion)}
      />
      <SettingRow
        icon={MoonIcon}
        label={t("settings.darkMode")}
        hint={t("settings.darkModeHint")}
        checked={theme === "dark"}
        onCheckedChange={toggle("settings.darkMode", (on) => setTheme(on ? "dark" : "light"))}
      />
    </div>
  );
}
