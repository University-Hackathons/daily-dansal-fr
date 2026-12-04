"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useT } from "@/lib/i18n/use-t";
import { LOCALES, type Locale } from "@/lib/i18n/types";
import { usePreferences } from "@/lib/store/preferences";

/**
 * English / සිංහල / தமிழ் switcher, using the stock shadcn Select unchanged
 * (Trigger → Value, Content → Group → Label → Items, default size). Language is a saved
 * preference (no locale in the URL), so switching keeps you on the same page.
 * `alignItemWithTrigger={false}` opens the list below the trigger edge.
 */
export function LanguageSwitcher({ label, className }: { label?: string; className?: string }) {
  const t = useT();
  const locale = usePreferences((s) => s.locale);
  const setLocale = usePreferences((s) => s.setLocale);
  const groupLabel = label ?? t("settings.language");
  const items = LOCALES.map((l) => ({ value: l, label: t(`settings.languages.${l}`) }));

  return (
    <Select
      value={locale}
      items={items}
      onValueChange={(value) => {
        if (value) setLocale(value as Locale);
      }}
    >
      <SelectTrigger aria-label={groupLabel} className={className}>
        <SelectValue placeholder={groupLabel} />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>{groupLabel}</SelectLabel>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value} lang={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
