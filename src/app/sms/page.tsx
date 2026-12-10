import type { Metadata } from "next";
import { SmsInbox } from "@/components/recipient/sms-inbox";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "sms.title")} · ${translate("en", "common.appName")}`,
};

/** What Kamala's shared basic phone receives. No login, no account. */
export default function SmsPage() {
  return <SmsInbox />;
}
