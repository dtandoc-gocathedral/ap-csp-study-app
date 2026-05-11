import Link from "next/link";

import { PageFrame } from "@/components/page-frame";

export default function NotFound() {
  return (
    <PageFrame
      eyebrow="Route not found"
      title="That AP CSP page does not exist."
      description="Use the dashboard or the study guide to jump back into a valid route."
    >
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-[var(--color-gold)]"
        >
          Back to dashboard
        </Link>
        <Link
          href="/study"
          className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
        >
          Open study guide
        </Link>
      </div>
    </PageFrame>
  );
}
