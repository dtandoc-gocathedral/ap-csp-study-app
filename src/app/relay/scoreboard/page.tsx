"use client";

import Link from "next/link";

import { PageFrame } from "@/components/page-frame";
import { Scoreboard } from "@/components/scoreboard";
import { TeacherDisplayLayout } from "@/components/teacher-display-layout";
import { useRelayState } from "@/hooks/use-stores";
import { adjustManualScore, computeTeamScores, setTeacherDisplayMode } from "@/lib/storage";

export default function RelayScoreboardPage() {
  const [relayState, setRelayState, hydrated] = useRelayState();
  const rows = computeTeamScores(relayState);

  return (
    <PageFrame
      eyebrow="Live scoreboard"
      title="Track every round, bonus point, and lightning swing."
      description="Manual adjustment fields let the teacher correct or fine-tune a score without losing the awarded question history."
    >
      {!hydrated ? (
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-slate-600">Loading scoreboard…</p>
        </div>
      ) : (
        <TeacherDisplayLayout
          enabled={relayState.teacherDisplayMode}
          title="Classroom scoreboard"
          subtitle="Teacher-friendly view with larger text and fewer distractions."
        >
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/relay/round/round-1"
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
              >
                Round 1
              </Link>
              <Link
                href="/relay/lightning"
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
              >
                Lightning round
              </Link>
              <button
                onClick={() =>
                  setRelayState((current) =>
                    setTeacherDisplayMode(current, !current.teacherDisplayMode),
                  )
                }
                className="rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-slate-950"
              >
                {relayState.teacherDisplayMode ? "Disable" : "Enable"} Teacher Display Mode
              </button>
            </div>

            <Scoreboard
              rows={rows}
              teacherMode={relayState.teacherDisplayMode}
              adjustments={relayState.manualAdjustments}
              onAdjust={(teamId, roundKey, value) =>
                setRelayState((current) => adjustManualScore(current, teamId, roundKey, value))
              }
            />
          </div>
        </TeacherDisplayLayout>
      )}
    </PageFrame>
  );
}
