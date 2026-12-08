import type { Metadata } from "next";
import { translate } from "@/lib/i18n/translate";
import { LabView } from "./_components/lab-view";

export const metadata: Metadata = {
  title: `${translate("en", "lab.title")} · ${translate("en", "common.appName")}`,
  description: translate("en", "lab.note"),
};

/** Public page for judges: every simulated-AI rule, live, on synthetic data. */
export default function LabPage() {
  return <LabView />;
}
