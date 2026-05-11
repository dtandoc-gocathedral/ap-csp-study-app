"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { AnswerReveal } from "@/components/answer-reveal";
import { PageFrame } from "@/components/page-frame";
import { QuestionCard } from "@/components/question-card";
import { useStudentProgress } from "@/hooks/use-stores";
import { buildPracticeSession, gradeQuestion } from "@/lib/practice";
import { recordAttempt } from "@/lib/storage";
import type { CategoryId, PracticeConfig } from "@/types/apcsp";

interface SessionResult {
  questionId: string;
  correct: boolean;
  category: string;
}

export function PracticeSessionClient({ config }: { config: PracticeConfig }) {
  const [progress, setProgress, hydrated] = useStudentProgress();

  if (!hydrated) {
    return (
      <PageFrame
        eyebrow="Practice session"
        title="Loading your question set"
        description="Pulling your local progress so the practice session can adapt to what you still need."
      >
        <div className="rounded-[2rem] bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-slate-600">Preparing your session…</p>
        </div>
      </PageFrame>
    );
  }

  return (
    <PracticeSessionRunner
      key={`${config.category}-${config.count}`}
      config={config}
      missedQuestionIds={progress.missedQuestionIds}
      onRecordAttempt={(questionId, category, correct) =>
        setProgress((current) => recordAttempt(current, questionId, category, correct, "practice"))
      }
    />
  );
}

function PracticeSessionRunner({
  config,
  missedQuestionIds,
  onRecordAttempt,
}: {
  config: PracticeConfig;
  missedQuestionIds: string[];
  onRecordAttempt: (questionId: string, category: CategoryId, correct: boolean) => void;
}) {
  const sessionQuestions = useMemo(
    () => buildPracticeSession(config, missedQuestionIds),
    [config, missedQuestionIds],
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<SessionResult[]>([]);

  const question = sessionQuestions[currentIndex];
  const finished = sessionQuestions.length > 0 && currentIndex >= sessionQuestions.length;
  const feedback = submitted && question ? gradeQuestion(question, answer) : null;

  const score = results.filter((result) => result.correct).length;
  const missedCategories = results
    .filter((result) => !result.correct)
    .reduce<Record<string, number>>((acc, result) => {
      acc[result.category] = (acc[result.category] ?? 0) + 1;
      return acc;
    }, {});

  if (!sessionQuestions.length) {
    return (
      <PageFrame
        eyebrow="Practice session"
        title="No questions matched this setup"
        description="Try another category or widen the pool to a mixed review session."
      >
        <Link
          href="/practice"
          className="inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
        >
          Back to practice setup
        </Link>
      </PageFrame>
    );
  }

  if (finished) {
    return (
      <PageFrame
        eyebrow="Practice summary"
        title={`Session complete: ${score} / ${results.length}`}
        description="Review what you missed, revisit the matching study guide section, and then try another set."
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Missed-topic summary</h2>
            <div className="mt-5 space-y-3">
              {Object.keys(missedCategories).length ? (
                Object.entries(missedCategories).map(([category, count]) => (
                  <div key={category} className="rounded-[1.5rem] bg-[var(--color-surface)] px-4 py-4">
                    <p className="font-semibold text-slate-950">
                      {category} • {count} missed
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Suggested next step: revisit the study guide and then try 5 more focused questions.
                    </p>
                  </div>
                ))
              ) : (
                <p className="rounded-[1.5rem] bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
                  Strong work. You cleared the whole set without missing a question.
                </p>
              )}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Next actions</h2>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/progress"
                className="rounded-full bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-[var(--color-gold)]"
              >
                Open Progress Review
              </Link>
              <Link
                href="/practice"
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800"
              >
                Build another session
              </Link>
              <Link
                href="/study"
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800"
              >
                Back to Study Guide
              </Link>
            </div>
          </div>
        </div>
      </PageFrame>
    );
  }

  return (
    <PageFrame
      eyebrow="Practice session"
      title={`Question ${currentIndex + 1} of ${sessionQuestions.length}`}
      description="Answer the question, check the explanation, and use the common mistake note to tighten your AP reasoning."
    >
      <div className="space-y-5">
        <QuestionCard question={question} answer={answer} onAnswerChange={setAnswer} disabled={submitted} />

        {!submitted ? (
          <button
            onClick={() => {
              const result = gradeQuestion(question, answer);
              setSubmitted(true);
              onRecordAttempt(question.id, question.category, result.isCorrect);
              setResults((current) => [
                ...current,
                {
                  questionId: question.id,
                  correct: result.isCorrect,
                  category: question.category,
                },
              ]);
            }}
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
          >
            Submit answer
          </button>
        ) : null}

        {submitted && feedback ? (
          <>
            <AnswerReveal question={question} status={feedback.status} message={feedback.message} />
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setAnswer("");
                  setSubmitted(false);
                  setCurrentIndex((index) => index + 1);
                }}
                className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Next question
              </button>
              <Link
                href={`/study/${question.category.toLowerCase()}`}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
              >
                Review this topic
              </Link>
            </div>
          </>
        ) : null}
      </div>
    </PageFrame>
  );
}
