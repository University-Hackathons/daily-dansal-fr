import type { Metadata } from "next";
import { ResultsView } from "@/components/usability/results-view";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "usability.results.title")} · ${translate("en", "common.appName")}`,
};

export default function TestResultsPage() {
  return <ResultsView />;
}
