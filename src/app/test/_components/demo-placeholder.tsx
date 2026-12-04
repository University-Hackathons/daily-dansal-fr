"use client";

import Link from "next/link";
import { ArrowLeftIcon, PlayIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";

export function DemoPlaceholder() {
  const t = useT();
  return (
    <main id="main" className="flex flex-1 px-4 py-12 sm:px-6">
      <PageContainer width="narrow" title={t("demo.title")}>
        <EmptyState
          icon={PlayIcon}
          title={t("common.comingSoon")}
          description={t("demo.description")}
          action={
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              <ArrowLeftIcon aria-hidden />
              {t("demo.backHome")}
            </Link>
          }
        />
      </PageContainer>
    </main>
  );
}
