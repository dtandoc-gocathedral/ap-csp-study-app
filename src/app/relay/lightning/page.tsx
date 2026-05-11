"use client";

import Link from "next/link";
import { useState } from "react";

import { PageFrame } from "@/components/page-frame";
import { TeacherDisplayLayout } from "@/components/teacher-display-layout";
import { useRelayState } from "@/hooks/use-stores";
import { lightningQuestions } from "@/lib/data";
import { applyLightningAward } from "@/lib/storage";

export default function LightningPage() {
  const [relayState, setRelayState] = useRelayState();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [teamId, setTeamId] = useState(relayState.teams[0]?.id ?? "");

  const question = lightningQuestions[index];
  const award = relayState.lightningAwards[question.id];

  return (
    <PageFrame
      eyebrow="Lightning round"
      title={`Lightning question ${index + 1} of ${lightningQuestions.length}`}
      description="First buzz wins. Correct = +2. Wrong = -1. No conferring."
    >
      <TeacherDisplayLayout enabled={relayState.teacherDisplayMode}>
        <div className="space-y-5">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_54px_rgba(15,23,42,0.08)]">
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
                {question.id.toUpperCase()}
              </span>
              <Link
                href="/relay/scoreboard"
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800"
              >
                Scoreboard
              </Link>
            </div>
            <h2 className="mt-6 text-3xl font-semibold leading-tight text-slate-950">
              {question.prompt}
            </h2>
            {!revealed ? (
              <button
                onClick={() => setRevealed(true)}
                className="mt-8 rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Reveal answer
              </button>
            ) : (
              <div className="mt-8 space-y-5">
                <div className="rounded-[1.75rem] border border-emerald-200 bg-emerald-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                    Correct answer
                  </p>
                  <p className="mt-3 text-xl font-semibold text-emerald-950">{question.correctAnswer}</p>
                  <p className="mt-3 text-sm leading-7 text-emerald-950">{question.explanation}</p>
                </div>
                <div className="rounded-[1.75rem] border border-slate-200 bg-[var(--color-surface)] p-5">
                  <label className="block text-sm font-medium text-slate-700">Team</label>
                  <select
                    value={teamId}
                    onChange={(event) => setTeamId(event.target.value)}
                    className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900"
                  >
                    {relayState.teams.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                  </select>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      onClick={() =>
                        setRelayState((current) =>
                          applyLightningAward(current, question.id, teamId, 2),
                        )
                      }
                      className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
                    >
                      Correct (+2)
                    </button>
                    <button
                      onClick={() =>
                        setRelayState((current) =>
                          applyLightningAward(current, question.id, teamId, -1),
                        )
                      }
                      className="rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white"
                    >
                      Wrong (-1)
                    </button>
                    <button
                      onClick={() =>
                        setRelayState((current) =>
                          applyLightningAward(current, question.id, null, null),
                        )
                      }
                      className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
                    >
                      Clear score
                    </button>
                  </div>
                  {award ? (
                    <p className="mt-4 text-sm text-slate-600">
                      Current result:{" "}
                      <span className="font-semibold text-slate-900">
                        {relayState.teams.find((team) => team.id === award.teamId)?.name}
                      </span>{" "}
                      • {award.delta > 0 ? `+${award.delta}` : award.delta}
                    </p>
                  ) : null}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                setIndex((current) => Math.max(0, current - 1));
                setRevealed(false);
              }}
              disabled={index === 0}
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={() => {
                setIndex((current) => Math.min(lightningQuestions.length - 1, current + 1));
                setRevealed(false);
              }}
              disabled={index >= lightningQuestions.length - 1}
              className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-40"
            >
              Next
            </button>
            <Link
              href="/relay/scoreboard"
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
            >
              View scoreboard
            </Link>
          </div>
        </div>
      </TeacherDisplayLayout>
    </PageFrame>
  );
}
