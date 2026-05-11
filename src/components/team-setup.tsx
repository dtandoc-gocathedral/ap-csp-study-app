"use client";

import { useMemo } from "react";

import type { TeamRecord } from "@/types/apcsp";

interface TeamSetupProps {
  teamCount: number;
  teams: TeamRecord[];
  onTeamCountChange: (value: number) => void;
  onTeamNameChange: (teamId: string, value: string) => void;
}

export function TeamSetup({
  teamCount,
  teams,
  onTeamCountChange,
  onTeamNameChange,
}: TeamSetupProps) {
  const countOptions = useMemo(() => [2, 3, 4, 5, 6], []);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Team setup
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Build your relay roster</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Teams of 3–5 students share one study guide. Pick a new runner each round.
          </p>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Number of teams
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {countOptions.map((count) => (
              <button
                key={count}
                onClick={() => onTeamCountChange(count)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  teamCount === count
                    ? "bg-slate-950 text-[var(--color-gold)]"
                    : "border border-slate-300 bg-white text-slate-800"
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {teams.map((team) => (
          <label key={team.id} className="rounded-[1.5rem] bg-[var(--color-surface)] p-4">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {team.id.replace("team-", "Team ")}
            </span>
            <input
              value={team.name}
              onChange={(event) => onTeamNameChange(team.id, event.target.value)}
              className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-slate-400"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
