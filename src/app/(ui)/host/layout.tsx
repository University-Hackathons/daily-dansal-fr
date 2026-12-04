import type { ReactNode } from "react";
import { RoleWorkspace } from "@/components/shared/role-workspace";

/** Host workspace. No login (CLAUDE.md rule 1): the URL is the role. */
export default function HostLayout({ children }: { children: ReactNode }) {
  return <RoleWorkspace role="host">{children}</RoleWorkspace>;
}
