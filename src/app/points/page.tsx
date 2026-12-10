import type { Metadata } from "next";
import { PointsList } from "@/components/recipient/points-list";
import { translate } from "@/lib/i18n/translate";

export const metadata: Metadata = {
  title: `${translate("en", "publicPoints.title")} · ${translate("en", "common.appName")}`,
};

/** Public list of tonight's Dansal Points. No login, no tracking, no location request. */
export default function PointsPage() {
  return <PointsList />;
}
