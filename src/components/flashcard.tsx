"use client";

import { useState } from "react";

import type { FlashcardRecord } from "@/types/apcsp";

interface FlashcardProps {
  card: FlashcardRecord;
  needsReview: boolean;
  onKnewThis: () => void;
  onReviewAgain: () => void;
}

export function Flashcard({
  card,
  needsReview,
  onKnewThis,
  onReviewAgain,
}: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
          {card.category}
        </span>
        {needsReview ? (
          <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
            Review again
          </span>
        ) : null}
      </div>

      <button
        onClick={() => setFlipped((value) => !value)}
        className="mt-6 block w-full rounded-[1.75rem] bg-[var(--color-surface)] p-6 text-left"
      >
        {!flipped ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Term
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-slate-950">{card.term}</h3>
            <p className="mt-6 text-sm text-slate-500">Tap to reveal definition and example.</p>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Definition
            </p>
            <p className="mt-3 text-lg leading-8 text-slate-900">{card.definition}</p>
            <p className="mt-5 text-sm leading-6 text-slate-600">
              <span className="font-semibold text-slate-900">Example:</span> {card.example}
            </p>
          </>
        )}
      </button>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          onClick={onKnewThis}
          className="rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-[var(--color-gold)]"
        >
          I knew this
        </button>
        <button
          onClick={onReviewAgain}
          className="rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
        >
          Review again
        </button>
      </div>
    </div>
  );
}
