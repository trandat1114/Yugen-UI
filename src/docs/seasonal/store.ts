import { useSyncExternalStore } from "react";
import type { SeasonalEntry } from "./manifest";

/**
 * Current seasonal theme (#519). Tiny and in the main chunk: pages read it through `useSeasonal`; the runtime that
 * fetches and validates the manifest (./runtime.ts) loads after first paint and writes here.
 */
export interface SeasonalState {
  entry: SeasonalEntry | null;
  /** Where the entry came from; "preview" only inside the dashboard frame. */
  source: "live" | "cache" | "preview" | null;
  /** "reduce" when the dashboard simulates reduced motion or Save-Data is on. */
  motion: "normal" | "reduce";
  /** Dashboard preview: which part of the page to show. */
  focus: "hero" | "chapter" | null;
  /** Bumped on each preview update so one-time reveals can replay. */
  revision: number;
  /** The reader turned seasonal decorations off in the appearance menu (#533). */
  off: boolean;
}

const INITIAL: SeasonalState = { entry: null, source: null, motion: "normal", focus: null, revision: 0, off: false };
let state = INITIAL;
const listeners = new Set<() => void>();

export const getSeasonal = () => state;

export function setSeasonal(patch: Partial<SeasonalState>) {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}

/** Test helper. */
export function resetSeasonal() {
  state = INITIAL;
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Prerender and hydration see no theme, so the server HTML and the first client render match. */
export function useSeasonal() {
  return useSyncExternalStore(subscribe, getSeasonal, () => INITIAL);
}
