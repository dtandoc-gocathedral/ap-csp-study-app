"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { PageFrame } from "@/components/page-frame";
import { TeacherDisplayLayout } from "@/components/teacher-display-layout";
import { useRelayState } from "@/hooks/use-stores";
import { getRelayQuestionsForRound, getRelayRoundById } from "@/lib/data";

export default function RelayRoundPage() {
  const params = useParams<{ roundId: string }>();
  const round = getRelayRoundById(params.roundId);
  const questions = getRelayQuestionsForRound(params.roundId);
  const [relayState] = useRelayState();

  if (!round) {
    return (
      <PageFrame
        eyebrow="Relay round"
        title="Round not found"
        description="Pick a valid relay round from the main relay menu."
      >
        <Link
          href="/relay"
          className="inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
        >
          Back to relay home
        </Link>
      </PageFrame>
    );
  }

  return (
    <PageFrame
      eyebrow={`${round.title} • ${round.categoryLabel}`}
      title={round.subtitle}
      description={round.rulesReminder}
    >
      <TeacherDisplayLayout enabled={relayState.teacherDisplayMode}>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/relay/scoreboard"
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
            >
              Scoreboard
            </Link>
            <Link
              href="/relay"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Main menu
            </Link>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {questions.map((question, index) => (
              <Link
                key={question.id}
                href={`/relay/question/${question.id}`}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_16px_42px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
                    Q{index + 1}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {question.questionType}
                  </span>
                </div>
                <p className="mt-4 text-base leading-7 text-slate-900">{question.prompt}</p>
              </Link>
            ))}
          </div>
        </div>
      </TeacherDisplayLayout>
    </PageFrame>
  );
}
