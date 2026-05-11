import Link from "next/link";
import { notFound } from "next/navigation";

import { PageFrame } from "@/components/page-frame";
import { StudySection } from "@/components/study-section";
import { getRelatedQuestionsByCategory, getStudyCategory, getTopic } from "@/lib/data";

export default async function StudyCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const normalized = category.toUpperCase();
  const topic = getTopic(normalized);
  const studyCategory = getStudyCategory(normalized);

  if (!topic || !studyCategory) {
    notFound();
  }

  const quickChecks = getRelatedQuestionsByCategory(topic.id, 3);

  return (
    <PageFrame
      eyebrow={`${topic.id} • ${topic.examWeight}`}
      title={topic.label}
      description={studyCategory.overview}
    >
      <div className="space-y-8">
        {studyCategory.sections.map((section) => (
          <StudySection key={section.title} section={section} />
        ))}

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Quick self-check
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            Try a few AP-style questions next
          </h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {quickChecks.map((question) => (
              <div key={question.id} className="rounded-[1.5rem] bg-[var(--color-surface)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                  {question.questionType}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-900">{question.prompt}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/practice/session?category=${topic.id}&count=5`}
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
            >
              Practice this category
            </Link>
            <Link
              href="/study"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Back to study guide
            </Link>
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
