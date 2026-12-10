"use client";

import { useState } from "react";
import { GraduationCapIcon } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SAFETY_QUIZ, type QuizAnswers } from "@/lib/engine/gamification";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import { useRescueStore } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

/**
 * Safe Starter: five food-safety questions (WHO Five Keys). All five right
 * unlocks the badge; wrong answers show the reason so it teaches, not tests.
 */
export function QuizDialog({ personId }: { personId: string }) {
  const t = useT();
  const submit = useRescueStore((s) => s.submitQuiz);
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [wrong, setWrong] = useState<string[] | null>(null);
  const answered = SAFETY_QUIZ.every((q) => answers[q.id] !== undefined);

  const check = () => {
    const result = submit(personId, answers, getDemoNow());
    setWrong(result);
    if (result.length === 0) {
      setOpen(false);
    } else {
      toast.warning(t("gamification.quiz.notYet", { right: SAFETY_QUIZ.length - result.length, total: SAFETY_QUIZ.length }));
    }
  };

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setAnswers({});
          setWrong(null);
        }
      }}
      trigger={
        <Button variant="outline" className="h-11">
          <GraduationCapIcon aria-hidden data-icon="inline-start" />
          {t("gamification.quiz.open")}
        </Button>
      }
      title={t("gamification.quiz.title")}
      description={t("gamification.quiz.description")}
      footer={
        <Button className="h-11" disabled={!answered} onClick={check}>
          {t("gamification.quiz.check")}
        </Button>
      }
    >
      <ol className="flex flex-col gap-6">
        {SAFETY_QUIZ.map((q, i) => {
          const isWrong = wrong?.includes(q.id);
          return (
            <li key={q.id}>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 font-medium">
                  {i + 1}. {t(`gamification.quiz.questions.${q.id}.q`)}
                </legend>
                <RadioGroup
                  value={answers[q.id] === undefined ? "" : String(answers[q.id])}
                  onValueChange={(v) => {
                    setAnswers((a) => ({ ...a, [q.id]: Number(v) }));
                    setWrong((w) => w?.filter((id) => id !== q.id) ?? null);
                  }}
                  className="flex flex-col gap-1"
                >
                  {q.options.map((o, idx) => (
                    <label key={o} className="flex min-h-11 cursor-pointer items-center gap-3">
                      <RadioGroupItem value={String(idx)} />
                      {t(`gamification.quiz.options.${o}`)}
                    </label>
                  ))}
                </RadioGroup>
                {isWrong ? (
                  <p className={cn("rounded-lg bg-warning/15 p-3 text-sm ring-1 ring-warning/40")} role="alert">
                    {t(`gamification.quiz.questions.${q.id}.why`)}
                  </p>
                ) : null}
              </fieldset>
            </li>
          );
        })}
      </ol>
    </ResponsiveDialog>
  );
}
