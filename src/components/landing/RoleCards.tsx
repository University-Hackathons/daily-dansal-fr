"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRightIcon, MessageSquareTextIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useT } from "@/lib/i18n/use-t";
import { DASHBOARD_BY_ROLE, ROLE_ICONS } from "@/lib/navigation";

interface RoleCard {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Workspace link; the recipient has none (SMS only, no app). */
  href?: string;
  linkLabel?: string;
  note?: string;
}

/**
 * The four people in one rescue. The recipient card never names or pictures a
 * person (CLAUDE.md rules 5–6): it describes the SMS channel instead.
 */
export function RoleCards() {
  const t = useT();
  const roles: RoleCard[] = [
    {
      id: "donor",
      title: t("landing.roles.donorTitle"),
      description: t("landing.roles.donorDescription"),
      icon: ROLE_ICONS.donor,
      href: DASHBOARD_BY_ROLE.donor,
      linkLabel: t("landing.roles.donorLink"),
    },
    {
      id: "volunteer",
      title: t("landing.roles.volunteerTitle"),
      description: t("landing.roles.volunteerDescription"),
      icon: ROLE_ICONS.volunteer,
      href: DASHBOARD_BY_ROLE.volunteer,
      linkLabel: t("landing.roles.volunteerLink"),
    },
    {
      id: "host",
      title: t("landing.roles.hostTitle"),
      description: t("landing.roles.hostDescription"),
      icon: ROLE_ICONS.host,
      href: DASHBOARD_BY_ROLE.host,
      linkLabel: t("landing.roles.hostLink"),
    },
    {
      id: "recipient",
      title: t("landing.roles.recipientTitle"),
      description: t("landing.roles.recipientDescription"),
      icon: MessageSquareTextIcon,
      note: t("landing.roles.recipientNote"),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("landing.roles.title")}
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          {t("landing.roles.description")}
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {roles.map(({ id, title, description, icon: Icon, href, linkLabel, note }) => (
          <li key={id}>
            <Card className="relative h-full gap-0 bg-card p-6 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
              <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="text-lg font-semibold break-words text-foreground">{title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{description}</p>
              {href && linkLabel ? (
                <Link
                  href={href}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-3 text-sm font-semibold text-primary underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {linkLabel}
                  <ArrowRightIcon aria-hidden className="size-4" />
                </Link>
              ) : (
                <p className="mt-auto pt-4 text-sm font-medium text-muted-foreground">{note}</p>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
