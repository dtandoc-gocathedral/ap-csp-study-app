import type {
  AttemptRecord,
  CategoryId,
  PracticeMode,
  QuestionAward,
  RelayState,
  RoundKey,
  StudentProgress,
  TeamRecord,
  TeamScoreRow,
} from "@/types/apcsp";

export const PROGRESS_STORAGE_KEY = "ap-csp-progress-v1";
export const FLASHCARD_FILTER_KEY = "ap-csp-flashcard-filter";
export const RELAY_STORAGE_KEY = "ap-csp-relay-v1";

export const defaultProgress: StudentProgress = {
  attemptHistory: [],
  missedQuestionIds: [],
  flashcardReviewIds: [],
  flashcardKnownIds: [],
  lastStudySessionDate: null,
};

export const defaultRelayState: RelayState = {
  teams: Array.from({ length: 3 }, (_, index) => ({
    id: `team-${index + 1}`,
    name: `Team ${index + 1}`,
  })),
  teacherDisplayMode: false,
  questionAwards: {},
  lightningAwards: {},
  manualAdjustments: {},
};

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function recordAttempt(
  progress: StudentProgress,
  questionId: string,
  category: CategoryId,
  correct: boolean,
  mode: PracticeMode,
): StudentProgress {
  const attempt: AttemptRecord = {
    questionId,
    category,
    correct,
    mode,
    answeredAt: new Date().toISOString(),
  };

  const missedQuestionIds = correct
    ? progress.missedQuestionIds.filter((id) => id !== questionId)
    : Array.from(new Set([...progress.missedQuestionIds, questionId]));

  return {
    ...progress,
    attemptHistory: [...progress.attemptHistory, attempt],
    missedQuestionIds,
    lastStudySessionDate: new Date().toISOString(),
  };
}

export function toggleFlashcardReview(progress: StudentProgress, flashcardId: string, reviewAgain: boolean) {
  const nextReviewIds = reviewAgain
    ? Array.from(new Set([...progress.flashcardReviewIds, flashcardId]))
    : progress.flashcardReviewIds.filter((id) => id !== flashcardId);

  const nextKnownIds = reviewAgain
    ? progress.flashcardKnownIds.filter((id) => id !== flashcardId)
    : Array.from(new Set([...progress.flashcardKnownIds, flashcardId]));

  return {
    ...progress,
    flashcardReviewIds: nextReviewIds,
    flashcardKnownIds: nextKnownIds,
    lastStudySessionDate: new Date().toISOString(),
  };
}

export function createTeams(teamCount: number) {
  return Array.from({ length: teamCount }, (_, index) => ({
    id: `team-${index + 1}`,
    name: `Team ${index + 1}`,
  }));
}

export function updateTeams(state: RelayState, teams: TeamRecord[]): RelayState {
  const preservedManual = Object.fromEntries(
    teams.map((team) => [team.id, state.manualAdjustments[team.id] ?? {}]),
  );

  return {
    ...state,
    teams,
    manualAdjustments: preservedManual,
  };
}

export function setTeacherDisplayMode(state: RelayState, enabled: boolean): RelayState {
  return {
    ...state,
    teacherDisplayMode: enabled,
  };
}

export function applyQuestionAward(
  state: RelayState,
  award: QuestionAward | null,
  questionId: string,
): RelayState {
  const questionAwards = { ...state.questionAwards };

  if (award) {
    questionAwards[questionId] = award;
  } else {
    delete questionAwards[questionId];
  }

  return {
    ...state,
    questionAwards,
  };
}

export function applyLightningAward(
  state: RelayState,
  questionId: string,
  teamId: string | null,
  delta: number | null,
): RelayState {
  const lightningAwards = { ...state.lightningAwards };

  if (teamId && delta !== null) {
    lightningAwards[questionId] = {
      questionId,
      teamId,
      delta,
    };
  } else {
    delete lightningAwards[questionId];
  }

  return {
    ...state,
    lightningAwards,
  };
}

export function adjustManualScore(
  state: RelayState,
  teamId: string,
  roundKey: RoundKey,
  value: number,
): RelayState {
  return {
    ...state,
    manualAdjustments: {
      ...state.manualAdjustments,
      [teamId]: {
        ...state.manualAdjustments[teamId],
        [roundKey]: value,
      },
    },
  };
}

export function computeTeamScores(state: RelayState): TeamScoreRow[] {
  return state.teams.map((team) => {
    const base: Record<RoundKey, number> = {
      R1: 0,
      R2: 0,
      R3: 0,
      R4: 0,
      R5: 0,
      Lightning: 0,
    };

    Object.values(state.questionAwards).forEach((award) => {
      if (award.teamId === team.id) {
        base[award.roundKey] += award.basePoints + award.bonusPoints;
      }
    });

    Object.values(state.lightningAwards).forEach((award) => {
      if (award.teamId === team.id) {
        base.Lightning += award.delta;
      }
    });

    const manual = state.manualAdjustments[team.id] ?? {};
    (Object.keys(base) as RoundKey[]).forEach((roundKey) => {
      base[roundKey] += manual[roundKey] ?? 0;
    });

    return {
      teamId: team.id,
      name: team.name,
      R1: base.R1,
      R2: base.R2,
      R3: base.R3,
      R4: base.R4,
      R5: base.R5,
      Lightning: base.Lightning,
      total: base.R1 + base.R2 + base.R3 + base.R4 + base.R5 + base.Lightning,
    };
  });
}

export function roundIdToKey(roundId: string): RoundKey {
  switch (roundId) {
    case "round-1":
      return "R1";
    case "round-2":
      return "R2";
    case "round-3":
      return "R3";
    case "round-4":
      return "R4";
    case "round-5":
      return "R5";
    default:
      return "Lightning";
  }
}
