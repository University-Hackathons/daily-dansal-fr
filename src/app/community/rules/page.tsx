import type { Metadata } from "next";
import { RulesView } from "@/components/gamification/rules-view";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "community.rules.title")} · ${translate("en", "common.appName")}`,
};

/** "How points work". */
export default function RulesPage() {
  return <RulesView />;
}
