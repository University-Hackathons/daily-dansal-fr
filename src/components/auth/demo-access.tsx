"use client";

import Link from "next/link";
import { ArrowRightIcon, MessageSquareTextIcon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";
import { DASHBOARD_BY_ROLE, ROLE_ICONS, ROLE_LABELS, ROLE_PERSONAS, ROLES } from "@/lib/navigation";

/**
 * "Continue as …" buttons for each role, naming the demo persona. Reviewers
 * can open any workspace without creating an account (no-login journey in
 * CLAUDE.md). Recipients get a note instead: they never need an account.
 */
export function DemoAccess() {
  const t = useT();

  return (
    <section aria-labelledby="demo-access-title" className="grid gap-3">
      <div>
        <h2 id="demo-access-title" className="text-base font-semibold text-foreground">
          {t("auth.demo.title")}
        </h2>
        <p className="text-sm text-muted-foreground">{t("auth.demo.description")}</p>
      </div>
      <ul className="grid gap-2">
        {ROLES.map((role) => {
          const Icon = ROLE_ICONS[role];
          const persona = ROLE_PERSONAS[role];
          return (
            <li key={role}>
              <Link
                href={DASHBOARD_BY_ROLE[role]}
                className="group flex min-h-11 items-center gap-3 rounded-lg border border-foreground/10 high-contrast:border-border bg-card px-3 py-2.5 text-left no-underline transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="grid min-w-0 flex-1 leading-tight">
                  <span className="font-medium text-foreground">
                    {t("auth.demo.continueAs", { role: t(ROLE_LABELS[role]) })}
                  </span>
                  <span className="truncate text-sm text-muted-foreground">
                    {t(persona.name)} · {t(persona.detail)}
                  </span>
                </span>
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="flex gap-2 rounded-lg bg-muted px-3 py-2.5 text-sm text-muted-foreground">
        <MessageSquareTextIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
        <span>{t("auth.demo.recipientNote")}</span>
      </p>
    </section>
  );
}
