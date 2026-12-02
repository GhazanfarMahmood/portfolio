/**
 * A tiny mutable store shared between the DOM and the WebGL scene.
 *
 * Scroll and pointer values change every frame, so they are written
 * here directly instead of through React state — the scene reads them
 * inside `useFrame` without causing any React re-renders.
 */
export const sceneStore = {
  /** 0 → 1 progress through the hero scroll sequence */
  progress: 0,
  /** Normalised pointer position, -1 → 1 on both axes */
  pointer: { x: 0, y: 0 },
  /** Set from prefers-reduced-motion */
  reducedMotion: false,
};

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Remap `v` from [a, b] to [0, 1], clamped. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

/** Smooth ease-in-out for scroll-driven values. */
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
