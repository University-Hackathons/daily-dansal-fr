import type { Metadata } from "next";
import { CommunityView } from "@/components/gamification/community-view";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "community.title")} · ${translate("en", "common.appName")}`,
};

/** Neighbourhood goals and the team league (no individual ranking). */
export default function CommunityPage() {
  return <CommunityView />;
}
