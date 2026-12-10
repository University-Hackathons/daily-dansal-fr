import { Suspense, type ReactNode } from "react";
import { RoleWorkspace } from "@/components/shared/role-workspace";

/**
 * Volunteer workspace. No login (CLAUDE.md rule 1): the URL is the role.
 * Suspense lets the dynamic route (/volunteer/active/[id]) read the pathname
 * at request time under cacheComponents.
 */
export default function VolunteerLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <RoleWorkspace role="volunteer">{children}</RoleWorkspace>
    </Suspense>
  );
}
