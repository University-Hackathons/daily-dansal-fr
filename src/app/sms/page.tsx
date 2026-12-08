import type { Metadata } from "next";
import { translate } from "@/lib/i18n/translate";
import { SmsPlaceholder } from "./_components/sms-placeholder";

export const metadata: Metadata = {
  title: `${translate("en", "sms.title")} · ${translate("en", "common.appName")}`,
};

/** Recipient SMS inbox (placeholder; built in a later step). */
export default function SmsPage() {
  return <SmsPlaceholder />;
}
