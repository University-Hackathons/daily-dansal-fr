"use client";

import { useEffect, useState } from "react";
import { MicIcon, SquareIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";

/** Simulated recordings stop by themselves after this many seconds. */
export const VOICE_NOTE_SECONDS = 8;

const clock = (seconds: number) => `0:${String(seconds).padStart(2, "0")}`;

export interface VoiceRecorderProps {
  /** Length of the recorded note in seconds, or null if none. */
  seconds: number | null;
  onRecorded: (seconds: number) => void;
  onRemove: () => void;
}

/**
 * "Record voice note" — simulated. A timer runs to 0:08 (or until Stop);
 * no microphone is opened and no audio is kept.
 */
export function VoiceRecorder({ seconds, onRecorded, onRemove }: VoiceRecorderProps) {
  const t = useT();
  const [elapsed, setElapsed] = useState<number | null>(null);
  const recording = elapsed !== null;

  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setElapsed((s) => (s === null ? s : s + 1)), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  useEffect(() => {
    if (elapsed === null || elapsed < VOICE_NOTE_SECONDS) return;
    const id = window.setTimeout(() => {
      setElapsed(null);
      onRecorded(VOICE_NOTE_SECONDS);
    }, 0);
    return () => window.clearTimeout(id);
  }, [elapsed, onRecorded]);

  const stop = () => {
    const length = Math.max(1, elapsed ?? 1);
    setElapsed(null);
    onRecorded(length);
  };

  return (
    <div className="flex flex-col gap-2">
      {recording ? (
        <div className="flex flex-wrap items-center gap-3">
          <p role="status" className="flex items-center gap-2 text-sm font-medium tabular-nums">
            <span aria-hidden className="size-2.5 rounded-full bg-destructive motion-safe:animate-pulse" />
            {t("donor.new.capture.voiceRecording", { time: clock(elapsed) })}
          </p>
          <Button type="button" variant="outline" className="h-11" onClick={stop}>
            <SquareIcon aria-hidden data-icon="inline-start" />
            {t("donor.new.capture.voiceStop")}
          </Button>
        </div>
      ) : seconds !== null ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm font-medium tabular-nums">
            <MicIcon aria-hidden className="size-4" />
            {t("donor.new.capture.voiceDone", { time: clock(seconds) })}
          </p>
          <Button type="button" variant="ghost" className="h-11" onClick={onRemove}>
            <Trash2Icon aria-hidden data-icon="inline-start" />
            {t("donor.new.capture.voiceRemove")}
          </Button>
        </div>
      ) : (
        <Button type="button" variant="outline" className="h-11 self-start max-sm:self-stretch" onClick={() => setElapsed(0)}>
          <MicIcon aria-hidden data-icon="inline-start" />
          {t("donor.new.capture.voice")}
        </Button>
      )}
      <p className="text-xs text-muted-foreground">{t("donor.new.capture.voiceSimulated")}</p>
    </div>
  );
}
