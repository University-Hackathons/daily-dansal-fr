import type { Metadata } from "next";
import { TestLanding } from "@/components/usability/test-landing";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "usability.title")} · ${translate("en", "common.appName")}`,
};

/** Usability testing (moderated sessions) and the guided demo for the video. */
export default function TestPage() {
  return <TestLanding />;
}
