import Link from "next/link";

import type { CategoryProgress, Topic } from "@/types/apcsp";
import { ProgressBar } from "@/components/progress-bar";

interface CategoryCardProps {
  topic: Topic;
  progress: CategoryProgress;
  suggested: boolean;
}

const accentByColor: Record<string, string> = {
  sky: "from-sky-200 to-sky-50 text-sky-900",
  emerald: "from-emerald-200 to-emerald-50 text-emerald-900",
  amber: "from-amber-200 to-amber-50 text-amber-950",
  rose: "from-rose-200 to-rose-50 text-rose-900",
  violet: "from-violet-200 to-violet-50 text-violet-900",
};

export function CategoryCard({ topic, progress, suggested }: CategoryCardProps) {
  return (
    <Link
      href={`/study/${topic.id.toLowerCase()}`}
      className="group rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(15,23,42,0.12)]"
    >
      <div
        className={`mb-4 inline-flex rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${accentByColor[topic.color]}`}
      >
        {topic.id} • {topic.examWeight}
      </div>
      <div className="mb-2 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">{topic.label}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{topic.description}</p>
        </div>
        {suggested ? (
          <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
            Next up
          </span>
        ) : null}
      </div>
      <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Attempted</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{progress.attempted}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Correct</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{progress.correct}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Accuracy</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{Math.round(progress.accuracy)}%</p>
        </div>
      </div>
      <ProgressBar value={progress.accuracy} className="mt-4" />
    </Link>
  );
}
