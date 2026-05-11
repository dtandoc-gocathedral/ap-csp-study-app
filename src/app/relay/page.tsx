"use client";

import Link from "next/link";

import { PageFrame } from "@/components/page-frame";
import { TeacherDisplayLayout } from "@/components/teacher-display-layout";
import { useRelayState } from "@/hooks/use-stores";
import { setTeacherDisplayMode } from "@/lib/storage";

export default function RelayHomePage() {
  const [relayState, setRelayState, hydrated] = useRelayState();

  return (
    <PageFrame
      eyebrow="Relay race game"
      title="Turn the AP CSP relay race into a live classroom review."
      description="Set up teams, run five Big Idea rounds, award bonus reasoning points, and finish with a lightning tiebreaker in teacher display mode."
    >
      <TeacherDisplayLayout
        enabled={relayState.teacherDisplayMode}
        title="Teacher Display Mode"
        subtitle="Large text, clean controls, and fast navigation for classroom projection."
      >
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Relay rules
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
              <li>Teams of 3–5 share one study guide.</li>
              <li>Pick a new runner each round.</li>
              <li>Teams discuss quietly, then the runner submits the answer.</li>
              <li>Correct answers score points. Strong reasoning can earn a bonus point.</li>
              <li>The study guide is open-book during relay mode.</li>
            </ul>
          </section>
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Game controls
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link href="/relay/setup" className="rounded-full bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-[var(--color-gold)]">
                Team setup
              </Link>
              <Link href="/relay/scoreboard" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800">
                Open scoreboard
              </Link>
              <Link href="/relay/round/round-1" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800">
                Start Round 1
              </Link>
              <Link href="/relay/lightning" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800">
                Lightning round
              </Link>
              <button
                disabled={!hydrated}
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
          </section>
        </div>
      </TeacherDisplayLayout>
    </PageFrame>
  );
}
