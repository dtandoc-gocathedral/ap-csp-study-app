import type { PracticeConfig, QuestionRecord } from "@/types/apcsp";
import { getPracticePool } from "@/lib/data";

function normalizeAnswer(answer: string) {
  return answer
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildPracticeSession(
  config: PracticeConfig,
  missedQuestionIds: string[] = [],
): QuestionRecord[] {
  const pool = [...getPracticePool(config.category)];

  pool.sort((left, right) => {
    const leftBoost = missedQuestionIds.includes(left.id) ? -1 : 0;
    const rightBoost = missedQuestionIds.includes(right.id) ? -1 : 0;
    if (leftBoost !== rightBoost) return leftBoost - rightBoost;
    return left.id.localeCompare(right.id);
  });

  if (config.count >= pool.length || config.count === 0) {
    return pool;
  }

  return pool.slice(0, config.count);
}

export function gradeQuestion(question: QuestionRecord, answer: string) {
  const submitted = normalizeAnswer(answer);
  const correct = normalizeAnswer(question.correctAnswer);

  if (!submitted) {
    return {
      status: "incorrect" as const,
      isCorrect: false,
      confidence: 0,
      message: "Enter an answer before submitting.",
    };
  }

  if (question.questionType === "multiple-choice") {
    const isCorrect = submitted === correct.toLowerCase() || submitted === correct.replace(".", "").toLowerCase();
    return {
      status: isCorrect ? ("correct" as const) : ("incorrect" as const),
      isCorrect,
      confidence: isCorrect ? 1 : 0,
      message: isCorrect ? "Correct answer." : "That choice is not correct.",
    };
  }

  if (submitted === correct || correct.includes(submitted) || submitted.includes(correct)) {
    return {
      status: "correct" as const,
      isCorrect: true,
      confidence: 1,
      message: "Your answer matches the model answer closely.",
    };
  }

  const acceptable = (question.acceptableAnswers ?? [])
    .flatMap((value) => normalizeAnswer(value).split(" "))
    .filter((word) => word.length > 3);

  const uniqueKeywords = Array.from(new Set(acceptable));
  const matchedKeywords = uniqueKeywords.filter((keyword) => submitted.includes(keyword));
  const matchRatio = uniqueKeywords.length ? matchedKeywords.length / uniqueKeywords.length : 0;

  if (matchRatio >= 0.6) {
    return {
      status: "correct" as const,
      isCorrect: true,
      confidence: matchRatio,
      message: "Your answer captures the key ideas.",
    };
  }

  if (matchRatio >= 0.25) {
    return {
      status: "uncertain" as const,
      isCorrect: false,
      confidence: matchRatio,
      message: "Your answer overlaps with the model answer. Compare it carefully.",
    };
  }

  return {
    status: "incorrect" as const,
    isCorrect: false,
    confidence: matchRatio,
    message: "Your answer is missing the main idea or key vocabulary.",
  };
}
