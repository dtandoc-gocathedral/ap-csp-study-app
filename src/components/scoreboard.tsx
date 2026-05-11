"use client";

import type { RoundKey, TeamScoreRow } from "@/types/apcsp";

interface ScoreboardProps {
  rows: TeamScoreRow[];
  teacherMode?: boolean;
  onAdjust?: (teamId: string, roundKey: RoundKey, value: number) => void;
  adjustments?: Record<string, Partial<Record<RoundKey, number>>>;
}

const roundKeys: RoundKey[] = ["R1", "R2", "R3", "R4", "R5", "Lightning"];

export function Scoreboard({
  rows,
  teacherMode = false,
  onAdjust,
  adjustments = {},
}: ScoreboardProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_56px_rgba(15,23,42,0.08)]">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-950 text-[var(--color-gold)]">
            <tr>
              <th className="px-5 py-4 text-sm font-semibold uppercase tracking-[0.24em]">Team</th>
              {roundKeys.map((roundKey) => (
                <th key={roundKey} className="px-4 py-4 text-sm font-semibold uppercase tracking-[0.24em]">
                  {roundKey}
                </th>
              ))}
              <th className="px-5 py-4 text-sm font-semibold uppercase tracking-[0.24em]">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.teamId} className="border-b border-slate-100 last:border-b-0">
                <td className="px-5 py-4 text-base font-semibold text-slate-950">{row.name}</td>
                {roundKeys.map((roundKey) => (
                  <td key={`${row.teamId}-${roundKey}`} className="px-4 py-4 text-sm text-slate-700">
                    <div className="flex items-center gap-2">
                      <span className={teacherMode ? "text-xl font-semibold" : "font-medium"}>
                        {row[roundKey]}
                      </span>
                      {onAdjust ? (
                        <input
                          type="number"
                          value={adjustments[row.teamId]?.[roundKey] ?? 0}
                          onChange={(event) =>
                            onAdjust(row.teamId, roundKey, Number(event.target.value || 0))
                          }
                          className="w-16 rounded-xl border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700"
                        />
                      ) : null}
                    </div>
                  </td>
                ))}
                <td className="px-5 py-4 text-base font-semibold text-slate-950">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
