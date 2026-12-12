"use client";

import { useId, type ReactNode } from "react";
import {
  ArrowRightIcon,
  PlusIcon,
  RouteIcon,
  SettingsIcon,
  SoupIcon,
  TimerIcon,
  UtensilsIcon,
  LeafIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { DisplaySettings } from "@/components/shared/display-settings";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeader } from "@/components/shared/section-header";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { StatTile } from "@/components/shared/stat-tile";
import { RESCUE_STATUSES, StatusBadge } from "@/components/shared/status-badge";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";

export const SECTIONS = [
  { id: "colour", title: "designSystem.colours.title" },
  { id: "type", title: "designSystem.type.title" },
  { id: "buttons", title: "designSystem.buttons.title" },
  { id: "forms", title: "designSystem.forms.title" },
  { id: "badges", title: "designSystem.badges.title" },
  { id: "toasts", title: "designSystem.toasts.title" },
  { id: "cards", title: "designSystem.cards.title" },
  { id: "layout", title: "designSystem.layout.title" },
  { id: "modes", title: "designSystem.modes.title" },
] as const satisfies readonly { id: string; title: TranslationKey }[];

export function DocSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: TranslationKey;
  description: TranslationKey;
  children: ReactNode;
}) {
  const t = useT();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-12 space-y-6">
      <SectionHeader id={`${id}-title`} title={t(title)} description={t(description)} />
      {children}
    </section>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
      {children}
    </h3>
  );
}

/* ─────────────── Typography ─────────────── */

const TYPE_SCALE = [
  { key: "display", className: "text-4xl font-bold tracking-tight", spec: "36px · 2.25rem · 700" },
  { key: "h1", className: "text-3xl font-semibold tracking-tight", spec: "30px · 1.875rem · 600" },
  { key: "h2", className: "text-2xl font-semibold tracking-tight", spec: "24px · 1.5rem · 600" },
  { key: "h3", className: "text-xl font-semibold", spec: "20px · 1.25rem · 600" },
  { key: "bodyLarge", className: "text-lg", spec: "18px · 1.125rem · 400" },
  { key: "body", className: "text-base", spec: "16px · 1rem · 400" },
  { key: "small", className: "text-sm", spec: "14px · 0.875rem · 400" },
  { key: "caption", className: "text-xs", spec: "12px · 0.75rem · 400" },
] as const;

