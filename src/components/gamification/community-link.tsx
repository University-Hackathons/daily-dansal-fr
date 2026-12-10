"use client";

import Link from "next/link";
import { UsersIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/** Links from a profile to the community page and "How points work". */
export function CommunityLinks() {
  const t = useT();
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/community" className={cn(buttonVariants({ variant: "outline" }), "h-11")}>
        <UsersIcon aria-hidden data-icon="inline-start" />
        {t("gamification.links.community")}
      </Link>
      <Link href="/community/rules" className={cn(buttonVariants({ variant: "ghost" }), "h-11 underline underline-offset-4")}>
        {t("gamification.links.rules")}
      </Link>
    </div>
  );
}
