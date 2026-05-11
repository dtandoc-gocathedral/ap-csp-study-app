"use client";

import Link from "next/link";
import { useMemo } from "react";

import { PageFrame } from "@/components/page-frame";
import { TeamSetup } from "@/components/team-setup";
import { useRelayState } from "@/hooks/use-stores";
import { createTeams, updateTeams } from "@/lib/storage";

export default function RelaySetupPage() {
  const [relayState, setRelayState, hydrated] = useRelayState();

  const teamCount = useMemo(() => relayState.teams.length, [relayState.teams.length]);

  return (
    <PageFrame
      eyebrow="Relay setup"
      title="Create your team roster before the first round."
      description="Teachers can edit team names now, then move straight into the scoreboard or Round 1."
    >
      {!hydrated ? (
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-slate-600">Loading relay setup…</p>
        </div>
      ) : (
        <>
          <TeamSetup
            teamCount={teamCount}
            teams={relayState.teams}
            onTeamCountChange={(value) => {
              const nextTeams = createTeams(value).map((team, index) => ({
                ...team,
                name: relayState.teams[index]?.name ?? team.name,
              }));
              setRelayState((current) => updateTeams(current, nextTeams));
            }}
            onTeamNameChange={(teamId, value) =>
              setRelayState((current) =>
                updateTeams(
                  current,
                  current.teams.map((team) =>
                    team.id === teamId ? { ...team, name: value } : team,
                  ),
                ),
              )
            }
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/relay/scoreboard"
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
            >
              Continue to scoreboard
            </Link>
            <Link
              href="/relay/round/round-1"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
            >
              Go to Round 1
            </Link>
          </div>
        </>
      )}
    </PageFrame>
  );
}
