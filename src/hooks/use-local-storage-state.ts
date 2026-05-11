"use client";

import { Dispatch, SetStateAction, useCallback, useSyncExternalStore } from "react";

import { writeStorage } from "@/lib/storage";

const storageSnapshotCache = new Map<string, { raw: string | null; value: unknown }>();

function getCachedStorageSnapshot<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  const raw = window.localStorage.getItem(key);
  const cached = storageSnapshotCache.get(key);

  if (cached && cached.raw === raw) {
    return cached.value as T;
  }

  if (raw === null) {
    storageSnapshotCache.set(key, { raw, value: fallback });
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw) as T;
    storageSnapshotCache.set(key, { raw, value: parsed });
    return parsed;
  } catch {
    storageSnapshotCache.set(key, { raw, value: fallback });
    return fallback;
  }
}

export function useLocalStorageState<T>(
  key: string,
  initialValue: T,
): [T, Dispatch<SetStateAction<T>>, boolean] {
  const subscribe = useCallback((onStoreChange: () => void) => {
    if (typeof window === "undefined") {
      return () => undefined;
    }

    const handleChange = () => onStoreChange();
    window.addEventListener("storage", handleChange);
    window.addEventListener("ap-csp-storage", handleChange as EventListener);

    return () => {
      window.removeEventListener("storage", handleChange);
      window.removeEventListener("ap-csp-storage", handleChange as EventListener);
    };
  }, []);

  const getSnapshot = useCallback(
    () => getCachedStorageSnapshot(key, initialValue),
    [initialValue, key],
  );
  const value = useSyncExternalStore(subscribe, getSnapshot, () => initialValue);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const setValue: Dispatch<SetStateAction<T>> = useCallback(
    (nextValue) => {
      const resolved =
        typeof nextValue === "function"
          ? (nextValue as (current: T) => T)(getCachedStorageSnapshot(key, initialValue))
          : nextValue;

      writeStorage(key, resolved);
      storageSnapshotCache.set(key, {
        raw: JSON.stringify(resolved),
        value: resolved,
      });

      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("ap-csp-storage"));
      }
    },
    [initialValue, key],
  );

  return [value, setValue, hydrated];
}
