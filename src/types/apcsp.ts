export type CategoryId = "CRD" | "DAT" | "AAP" | "CSN" | "IOC";

export type Difficulty = "easy" | "medium" | "hard";

export type QuestionType =
  | "multiple-choice"
  | "short-answer"
  | "code-trace"
  | "scenario"
  | "vocabulary";

export type PracticeMode = "practice" | "code-trace" | "relay" | "study";

export type RoundKey = "R1" | "R2" | "R3" | "R4" | "R5" | "Lightning";

export interface Topic {
  id: CategoryId;
  label: string;
  examWeight: string;
  color: string;
  description: string;
}

export interface StudyConcept {
  term: string;
  definition: string;
  apTrap: string;
  example: string;
  commonMistake: string;
  selfCheck: string;
}

export interface StudySectionData {
  title: string;
  concepts: StudyConcept[];
}

export interface StudyGuideCategory {
  category: CategoryId;
  categoryLabel: string;
  examWeight: string;
  overview: string;
  sections: StudySectionData[];
}

export interface FlashcardRecord {
  id: string;
  category: CategoryId;
  categoryLabel: string;
  term: string;
  definition: string;
  example: string;
}

export interface TraceStep {
  step: string;
  variables: string;
  result: string;
}

export interface QuestionRecord {
  id: string;
  category: CategoryId;
  categoryLabel: string;
  difficulty: Difficulty;
  questionType: QuestionType;
  prompt: string;
  choices?: string[];
  codeSnippet?: string;
  correctAnswer: string;
  acceptableAnswers?: string[];
  explanation: string;
  commonMistake: string;
  studyGuideReference: string;
  tags: string[];
  traceTable?: TraceStep[];
  apIndexWarning?: string;
}

export interface RelayRound {
  id: string;
  title: string;
  category: CategoryId | "MIXED";
  categoryLabel: string;
  subtitle: string;
  rulesReminder: string;
  questionIds: string[];
}

export interface LightningQuestion {
  id: string;
  prompt: string;
  correctAnswer: string;
  explanation: string;
}

export interface RelayRoundsData {
  rounds: RelayRound[];
  lightningQuestions: LightningQuestion[];
}

export interface PracticeConfig {
  category: CategoryId | "MIXED";
  count: number;
}

export interface AttemptRecord {
  questionId: string;
  category: CategoryId;
  correct: boolean;
  answeredAt: string;
  mode: PracticeMode;
}

export interface StudentProgress {
  attemptHistory: AttemptRecord[];
  missedQuestionIds: string[];
  flashcardReviewIds: string[];
  flashcardKnownIds: string[];
  lastStudySessionDate: string | null;
}

export interface TeamRecord {
  id: string;
  name: string;
}

export interface QuestionAward {
  questionId: string;
  teamId: string;
  roundKey: RoundKey;
  basePoints: number;
  bonusPoints: number;
}

export interface LightningAward {
  questionId: string;
  teamId: string;
  delta: number;
}

export interface RelayState {
  teams: TeamRecord[];
  teacherDisplayMode: boolean;
  questionAwards: Record<string, QuestionAward>;
  lightningAwards: Record<string, LightningAward>;
  manualAdjustments: Record<string, Partial<Record<RoundKey, number>>>;
}

export interface CategoryProgress {
  category: CategoryId;
  attempted: number;
  correct: number;
  accuracy: number;
}

export interface TeamScoreRow {
  teamId: string;
  name: string;
  R1: number;
  R2: number;
  R3: number;
  R4: number;
  R5: number;
  Lightning: number;
  total: number;
}
