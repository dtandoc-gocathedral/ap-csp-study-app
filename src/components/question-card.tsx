"use client";

import type { QuestionRecord } from "@/types/apcsp";

interface QuestionCardProps {
  question: QuestionRecord;
  answer: string;
  onAnswerChange: (value: string) => void;
  disabled?: boolean;
}

export function QuestionCard({
  question,
  answer,
  onAnswerChange,
  disabled = false,
}: QuestionCardProps) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
          {question.category}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {question.questionType}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {question.difficulty}
        </span>
      </div>

      <h2 className="mt-5 text-2xl font-semibold leading-tight text-slate-950">
        {question.prompt}
      </h2>

      {question.apIndexWarning ? (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <span className="font-semibold">Index warning:</span> {question.apIndexWarning}
        </div>
      ) : null}

      {question.codeSnippet ? (
        <pre className="mt-5 overflow-x-auto rounded-[1.5rem] bg-slate-950 p-5 text-sm leading-6 text-slate-100">
          <code>{question.codeSnippet}</code>
        </pre>
      ) : null}

      {question.choices?.length ? (
        <fieldset className="mt-5 space-y-3">
          {question.choices.map((choice) => (
            <label
              key={choice}
              className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 px-4 py-4 transition hover:border-slate-300"
            >
              <input
                type="radio"
                name={question.id}
                value={choice.charAt(0)}
                checked={answer === choice.charAt(0)}
                onChange={(event) => onAnswerChange(event.target.value)}
                disabled={disabled}
                className="mt-1 h-4 w-4 accent-slate-950"
              />
              <span className="text-sm leading-6 text-slate-800">{choice}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <textarea
          value={answer}
          onChange={(event) => onAnswerChange(event.target.value)}
          disabled={disabled}
          placeholder="Write your answer here. If auto-grading is uncertain, the app will show the model answer for comparison."
          className="mt-5 min-h-36 w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-4 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
        />
      )}
    </div>
  );
}
