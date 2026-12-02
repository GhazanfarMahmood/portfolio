"use client";

import { useSyncExternalStore } from "react";

/**
 * Tracks what must be ready before the loader disappears:
 * web fonts, the window `load` event, and the first rendered
 * frame of the 3D scene (or confirmation that WebGL is unavailable).
 */
type Task = "fonts" | "window" | "scene";

const done = new Set<Task>();
const listeners = new Set<() => void>();
let revealed = false;

const emit = () => listeners.forEach((l) => l());

export const loadStore = {
  total: 3,
  complete(task: Task) {
    if (done.has(task)) return;
    done.add(task);
    emit();
  },
  /** Called by the loader once its exit animation starts. */
  reveal() {
    if (revealed) return;
    revealed = true;
    emit();
  },
  get count() {
    return done.size;
  },
  get revealed() {
    return revealed;
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

/** Number of finished load tasks (0 → 3). */
export function useLoadCount() {
  return useSyncExternalStore(loadStore.subscribe, () => loadStore.count, () => 0);
}

/** True once the loader has started leaving — use it to start entrance animations. */
export function useRevealed() {
  return useSyncExternalStore(loadStore.subscribe, () => loadStore.revealed, () => false);
}
