"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { PageFrame } from "@/components/page-frame";
import { topics } from "@/lib/data";
import { questionCountLabel } from "@/lib/utils";

const counts = [5, 10, 20, 0];

export default function PracticePage() {
  const [category, setCategory] = useState<string>("MIXED");
  const [count, setCount] = useState<number>(10);

  const href = useMemo(() => {
    const countValue = count === 0 ? "all" : String(count);
    return `/practice/session?category=${category}&count=${countValue}`;
  }, [category, count]);

  return (
    <PageFrame
      eyebrow="Practice mode"
      title="Build a targeted question set in seconds."
      description="Choose one AP CSP category or mix them together. The app gives immediate feedback, highlights common mistakes, and suggests what to review next."
    >
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <h2 className="text-2xl font-semibold text-slate-950">1. Choose a category</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => setCategory("MIXED")}
              className={`rounded-[1.5rem] px-4 py-4 text-left ${
                category === "MIXED"
                  ? "bg-slate-950 text-[var(--color-gold)]"
                  : "border border-slate-200 bg-[var(--color-surface)] text-slate-900"
              }`}
            >
              <p className="font-semibold">Mixed Review</p>
              <p className="mt-2 text-sm opacity-80">
                Pull from all five Big Ideas for exam-style switching.
              </p>
            </button>
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setCategory(topic.id)}
                className={`rounded-[1.5rem] px-4 py-4 text-left ${
                  category === topic.id
                    ? "bg-slate-950 text-[var(--color-gold)]"
                    : "border border-slate-200 bg-[var(--color-surface)] text-slate-900"
                }`}
              >
                <p className="font-semibold">
                  {topic.id} • {topic.label}
                </p>
                <p className="mt-2 text-sm opacity-80">{topic.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <h2 className="text-2xl font-semibold text-slate-950">2. Choose a session length</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {counts.map((choice) => (
              <button
                key={choice}
                onClick={() => setCount(choice)}
                className={`rounded-[1.5rem] px-4 py-4 text-left ${
                  count === choice
                    ? "bg-[var(--color-gold)] text-slate-950"
                    : "border border-slate-200 bg-[var(--color-surface)] text-slate-900"
                }`}
              >
                <p className="font-semibold">
                  {choice === 0 ? "All available questions" : questionCountLabel(choice)}
                </p>
                <p className="mt-2 text-sm opacity-80">
                  {choice === 0
                    ? "Use the full pool for a longer independent review block."
                    : "One question at a time with immediate answer explanations."}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]/80">
              Practice summary
            </p>
            <p className="mt-3 text-lg font-semibold">
              {category === "MIXED"
                ? "Mixed review session"
                : topics.find((topic) => topic.id === category)?.label}
            </p>
            <p className="mt-2 text-sm leading-7 text-white/75">
              {count === 0 ? "All questions" : questionCountLabel(count)} with feedback after every submission.
            </p>
            <Link
              href={href}
              className="mt-5 inline-flex rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
            >
              Start practice session
            </Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
