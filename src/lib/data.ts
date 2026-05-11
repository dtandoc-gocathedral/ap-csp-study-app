import topicsJson from "../../data/topics.json";
import studyGuideJson from "../../data/studyGuide.json";
import questionsJson from "../../data/questions.json";
import flashcardsJson from "../../data/flashcards.json";
import relayRoundsJson from "../../data/relayRounds.json";

import type {
  CategoryId,
  FlashcardRecord,
  LightningQuestion,
  QuestionRecord,
  RelayRound,
  RelayRoundsData,
  StudyGuideCategory,
  Topic,
} from "@/types/apcsp";

export const topics = topicsJson as Topic[];
export const studyGuide = studyGuideJson as StudyGuideCategory[];
export const questions = questionsJson as QuestionRecord[];
export const flashcards = flashcardsJson as FlashcardRecord[];
export const relayData = relayRoundsJson as RelayRoundsData;
export const relayRounds = relayData.rounds as RelayRound[];
export const lightningQuestions = relayData.lightningQuestions as LightningQuestion[];

export const categoryOrder: CategoryId[] = ["CRD", "DAT", "AAP", "CSN", "IOC"];

export function getTopic(category: string) {
  return topics.find((topic) => topic.id === category.toUpperCase());
}

export function getStudyCategory(category: string) {
  return studyGuide.find((section) => section.category === category.toUpperCase());
}

export function getQuestionsByCategory(category: CategoryId) {
  return questions.filter((question) => question.category === category);
}

export function getQuestionById(questionId: string) {
  return questions.find((question) => question.id === questionId);
}

export function getRelayRoundById(roundId: string) {
  return relayRounds.find((round) => round.id === roundId);
}

export function getRelayQuestionsForRound(roundId: string) {
  const round = getRelayRoundById(roundId);
  if (!round) return [];
  return round.questionIds
    .map((questionId) => getQuestionById(questionId))
    .filter((question): question is QuestionRecord => Boolean(question));
}

export function getRelayQuestionIds() {
  return new Set(relayRounds.flatMap((round) => round.questionIds));
}

export function getPracticePool(category: CategoryId | "MIXED") {
  if (category === "MIXED") {
    return questions.filter((question) => !question.tags.includes("relay"));
  }

  return questions.filter(
    (question) => question.category === category && !question.tags.includes("relay"),
  );
}

export function getCodeTraceQuestions() {
  return questions.filter((question) => question.questionType === "code-trace");
}

export function getMixedReviewQuestions() {
  return questions.filter((question) => question.tags.includes("mixed-review"));
}

export function getRelatedQuestionsByCategory(category: CategoryId, limit = 3) {
  return getPracticePool(category).slice(0, limit);
}
