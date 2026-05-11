"use client";

import { useMemo, useState } from "react";

import { CodeTraceQuestion } from "@/components/code-trace-question";
import { PageFrame } from "@/components/page-frame";
import { useStudentProgress } from "@/hooks/use-stores";
import { getCodeTraceQuestions } from "@/lib/data";
import { recordAttempt } from "@/lib/storage";

export default function CodeTracePage() {
  const [, setProgress, hydrated] = useStudentProgress();
  const traceQuestions = useMemo(() => getCodeTraceQuestions(), []);
  const [index, setIndex] = useState(0);

  const question = traceQuestions[index];

  return (
    <PageFrame
      eyebrow="Code trace mode"
      title="Practice variable updates one step at a time."
      description="These App Lab JavaScript and AP pseudocode prompts focus on output prediction, list indexing, loops, and trace tables."
    >
      {!hydrated || !question ? (
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-slate-600">Loading trace practice…</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Trace question {index + 1} of {traceQuestions.length}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setIndex((current) => Math.max(0, current - 1))}
                disabled={index === 0}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() =>
                  setIndex((current) => Math.min(traceQuestions.length - 1, current + 1))
                }
                disabled={index >= traceQuestions.length - 1}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
          <CodeTraceQuestion
            key={question.id}
            question={question}
            onRecord={(correct) =>
              setProgress((current) =>
                recordAttempt(current, question.id, question.category, correct, "code-trace"),
              )
            }
          />
        </div>
      )}
    </PageFrame>
  );
}
