"use client";

import { useState } from "react";

import { AnswerReveal } from "@/components/answer-reveal";
import { QuestionCard } from "@/components/question-card";
import { TraceTable } from "@/components/trace-table";
import { gradeQuestion } from "@/lib/practice";
import type { QuestionRecord } from "@/types/apcsp";

interface CodeTraceQuestionProps {
  question: QuestionRecord;
  onRecord?: (correct: boolean) => void;
}

export function CodeTraceQuestion({ question, onRecord }: CodeTraceQuestionProps) {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showTrace, setShowTrace] = useState(false);

  const result = submitted ? gradeQuestion(question, answer) : null;

  return (
    <div className="space-y-5">
      <QuestionCard
        question={question}
        answer={answer}
        onAnswerChange={setAnswer}
        disabled={submitted}
      />

      <div className="flex flex-wrap gap-3">
        {!submitted ? (
          <button
            onClick={() => {
              const nextResult = gradeQuestion(question, answer);
              setSubmitted(true);
              onRecord?.(nextResult.isCorrect);
            }}
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)] transition hover:-translate-y-0.5"
          >
            Submit trace answer
          </button>
        ) : (
          <>
            <button
              onClick={() => setShowTrace((value) => !value)}
              className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              {showTrace ? "Hide Trace Table" : "Show Trace Table"}
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setShowTrace(false);
                setAnswer("");
              }}
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Try another trace
            </button>
          </>
        )}
      </div>

      {submitted && result ? (
        <AnswerReveal question={question} status={result.status} message={result.message} />
      ) : null}

      {submitted && showTrace && question.traceTable?.length ? (
        <TraceTable rows={question.traceTable} />
      ) : null}
    </div>
  );
}
