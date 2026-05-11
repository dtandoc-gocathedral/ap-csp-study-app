import type { StudySectionData } from "@/types/apcsp";

interface StudySectionProps {
  section: StudySectionData;
}

export function StudySection({ section }: StudySectionProps) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_48px_rgba(15,23,42,0.08)]">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          Study Section
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950">{section.title}</h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {section.concepts.map((concept) => (
          <article
            key={`${section.title}-${concept.term}`}
            className="rounded-[1.5rem] bg-[var(--color-surface)] p-5"
          >
            <h3 className="text-lg font-semibold text-slate-950">{concept.term}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">{concept.definition}</p>
            <div className="mt-4 space-y-3 text-sm leading-6">
              <p>
                <span className="font-semibold text-slate-900">AP wording trap:</span>{" "}
                {concept.apTrap}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Example:</span> {concept.example}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Common mistake:</span>{" "}
                {concept.commonMistake}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Quick self-check:</span>{" "}
                {concept.selfCheck}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
