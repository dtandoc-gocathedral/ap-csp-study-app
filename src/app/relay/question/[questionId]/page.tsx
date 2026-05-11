"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";

import { PageFrame } from "@/components/page-frame";
import { TeacherDisplayLayout } from "@/components/teacher-display-layout";
import { QuestionCard } from "@/components/question-card";
import { useRelayState } from "@/hooks/use-stores";
import { getQuestionById, relayRounds } from "@/lib/data";
import { applyQuestionAward, roundIdToKey } from "@/lib/storage";

export default function RelayQuestionPage() {
  const params = useParams<{ questionId: string }>();
  const question = getQuestionById(params.questionId);
  const [relayState, setRelayState] = useRelayState();
  const [revealed, setRevealed] = useState(false);
  const [teamId, setTeamId] = useState(relayState.teams[0]?.id ?? "");

  const currentRound = useMemo(
    () => relayRounds.find((round) => round.questionIds.includes(params.questionId)),
    [params.questionId],
  );

  const currentAward = relayState.questionAwards[params.questionId];

  const nextQuestionHref = useMemo(() => {
    if (!currentRound) return "/relay";
    const ids = currentRound.questionIds;
    const index = ids.indexOf(params.questionId);
    if (index >= 0 && index < ids.length - 1) {
      return `/relay/question/${ids[index + 1]}`;
    }
    const roundIndex = relayRounds.findIndex((round) => round.id === currentRound.id);
    if (roundIndex >= 0 && roundIndex < relayRounds.length - 2) {
      return `/relay/round/${relayRounds[roundIndex + 1].id}`;
    }
    return "/relay/lightning";
  }, [currentRound, params.questionId]);

  if (!question || !currentRound) {
    return (
      <PageFrame
        eyebrow="Relay question"
        title="Question not found"
        description="Return to the relay round list and choose a valid question."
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
      eyebrow={`${currentRound.title} • ${question.categoryLabel}`}
      title={revealed ? `Answer reveal for ${question.id}` : question.prompt}
      description={revealed ? question.explanation : "Discuss quietly, choose the best answer, and then reveal the scoring screen."}
    >
      <TeacherDisplayLayout enabled={relayState.teacherDisplayMode}>
        {!revealed ? (
          <div className="space-y-5">
            <QuestionCard question={question} answer="" onAnswerChange={() => {}} disabled />
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setRevealed(true)}
                className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Reveal answer
              </button>
              <Link
                href={`/relay/round/${currentRound.id}`}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
              >
                Back to round
              </Link>
              <Link
                href="/relay/scoreboard"
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
              >
                Scoreboard
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="rounded-[2rem] border border-emerald-200 bg-emerald-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                Correct answer
              </p>
              <p className="mt-3 text-lg font-semibold text-emerald-950">{question.correctAnswer}</p>
              <p className="mt-4 text-sm leading-7 text-emerald-950">{question.explanation}</p>
              <p className="mt-4 text-sm leading-7 text-emerald-900">
                <span className="font-semibold">Common mistake:</span> {question.commonMistake}
              </p>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
              <h2 className="text-xl font-semibold text-slate-950">Scoring controls</h2>
              <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700">Award points to team</span>
                  <select
                    value={teamId}
                    onChange={(event) => setTeamId(event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900"
                  >
                    {relayState.teams.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      setRelayState((current) =>
                        applyQuestionAward(
                          current,
                          {
                            questionId: params.questionId,
                            teamId,
                            roundKey: roundIdToKey(currentRound.id),
                            basePoints: 1,
                            bonusPoints: 0,
                          },
                          params.questionId,
                        ),
                      )
                    }
                    className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
                  >
                    Award team point
                  </button>
                  <button
                    onClick={() =>
                      setRelayState((current) =>
                        applyQuestionAward(
                          current,
                          {
                            questionId: params.questionId,
                            teamId,
                            roundKey: roundIdToKey(currentRound.id),
                            basePoints: 1,
                            bonusPoints: 1,
                          },
                          params.questionId,
                        ),
                      )
                    }
                    className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
                  >
                    Award bonus reasoning point
                  </button>
                  <button
                    onClick={() =>
                      setRelayState((current) => applyQuestionAward(current, null, params.questionId))
                    }
                    className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
                  >
                    No points
                  </button>
                </div>
              </div>

              {currentAward ? (
                <p className="mt-4 text-sm text-slate-600">
                  Current award:{" "}
                  <span className="font-semibold text-slate-900">
                    {relayState.teams.find((team) => team.id === currentAward.teamId)?.name}
                  </span>{" "}
                  • {currentAward.basePoints + currentAward.bonusPoints} point(s)
                </p>
              ) : (
                <p className="mt-4 text-sm text-slate-500">No score has been awarded for this question yet.</p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setRevealed(false)}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
              >
                Back to question
              </button>
              <Link
                href={nextQuestionHref}
                className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Next question
              </Link>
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
          </div>
        )}
      </TeacherDisplayLayout>
    </PageFrame>
  );
}
