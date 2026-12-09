import { Suspense, type ReactNode } from "react";
import { RoleWorkspace } from "@/components/shared/role-workspace";

/**
 * Donor workspace. No login (CLAUDE.md rule 1): the URL is the role.
 * Suspense lets dynamic routes (/donor/rescue/[id]) read the pathname at
 * request time under cacheComponents; static routes still prerender fully.
 */
export default function DonorLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <RoleWorkspace role="donor">{children}</RoleWorkspace>
    </Suspense>
  );
}
