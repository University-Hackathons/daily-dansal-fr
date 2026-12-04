import type { ReactNode } from "react";
import { RoleWorkspace } from "@/components/shared/role-workspace";

/** Donor workspace. No login (CLAUDE.md rule 1): the URL is the role. */
export default function DonorLayout({ children }: { children: ReactNode }) {
  return <RoleWorkspace role="donor">{children}</RoleWorkspace>;
}
