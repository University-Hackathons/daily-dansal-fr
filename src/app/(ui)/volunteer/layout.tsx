import type { ReactNode } from "react";
import { RoleWorkspace } from "@/components/shared/role-workspace";

/** Volunteer workspace. No login (CLAUDE.md rule 1): the URL is the role. */
export default function VolunteerLayout({ children }: { children: ReactNode }) {
  return <RoleWorkspace role="volunteer">{children}</RoleWorkspace>;
}
