"use client";

import { REPLY_KEYWORDS, BATH_MAX, type ReplyKeyword } from "@/lib/engine/sms-reply";
import { useT } from "@/lib/i18n/use-t";

/** The reply keywords and what each one does (side panel on desktop, collapsible on mobile). */
export function KeywordList() {
  const t = useT();
  return (
    <dl className="flex flex-col gap-3">
      {REPLY_KEYWORDS.map((k: ReplyKeyword) => (
        <div key={k} className="flex flex-col gap-0.5">
          <dt>
            <kbd className="rounded-md border bg-muted px-1.5 py-0.5 font-mono text-sm font-semibold">
              {k === "BATH" ? t("sms.help.bathKeyword") : k}
            </kbd>
          </dt>
          <dd className="text-sm text-muted-foreground">{t(`sms.help.keywords.${k}`, { max: BATH_MAX })}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Privacy and cost notes under the keyword list. */
export function KeywordNotes() {
  const t = useT();
  return (
    <ul className="flex list-disc flex-col gap-2 ps-5 text-sm text-muted-foreground">
      <li>{t("sms.help.notes.demand")}</li>
      <li>{t("sms.help.notes.language")}</li>
      <li>{t("sms.help.notes.privacy")}</li>
    </ul>
  );
}