export function TypographySection() {
  const t = useT();
  return (
    <DocSection id="type" title="designSystem.type.title" description="designSystem.type.description">
      <ul className="divide-y rounded-xl bg-card ring-1 ring-foreground/10">
        {TYPE_SCALE.map((row) => (
          <li
            key={row.key}
            className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-4"
          >
            <div className="text-sm">
              <p className="font-medium">{t(`designSystem.type.scale.${row.key}`)}</p>
              <p className="font-mono text-xs text-muted-foreground">{row.spec}</p>
            </div>
            <p className={row.className}>{t("designSystem.type.sample")}</p>
          </li>
        ))}
      </ul>
      <div className="space-y-3">
        <Subheading>{t("designSystem.type.scripts")}</Subheading>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardDescription>{t("designSystem.type.sinhala")} · Noto Sans Sinhala</CardDescription>
            </CardHeader>
            <CardContent>
              <p lang="si" className="text-2xl">
                {t("designSystem.type.sinhalaSample")}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>{t("designSystem.type.tamil")} · Noto Sans Tamil</CardDescription>
            </CardHeader>
            <CardContent>
              <p lang="ta" className="text-2xl">
                {t("designSystem.type.tamilSample")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DocSection>
  );
}

/* ─────────────── Buttons ─────────────── */

const VARIANTS = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const SIZES = [
  { size: "xs", px: "44px" },
  { size: "sm", px: "44px" },
  { size: "default", px: "44px" },
  { size: "lg", px: "48px" },
] as const;
const ICON_SIZES = [
  { size: "icon-xs", px: "44px" },
  { size: "icon-sm", px: "44px" },
  { size: "icon", px: "44px" },
  { size: "icon-lg", px: "48px" },
] as const;

export function ButtonsSection() {
  const t = useT();
  return (
    <DocSection
      id="buttons"
      title="designSystem.buttons.title"
      description="designSystem.buttons.description"
    >
      <div className="space-y-3">
        <Subheading>{t("designSystem.buttons.variants")}</Subheading>
        <div className="flex flex-wrap items-center gap-3">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {t(`designSystem.buttons.variant.${variant}`)}
            </Button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <Subheading>{t("designSystem.buttons.sizes")}</Subheading>
        <div className="flex flex-wrap items-end gap-4">
          {SIZES.map(({ size, px }) => (
            <div key={size} className="flex flex-col items-start gap-1">
              <Button size={size}>{t(`designSystem.buttons.size.${size}`)}</Button>
              <span className="font-mono text-xs text-muted-foreground">
                {size} · {px}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <Subheading>{t("designSystem.buttons.icons")}</Subheading>
        <div className="flex flex-wrap items-end gap-4">
          {ICON_SIZES.map(({ size, px }) => (
            <div key={size} className="flex flex-col items-start gap-1">
              <Button size={size} variant="outline" aria-label={t("designSystem.buttons.add")}>
                <PlusIcon aria-hidden />
              </Button>
              <span className="font-mono text-xs text-muted-foreground">
                {size} · {px}
              </span>
            </div>
          ))}
          <div className="flex flex-col items-start gap-1">
            <Button>
              <PlusIcon data-icon="inline-start" aria-hidden />
              {t("designSystem.buttons.withIcon")}
            </Button>
            <span className="font-mono text-xs text-muted-foreground">{t("designSystem.buttons.iconFirst")}</span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <Button variant="secondary">
              {t("designSystem.buttons.next")}
              <ArrowRightIcon data-icon="inline-end" aria-hidden />
            </Button>
            <span className="font-mono text-xs text-muted-foreground">{t("designSystem.buttons.iconLast")}</span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <Subheading>{t("designSystem.buttons.states")}</Subheading>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled>{t("designSystem.buttons.disabled")}</Button>
          <Button variant="outline" disabled>
            {t("designSystem.buttons.disabled")}
          </Button>
          <Button variant="ghost" aria-label={t("designSystem.buttons.settings")} size="icon">
            <SettingsIcon aria-hidden />
          </Button>
        </div>
      </div>
    </DocSection>
  );
}

/* ─────────────── Form controls ─────────────── */

const STORAGE_OPTIONS = ["room", "hot", "chilled"] as const;
const PICKUP_OPTIONS = ["now", "thirty", "hour"] as const;

export function FormsSection() {
  const t = useT();
  const id = useId();
  const storageItems = STORAGE_OPTIONS.map((value) => ({
    value,
    label: t(`designSystem.forms.storageOptions.${value}`),
  }));

  return (
    <DocSection id="forms" title="designSystem.forms.title" description="designSystem.forms.description">
      <Card>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`${id}-name`}>{t("designSystem.forms.businessName")}</Label>
            <Input id={`${id}-name`} placeholder={t("designSystem.forms.businessNamePlaceholder")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`${id}-name-error`}>{t("designSystem.forms.businessName")}</Label>
            <Input
              id={`${id}-name-error`}
              aria-invalid
              aria-describedby={`${id}-name-error-msg`}
              defaultValue=""
            />
            <p id={`${id}-name-error-msg`} className="text-sm font-medium text-danger">
              {t("designSystem.forms.businessNameError")}
            </p>
          </div>
          <div className="space-y-2">
            <Label id={`${id}-storage`}>{t("designSystem.forms.storage")}</Label>
            <Select items={storageItems} defaultValue="room">
              <SelectTrigger aria-labelledby={`${id}-storage`} className="w-full">
                <SelectValue placeholder={t("designSystem.forms.storagePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {storageItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:row-span-2">
            <Label htmlFor={`${id}-notes`}>{t("designSystem.forms.notes")}</Label>
            <Textarea id={`${id}-notes`} placeholder={t("designSystem.forms.notesPlaceholder")} />
          </div>
          <fieldset className="space-y-1">
            <legend className="mb-1 text-sm font-medium">{t("designSystem.forms.allergens")}</legend>
            <Label className="flex min-h-11 items-center gap-3 text-base font-normal">
              <Checkbox defaultChecked />
              {t("designSystem.forms.nuts")}
            </Label>
            <Label className="flex min-h-11 items-center gap-3 text-base font-normal">
              <Checkbox />
              {t("designSystem.forms.dairy")}
            </Label>
          </fieldset>
          <fieldset className="space-y-1">
            <legend className="mb-1 text-sm font-medium">{t("designSystem.forms.pickup")}</legend>
            <RadioGroup defaultValue="thirty" className="gap-0">
              {PICKUP_OPTIONS.map((value) => (
                <Label key={value} className="flex min-h-11 items-center gap-3 text-base font-normal">
                  <RadioGroupItem value={value} />
                  {t(`designSystem.forms.pickupOptions.${value}`)}
                </Label>
              ))}
            </RadioGroup>
          </fieldset>
          <Label className="flex min-h-11 items-center justify-between gap-3 text-base font-normal">
            {t("designSystem.forms.voiceReminders")}
            <Switch defaultChecked />
          </Label>
        </CardContent>
      </Card>
    </DocSection>
  );
}

/* ─────────────── Badges ─────────────── */

const BADGE_VARIANTS = ["default", "secondary", "outline", "destructive"] as const;

export function BadgesSection() {
  const t = useT();
  return (
    <DocSection id="badges" title="designSystem.badges.title" description="designSystem.badges.description">
      <div className="space-y-3">
        <Subheading>{t("designSystem.badges.status")}</Subheading>
        <ul className="flex flex-wrap gap-3">
          {RESCUE_STATUSES.map((status) => (
            <li key={status} className="flex flex-col items-start gap-1">
              <StatusBadge status={status} />
              <span className="font-mono text-xs text-muted-foreground">{status}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-3">
        <Subheading>{t("designSystem.badges.ai")}</Subheading>
        <SimulatedBadge />
      </div>
      <div className="space-y-3">
        <Subheading>{t("designSystem.badges.base")}</Subheading>
        <div className="flex flex-wrap gap-3">
          {BADGE_VARIANTS.map((variant) => (
            <Badge key={variant} variant={variant}>
              {t(`designSystem.badges.variant.${variant}`)}
            </Badge>
          ))}
        </div>
      </div>
    </DocSection>
  );
}

/* ─────────────── Toasts ─────────────── */

export function ToastsSection() {
  const t = useT();
  return (
    <DocSection id="toasts" title="designSystem.toasts.title" description="designSystem.toasts.description">
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={() =>
            toast.success(t("designSystem.toasts.successTitle"), {
              description: t("designSystem.toasts.successBody"),
            })
          }
        >
          {t("designSystem.toasts.success")}
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.warning(t("designSystem.toasts.warningTitle"), {
              description: t("designSystem.toasts.warningBody"),
            })
          }
        >
          {t("designSystem.toasts.warning")}
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.error(t("designSystem.toasts.errorTitle"), {
              description: t("designSystem.toasts.errorBody"),
            })
          }
        >
          {t("designSystem.toasts.error")}
        </Button>
      </div>
    </DocSection>
  );
}

/* ─────────────── Cards & layout ─────────────── */

export function CardsSection() {
  const t = useT();
  return (
    <DocSection id="cards" title="designSystem.cards.title" description="designSystem.cards.description">
      <SectionHeader
        as="h3"
        title={t("designSystem.cards.sectionTitle")}
        description={t("designSystem.cards.sectionDescription")}
        action={
          <Button variant="outline" size="sm">
            {t("designSystem.cards.sectionAction")}
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile icon={UtensilsIcon} value="128" label={t("designSystem.cards.statMeals")} />
        <StatTile icon={TimerIcon} value="96%" label={t("designSystem.cards.statOnTime")} />
        <StatTile
          icon={LeafIcon}
          value="31 kg"
          label={t("designSystem.cards.statCo2")}
          estimate={t("designSystem.cards.statCo2Note")}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t("designSystem.cards.listingTitle")}</CardTitle>
            <CardDescription>{t("designSystem.cards.listingMeta")}</CardDescription>
            <CardAction>
              <StatusBadge status="matched" />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-2 text-base">
            <SimulatedBadge />
            <p>{t("designSystem.cards.listingBody")}</p>
          </CardContent>
          <CardFooter className="py-3">
            <Button className="w-full sm:w-auto">
              <SoupIcon data-icon="inline-start" aria-hidden />
              {t("designSystem.cards.listingAction")}
            </Button>
          </CardFooter>
        </Card>
        <EmptyState
          icon={RouteIcon}
          title={t("designSystem.cards.emptyTitle")}
          description={t("designSystem.cards.emptyBody")}
          action={<Button variant="outline">{t("designSystem.cards.emptyAction")}</Button>}
        />
      </div>
    </DocSection>
  );
}

/* ─────────────── Accessibility modes ─────────────── */

export function ModesSection() {
  const t = useT();
  return (
    <DocSection id="modes" title="designSystem.modes.title" description="designSystem.modes.description">
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>{t("settings.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <DisplaySettings />
        </CardContent>
      </Card>
    </DocSection>
  );
}
