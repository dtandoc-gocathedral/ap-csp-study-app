import type { TraceStep } from "@/types/apcsp";

interface TraceTableProps {
  rows: TraceStep[];
}

export function TraceTable({ rows }: TraceTableProps) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_18px_42px_rgba(15,23,42,0.08)]">
      <div className="grid grid-cols-[1.2fr_1fr_1.4fr] gap-0 border-b border-slate-200 bg-slate-950 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
        <span>Step</span>
        <span>Variables</span>
        <span>Result</span>
      </div>
      {rows.map((row) => (
        <div
          key={`${row.step}-${row.variables}`}
          className="grid grid-cols-[1.2fr_1fr_1.4fr] gap-0 border-b border-slate-100 px-4 py-4 text-sm leading-6 text-slate-800 last:border-b-0"
        >
          <span className="font-medium text-slate-950">{row.step}</span>
          <span>{row.variables}</span>
          <span>{row.result}</span>
        </div>
      ))}
    </div>
  );
}
