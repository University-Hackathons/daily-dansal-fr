import type { Metadata } from "next";
import { translate } from "@/lib/i18n/translate";
import { DesignSystemView } from "./_components/design-system-view";

export const metadata: Metadata = {
  title: `${translate("en", "designSystem.title")} · ${translate("en", "common.appName")}`,
};

export default function DesignSystemPage() {
  return <DesignSystemView />;
}
