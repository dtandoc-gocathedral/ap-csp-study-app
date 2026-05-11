"use client";

import { useMemo, useState } from "react";

import { Flashcard } from "@/components/flashcard";
import { PageFrame } from "@/components/page-frame";
import { useFlashcardFilter, useStudentProgress } from "@/hooks/use-stores";
import { flashcards } from "@/lib/data";
import { toggleFlashcardReview } from "@/lib/storage";

const filters = ["ALL", "CRD", "DAT", "AAP", "CSN", "IOC", "MISSED"] as const;

export default function FlashcardsPage() {
  const [progress, setProgress, hydrated] = useStudentProgress();
  const [filter, setFilter] = useFlashcardFilter();
  const [index, setIndex] = useState(0);

  const visibleCards = useMemo(() => {
    if (filter === "ALL") return flashcards;
    if (filter === "MISSED") {
      return flashcards.filter((card) => progress.flashcardReviewIds.includes(card.id));
    }
    return flashcards.filter((card) => card.category === filter);
  }, [filter, progress.flashcardReviewIds]);

  const activeCard = visibleCards[index] ?? visibleCards[0];

  return (
    <PageFrame
      eyebrow="Flashcards"
      title="Lock in AP CSP vocabulary before exam day."
      description="Flip through the terms, mark what you already know, and keep the missed-only stack ready for the next study block."
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {filters.map((value) => (
            <button
              key={value}
              onClick={() => {
                setFilter(value);
                setIndex(0);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                filter === value
                  ? "bg-slate-950 text-[var(--color-gold)]"
                  : "border border-slate-300 bg-white text-slate-800"
              }`}
            >
              {value === "MISSED" ? "Missed only" : value}
            </button>
          ))}
        </div>

        {!hydrated ? (
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <p className="text-slate-600">Loading flashcard progress…</p>
          </div>
        ) : activeCard ? (
          <>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                Card {Math.min(index + 1, visibleCards.length)} of {visibleCards.length}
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
                    setIndex((current) => Math.min(visibleCards.length - 1, current + 1))
                  }
                  disabled={index >= visibleCards.length - 1}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>

            <Flashcard
              key={activeCard.id}
              card={activeCard}
              needsReview={progress.flashcardReviewIds.includes(activeCard.id)}
              onKnewThis={() =>
                setProgress((current) => toggleFlashcardReview(current, activeCard.id, false))
              }
              onReviewAgain={() =>
                setProgress((current) => toggleFlashcardReview(current, activeCard.id, true))
              }
            />
          </>
        ) : (
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <p className="text-slate-600">
              No flashcards match this filter yet. Mark a few cards for review to build a missed-only stack.
            </p>
          </div>
        )}
      </div>
    </PageFrame>
  );
}
