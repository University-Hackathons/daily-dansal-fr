"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircleIcon } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

const QUICK_REPLIES = ["ready", "backDoor", "late"] as const;
type QuickReply = (typeof QUICK_REPLIES)[number];

/** How long the simulated volunteer takes to answer. */
export const CHAT_REPLY_MS = 1200;

interface ChatMessage {
  id: number;
  from: "donor" | "volunteer";
  reply: QuickReply;
}

/**
 * "Message volunteer": a simulated chat with three quick replies. Nothing is
 * sent anywhere; the volunteer's answer is a fixed reply after a moment.
 */
export function MessageDialog({ volunteerName }: { volunteerName: string }) {
  const t = useT();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const pending = useRef<number[]>([]);

  useEffect(() => () => pending.current.forEach((id) => window.clearTimeout(id)), []);

  const send = (reply: QuickReply) => {
    setMessages((list) => [...list, { id: list.length, from: "donor", reply }]);
    toast.success(t("donor.rescue.chat.sent"));
    pending.current.push(
      window.setTimeout(
        () => setMessages((list) => [...list, { id: list.length, from: "volunteer", reply }]),
        CHAT_REPLY_MS,
      ),
    );
  };

  return (
    <ResponsiveDialog
      trigger={
        <Button variant="outline" className="h-11 w-full">
          <MessageCircleIcon aria-hidden data-icon="inline-start" />
          {t("donor.rescue.chat.open", { name: volunteerName })}
        </Button>
      }
      title={t("donor.rescue.chat.title", { name: volunteerName })}
      description={t("donor.rescue.chat.description")}
    >
      <div className="flex flex-col gap-4">
        <ol
          aria-live="polite"
          aria-label={t("donor.rescue.chat.log")}
          className="flex max-h-72 min-h-32 flex-col gap-2 overflow-y-auto rounded-lg bg-muted/50 p-3"
        >
          {messages.length === 0 ? (
            <li className="m-auto text-center text-sm text-muted-foreground">{t("donor.rescue.chat.empty")}</li>
          ) : (
            messages.map((m) => (
              <li
                key={m.id}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                  m.from === "donor"
                    ? "self-end rounded-br-sm bg-primary text-primary-foreground"
                    : "self-start rounded-bl-sm bg-card ring-1 ring-foreground/10",
                )}
              >
                <span className="sr-only">
                  {m.from === "donor" ? t("donor.rescue.chat.you") : volunteerName}:{" "}
                </span>
                {m.from === "donor"
                  ? t(`donor.rescue.chat.replies.${m.reply}`)
                  : t(`donor.rescue.chat.answers.${m.reply}`)}
              </li>
            ))
          )}
        </ol>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">{t("donor.rescue.chat.quick")}</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_REPLIES.map((reply) => (
              <Button key={reply} variant="secondary" className="h-11" onClick={() => send(reply)}>
                {t(`donor.rescue.chat.replies.${reply}`)}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </ResponsiveDialog>
  );
}
