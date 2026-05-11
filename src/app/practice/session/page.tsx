import { Suspense } from "react";

import { PageFrame } from "@/components/page-frame";
import { PracticeSessionClient } from "@/components/practice-session-client";
import type { PracticeConfig } from "@/types/apcsp";

function parseConfig(searchParams: Record<string, string | string[] | undefined>): PracticeConfig {
  const rawCategory = searchParams.category;
  const rawCount = searchParams.count;
  const categoryValue = Array.isArray(rawCategory) ? rawCategory[0] : rawCategory;
  const countValue = Array.isArray(rawCount) ? rawCount[0] : rawCount;

  return {
    category: ((categoryValue ?? "MIXED").toUpperCase() as PracticeConfig["category"]),
    count: countValue === "all" ? 0 : Number(countValue ?? "10"),
  };
}

export default async function PracticeSessionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const config = parseConfig(resolvedSearchParams);

  return (
    <Suspense
      fallback={
        <PageFrame
          eyebrow="Practice session"
          title="Loading your question set"
          description="Pulling your local progress so the practice session can adapt to what you still need."
        >
          <div className="rounded-[2rem] bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <p className="text-slate-600">Preparing your session…</p>
          </div>
        </PageFrame>
      }
    >
      <PracticeSessionClient config={config} />
    </Suspense>
  );
}
