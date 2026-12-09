"use client";

import { QuickListForm } from "@/components/donor/quick-list/quick-list-form";
import { PageContainer } from "@/components/shared/layout";
import { useT } from "@/lib/i18n/use-t";

/** Donor quick list: centred max-w-2xl card from 768px, full width on phones. */
export default function NewListingPage() {
  const t = useT();
  return (
    <PageContainer width="narrow">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight">{t("donor.new.title")}</h2>
          <p className="text-muted-foreground">{t("donor.new.description")}</p>
        </header>
        <QuickListForm />
      </div>
    </PageContainer>
  );
}
