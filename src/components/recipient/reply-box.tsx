"use client";

import { useId, useState, type FormEvent } from "react";
import { MinusIcon, PlusIcon, SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BATH_MAX } from "@/lib/engine/sms-reply";
import { smsSegments } from "@/lib/engine/sms";
import { useT } from "@/lib/i18n/use-t";
import { PHONE_REPLY_MAX } from "@/lib/store/rescue-store";

const QUICK = ["SI", "TA", "EN", "HELP", "STOP"] as const;

/**
 * Reply area: free text (one SMS, 160 characters) plus quick replies. BATH
 * has a small stepper for the number of plates. Every reply is a plain SMS.
 */
export function ReplyBox({ onSend, disabled }: { onSend: (text: string) => void; disabled?: boolean }) {
  const t = useT();
  const id = useId();
  const [text, setText] = useState("");
  const [plates, setPlates] = useState(2);
  const seg = smsSegments(text);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">{t("sms.reply.quick")}</legend>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border" role="group" aria-label={t("sms.reply.plates")}>
            <Button
              type="button"
              variant="ghost"
              className="size-11 rounded-e-none"
              aria-label={t("sms.reply.fewer")}
              disabled={disabled || plates <= 1}
              onClick={() => setPlates((p) => Math.max(1, p - 1))}
            >
              <MinusIcon aria-hidden />
            </Button>
            <output aria-live="polite" className="w-8 text-center font-semibold tabular-nums">
              {plates}
            </output>
            <Button
              type="button"
              variant="ghost"
              className="size-11 rounded-s-none"
              aria-label={t("sms.reply.more")}
              disabled={disabled || plates >= BATH_MAX}
              onClick={() => setPlates((p) => Math.min(BATH_MAX, p + 1))}
            >
              <PlusIcon aria-hidden />
            </Button>
          </div>
          <Button type="button" className="h-11 font-mono" disabled={disabled} onClick={() => onSend(`BATH ${plates}`)}>
            BATH {plates}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK.map((k) => (
            <Button key={k} type="button" variant="outline" className="h-11 min-w-14 font-mono" disabled={disabled} onClick={() => onSend(k)}>
              {k}
            </Button>
          ))}
        </div>
      </fieldset>

      <form onSubmit={submit} className="flex flex-col gap-1">
        <label htmlFor={`${id}-text`} className="text-sm font-medium">
          {t("sms.reply.label")}
        </label>
        <div className="flex gap-2">
          <Input
            id={`${id}-text`}
            value={text}
            maxLength={PHONE_REPLY_MAX}
            autoComplete="off"
            placeholder={t("sms.reply.placeholder")}
            aria-describedby={`${id}-count`}
            className="h-11"
            onChange={(e) => setText(e.target.value)}
          />
          <Button type="submit" className="h-11" disabled={disabled || !text.trim()}>
            <SendIcon aria-hidden data-icon="inline-start" />
            {t("sms.reply.send")}
          </Button>
        </div>
        <p id={`${id}-count`} className="text-xs text-muted-foreground tabular-nums">
          {t("sms.count", { length: seg.length, limit: seg.perMessage })}
        </p>
      </form>
    </div>
  );
}
