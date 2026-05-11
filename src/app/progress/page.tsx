"use client";

import Link from "next/link";
import { useMemo } from "react";

import { CategoryCard } from "@/components/category-card";
import { PageFrame } from "@/components/page-frame";
import { useStudentProgress } from "@/hooks/use-stores";
import { topics } from "@/lib/data";
import {
  getCategoryProgress,
  getOverallAccuracy,
  getRecommendedNextAction,
  getSuggestedCategory,
  getWeakestCategory,
  getQuestion,
} from "@/lib/utils";

export default function ProgressPage() {
  const [progress, , hydrated] = useStudentProgress();

  const categoryProgress = useMemo(() => getCategoryProgress(progress), [progress]);
  const overallAccuracy = useMemo(() => getOverallAccuracy(progress), [progress]);
  const weakestCategory = useMemo(() => getWeakestCategory(progress), [progress]);
  const suggested = useMemo(() => getSuggestedCategory(progress), [progress]);
  const recommendation = useMemo(() => getRecommendedNextAction(progress), [progress]);

  return (
    <PageFrame
      eyebrow="Progress review"
      title="See what is improving and what still needs another pass."
      description="Everything on this page is stored locally in your browser: practice attempts, flashcards marked for review, missed questions, and your last study session."
    >
      {!hydrated ? (
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-slate-600">Loading local progress…</p>
        </div>
      ) : (
        <div className="space-y-8">
          <section className="grid gap-5 lg:grid-cols-4">
            <div className="rounded-[1.75rem] bg-slate-950 p-5 text-white">
              <p className="text-sm text-white/60">Overall accuracy</p>
              <p className="mt-2 text-4xl font-semibold">{Math.round(overallAccuracy)}%</p>
            </div>
            <div className="rounded-[1.75rem] bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.08)]">
              <p className="text-sm text-slate-500">Weakest category</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{weakestCategory}</p>
            </div>
            <div className="rounded-[1.75rem] bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.08)]">
              <p className="text-sm text-slate-500">Missed questions</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{progress.missedQuestionIds.length}</p>
            </div>
            <div className="rounded-[1.75rem] bg-white p-5 shadow-[0_18px_42px_rgba(15,23,42,0.08)]">
              <p className="text-sm text-slate-500">Last study session</p>
              <p className="mt-2 text-lg font-semibold text-slate-950">
                {progress.lastStudySessionDate
                  ? new Date(progress.lastStudySessionDate).toLocaleDateString()
                  : "No sessions yet"}
              </p>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Recommended next action</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{recommendation}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/practice/session?category=${suggested}&count=10`}
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
              >
                Start suggested practice
              </Link>
              <Link
                href={`/study/${suggested.toLowerCase()}`}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
              >
                Review study guide
              </Link>
            </div>
          </section>

          <section>
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
                Accuracy by category
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                AP exam category progress
              </h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
              {topics.map((topic) => {
                const progressEntry =
                  categoryProgress.find((entry) => entry.category === topic.id) ??
                  ({
                    category: topic.id,
                    attempted: 0,
                    correct: 0,
                    accuracy: 0,
                  } as const);

                return (
                  <CategoryCard
                    key={topic.id}
                    topic={topic}
                    progress={progressEntry}
                    suggested={topic.id === suggested}
                  />
                );
              })}
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Missed question review</h2>
            <div className="mt-5 space-y-4">
              {progress.missedQuestionIds.length ? (
                progress.missedQuestionIds.map((questionId) => {
                  const question = getQuestion(questionId);
                  if (!question) return null;
                  return (
                    <div key={questionId} className="rounded-[1.5rem] bg-[var(--color-surface)] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                        {question.category} • {question.questionType}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-900">{question.prompt}</p>
                      <p className="mt-3 text-sm text-slate-600">
                        <span className="font-semibold text-slate-900">Model answer:</span>{" "}
                        {question.correctAnswer}
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="rounded-[1.5rem] bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
                  No missed questions are saved right now. Run a new practice set to generate mistake review.
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </PageFrame>
  );
}
