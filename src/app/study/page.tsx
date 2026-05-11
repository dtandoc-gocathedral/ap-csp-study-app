import Link from "next/link";

import { PageFrame } from "@/components/page-frame";
import { topics } from "@/lib/data";

export default function StudyPage() {
  return (
    <PageFrame
      eyebrow="Study guide"
      title="Review each Big Idea with AP-style wording traps built in."
      description="Pick a category to see key concepts, student-friendly definitions, examples, common mistakes, and quick self-check prompts pulled into one study flow."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {topics.map((topic) => (
          <Link
            key={topic.id}
            href={`/study/${topic.id.toLowerCase()}`}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
          >
            <div className="inline-flex rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
              {topic.id} • {topic.examWeight}
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950">{topic.label}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{topic.description}</p>
            <p className="mt-6 text-sm font-semibold text-slate-900">Open study page →</p>
          </Link>
        ))}
      </div>
    </PageFrame>
  );
}
