import type { CategoryId, CategoryProgress, QuestionRecord, StudentProgress } from "@/types/apcsp";
import { categoryOrder, questions, topics } from "@/lib/data";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function slugCategory(category: string) {
  return category.toLowerCase();
}

export function titleCase(value: string) {
  return value
    .split(/[-_\s]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function questionCountLabel(count: number) {
  return `${count} question${count === 1 ? "" : "s"}`;
}

export function toPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function getQuestion(questionId: string) {
  return questions.find((question) => question.id === questionId);
}

export function getCategoryProgress(progress: StudentProgress): CategoryProgress[] {
  return categoryOrder.map((category) => {
    const attempts = progress.attemptHistory.filter((record) => record.category === category);
    const correct = attempts.filter((record) => record.correct).length;
    const attempted = attempts.length;
    return {
      category,
      attempted,
      correct,
      accuracy: attempted ? (correct / attempted) * 100 : 0,
    };
  });
}

export function getOverallAccuracy(progress: StudentProgress) {
  if (!progress.attemptHistory.length) return 0;
  const correct = progress.attemptHistory.filter((record) => record.correct).length;
  return (correct / progress.attemptHistory.length) * 100;
}

export function getWeakestCategory(progress: StudentProgress): CategoryId {
  const categoryProgress = getCategoryProgress(progress).sort((a, b) => {
    if (a.attempted === 0 && b.attempted === 0) {
      return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
    }
    if (a.attempted === 0) return 1;
    if (b.attempted === 0) return -1;
    return a.accuracy - b.accuracy;
  });

  return categoryProgress[0]?.category ?? "AAP";
}

export function getSuggestedCategory(progress: StudentProgress) {
  if (!progress.attemptHistory.length) {
    return "AAP";
  }
  const categoryProgress = getCategoryProgress(progress);
  const unattempted = categoryProgress.find((entry) => entry.attempted === 0);
  if (unattempted) {
    return unattempted.category;
  }
  return getWeakestCategory(progress);
}

export function getRecommendedNextAction(progress: StudentProgress) {
  if (!progress.attemptHistory.length) {
    return "Start with AAP practice. It carries the largest exam weight and gives you fast feedback.";
  }

  const suggested = getSuggestedCategory(progress);
  const topic = topics.find((item) => item.id === suggested);

  if (progress.missedQuestionIds.length > 0) {
    return `Review missed ${topic?.label ?? suggested} questions, then run a 10-question mixed practice set.`;
  }

  return `Keep building confidence in ${topic?.label ?? suggested} with a focused practice session.`;
}

export function getQuestionReferenceLabel(question: QuestionRecord) {
  return `${question.categoryLabel} • ${question.studyGuideReference}`;
}
