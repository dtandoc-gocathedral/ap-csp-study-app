"use client";

import Link from "next/link";
import { useMemo } from "react";

import { CategoryCard } from "@/components/category-card";
import { ModeSelector } from "@/components/mode-selector";
import { PageFrame } from "@/components/page-frame";
import { ProgressBar } from "@/components/progress-bar";
import { useStudentProgress } from "@/hooks/use-stores";
import { topics } from "@/lib/data";
import {
  getCategoryProgress,
  getOverallAccuracy,
  getRecommendedNextAction,
  getSuggestedCategory,
} from "@/lib/utils";

export default function HomePage() {
  const [progress, , hydrated] = useStudentProgress();

  const categoryProgress = useMemo(() => getCategoryProgress(progress), [progress]);
  const suggested = useMemo(() => getSuggestedCategory(progress), [progress]);
  const overallAccuracy = useMemo(() => getOverallAccuracy(progress), [progress]);
  const recommendedAction = useMemo(
    () => getRecommendedNextAction(progress),
    [progress],
  );

  return (
    <PageFrame
      eyebrow="AP CSP review companion"
      title="Build confidence across all five Big Ideas before the AP exam."
      description="Use guided study, adaptive practice, code tracing, flashcards, and the classroom relay race game to review the concepts that show up most often on AP CSP."
    >
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_26px_70px_rgba(15,23,42,0.24)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-gold)]/80">
            Student snapshot
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-sm text-white/60">Questions attempted</p>
              <p className="mt-2 text-4xl font-semibold">{progress.attemptHistory.length}</p>
            </div>
            <div>
              <p className="text-sm text-white/60">Overall accuracy</p>
              <p className="mt-2 text-4xl font-semibold">{Math.round(overallAccuracy)}%</p>
            </div>
            <div>
              <p className="text-sm text-white/60">Flashcards to review</p>
              <p className="mt-2 text-4xl font-semibold">{progress.flashcardReviewIds.length}</p>
            </div>
          </div>
          <ProgressBar
            value={overallAccuracy}
            label="Practice accuracy"
            className="mt-8"
            colorClassName="bg-[linear-gradient(90deg,#ffd54a,#86efac)]"
          />
          <p className="mt-6 text-sm leading-7 text-white/78">{recommendedAction}</p>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_54px_rgba(15,23,42,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Suggested next move
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            {topics.find((topic) => topic.id === suggested)?.label ?? "Algorithms and Programming"}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            The app recommends this review area based on your practice history, missed questions,
            and which exam categories still need attention.
          </p>
          <div className="mt-6 space-y-3">
            <Link
              href={`/study/${suggested.toLowerCase()}`}
              className="flex items-center justify-between rounded-[1.5rem] bg-[var(--color-surface)] px-4 py-4 text-sm font-semibold text-slate-900"
            >
              Study the topic
              <span>→</span>
            </Link>
            <Link
              href={`/practice/session?category=${suggested}&count=10`}
              className="flex items-center justify-between rounded-[1.5rem] bg-[var(--color-gold)] px-4 py-4 text-sm font-semibold text-slate-950"
            >
              Start a 10-question set
              <span>→</span>
            </Link>
            <Link
              href="/progress"
              className="flex items-center justify-between rounded-[1.5rem] border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-800"
            >
              Review missed questions
              <span>→</span>
            </Link>
          </div>
          {!hydrated ? (
            <p className="mt-4 text-xs text-slate-400">Loading your local progress…</p>
          ) : null}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
              Main modes
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">
              Switch between study, practice, and classroom game play
            </h2>
          </div>
        </div>
        <ModeSelector
          items={[
            {
              href: "/study",
              eyebrow: "Guided study",
              title: "Study Guide",
              description:
                "Read student-friendly explanations, AP wording traps, examples, and quick self-check prompts by category.",
            },
            {
              href: "/practice",
              eyebrow: "Adaptive practice",
              title: "Practice Mode",
              description:
                "Choose a category or mixed review, answer one question at a time, and get immediate feedback with mistake review.",
            },
            {
              href: "/flashcards",
              eyebrow: "Vocabulary",
              title: "Flashcards",
              description:
                "Review core AP CSP terms with tracked 'I knew this' and 'Review again' actions stored locally.",
            },
            {
              href: "/relay",
              eyebrow: "Teacher-ready",
              title: "Relay Race Game",
              description:
                "Run the five-round classroom game, project the scoreboard, and finish with a lightning tiebreaker.",
            },
          ]}
        />
      </section>

      <section className="mt-8">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
            AP CSP Big Ideas
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            Track progress by exam category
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
    </PageFrame>
  );
}
