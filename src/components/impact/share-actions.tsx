"use client";

import { useState, useSyncExternalStore, type RefObject } from "react";
import { DownloadIcon, Share2Icon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

const noop = () => () => {};
/** Web Share API support, checked on the client only (false while prerendering). */
const useCanShare = () =>
  useSyncExternalStore(
    noop,
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
    () => false,
  );

/** Render the card to a PNG. html-to-image loads on demand (CLAUDE.md rule 9). */
async function renderPng(node: HTMLElement): Promise<Blob> {
  const { toBlob } = await import("html-to-image");
  const backgroundColor = getComputedStyle(node).backgroundColor;
  const blob = await toBlob(node, { pixelRatio: 2, backgroundColor, cacheBust: true });
  if (!blob) throw new Error("empty image");
  return blob;
}

export interface ShareActionsProps {
  target: RefObject<HTMLElement | null>;
  fileName: string;
  shareTitle: string;
  shareText: string;
  className?: string;
}

/**
 * "Download image" always; "Share" only where the Web Share API exists
 * (most phones). Sharing sends the image when the browser accepts files,
 * otherwise just the text.
 */
export function ShareActions({ target, fileName, shareTitle, shareText, className }: ShareActionsProps) {
  const t = useT();
  const canShare = useCanShare();
  const [busy, setBusy] = useState<"download" | "share" | null>(null);

  const download = async () => {
    if (!target.current) return;
    setBusy("download");
    try {
      const blob = await renderPng(target.current);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success(t("impact.card.downloaded"));
    } catch {
      toast.error(t("impact.card.downloadFailed"));
    } finally {
      setBusy(null);
    }
  };

  const share = async () => {
    if (!target.current) return;
    setBusy("share");
    try {
      let data: ShareData = { title: shareTitle, text: shareText };
      try {
        const file = new File([await renderPng(target.current)], fileName, { type: "image/png" });
        if (navigator.canShare?.({ files: [file] })) data = { ...data, files: [file] };
      } catch {
        // No image: share the text alone.
      }
      await navigator.share(data);
    } catch (error) {
      // Closing the share sheet isn't an error.
      if (!(error instanceof DOMException && error.name === "AbortError")) toast.error(t("impact.card.shareFailed"));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row", className)}>
      <Button size="lg" className="h-11" onClick={download} disabled={busy !== null}>
        <DownloadIcon aria-hidden data-icon="inline-start" />
        {busy === "download" ? t("impact.card.making") : t("impact.card.download")}
      </Button>
      {canShare ? (
        <Button size="lg" variant="outline" className="h-11" onClick={share} disabled={busy !== null}>
          <Share2Icon aria-hidden data-icon="inline-start" />
          {busy === "share" ? t("impact.card.making") : t("impact.card.share")}
        </Button>
      ) : null}
    </div>
  );
}
