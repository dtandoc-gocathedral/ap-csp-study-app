import type { QuestionRecord } from "@/types/apcsp";

interface AnswerRevealProps {
  question: QuestionRecord;
  status: "correct" | "incorrect" | "uncertain";
  message: string;
}

const toneClasses = {
  correct: "border-emerald-200 bg-emerald-50 text-emerald-950",
  incorrect: "border-rose-200 bg-rose-50 text-rose-950",
  uncertain: "border-amber-200 bg-amber-50 text-amber-950",
};

export function AnswerReveal({ question, status, message }: AnswerRevealProps) {
  return (
    <div className={`rounded-[2rem] border p-6 ${toneClasses[status]}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
          {status === "correct"
            ? "Correct"
            : status === "uncertain"
              ? "Compare your answer"
              : "Try again"}
        </span>
        <p className="text-sm font-medium">{message}</p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[1.5rem] bg-white/75 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Model answer
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-900">{question.correctAnswer}</p>
        </div>
        <div className="rounded-[1.5rem] bg-white/75 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Study guide reference
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-900">{question.studyGuideReference}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[1.5rem] bg-white/75 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Explanation
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-900">{question.explanation}</p>
        </div>
        <div className="rounded-[1.5rem] bg-white/75 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Common mistake
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-900">{question.commonMistake}</p>
        </div>
      </div>
    </div>
  );
}
