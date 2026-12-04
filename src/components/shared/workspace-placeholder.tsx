"use client";

import { usePathname } from "next/navigation";
import { ConstructionIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { useT } from "@/lib/i18n/use-t";
import { ROLE_LABELS, ROLE_PERSONAS, findNavItem, roleFromPath } from "@/lib/navigation";

/** Stand-in for workspace screens that haven't been built yet. */
export function WorkspacePlaceholder() {
  const t = useT();
  const pathname = usePathname();
  const role = roleFromPath(pathname) ?? "donor";
  const item = findNavItem(pathname);
  const persona = ROLE_PERSONAS[role];

  return (
    <PageContainer
      title={item ? t(item.label) : t(ROLE_LABELS[role])}
      description={`${t("workspace.viewingAs")} ${t(persona.name)} · ${t(persona.detail)}`}
    >
      <EmptyState
        icon={ConstructionIcon}
        title={t("workspace.placeholderTitle")}
        description={t("workspace.placeholderBody")}
      />
    </PageContainer>
  );
}
