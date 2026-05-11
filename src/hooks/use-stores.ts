"use client";

import { useLocalStorageState } from "@/hooks/use-local-storage-state";
import {
  defaultProgress,
  defaultRelayState,
  FLASHCARD_FILTER_KEY,
  PROGRESS_STORAGE_KEY,
  RELAY_STORAGE_KEY,
} from "@/lib/storage";

export function useStudentProgress() {
  return useLocalStorageState(PROGRESS_STORAGE_KEY, defaultProgress);
}

export function useRelayState() {
  return useLocalStorageState(RELAY_STORAGE_KEY, defaultRelayState);
}

export function useFlashcardFilter() {
  return useLocalStorageState<string>(FLASHCARD_FILTER_KEY, "ALL");
}
