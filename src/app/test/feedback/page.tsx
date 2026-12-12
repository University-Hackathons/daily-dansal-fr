import type { Metadata } from "next";
import { FeedbackForm } from "@/components/usability/feedback-form";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "usability.feedback.title")} · ${translate("en", "common.appName")}`,
};

export default function TestFeedbackPage() {
  return <FeedbackForm />;
}
