import { useEffect, useState, type CSSProperties } from "react";

/*
 * Shared storyboard helpers for the v2 marketing and auth pages.
 *
 * Animations are CSS transitions on transform/opacity (and stroke-dashoffset for lines), not a JS
 * animation loop: they play while the page is still loading, when the main thread is busiest, and
 * compositor-driven transitions keep their frames.
 */

/* Entrances: strong ease-out, so movement starts immediately and settles softly */
export const ENTER = {
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  fadeMs: 520, // opacity
  moveMs: 640, // transform
};

/* Drawing a connection is on-screen movement, so a strong ease-in-out */
export const DRAW = {
  easing: "cubic-bezier(0.77, 0, 0.175, 1)",
  ms: 620,
};

export type Reveal = {
  offsetY: number; // px the element rises from
  scale: number; // scale before appearing (never 0)
};

/** Style for an element that appears at a stage. `instant` skips the transition (reset, reduced motion). */
export function reveal(visible: boolean, cfg: Reveal, { delay = 0, instant = false } = {}): CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : `translateY(${cfg.offsetY}px) scale(${cfg.scale})`,
    transition: instant
      ? "none"
      : `opacity ${ENTER.fadeMs}ms ${ENTER.easing}, transform ${ENTER.moveMs}ms ${ENTER.easing}`,
    transitionDelay: visible && !instant ? `${delay}ms` : "0ms",
  };
}

/** Style for an SVG path with pathLength={1} and strokeDasharray="1" that draws itself in. */
export function drawStyle(visible: boolean, instant: boolean): CSSProperties {
  return {
    strokeDashoffset: visible ? 0 : 1,
    transition: instant ? "none" : `stroke-dashoffset ${DRAW.ms}ms ${DRAW.easing}`,
  };
}

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduce(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduce;
}

/**
 * Plays a storyboard once on mount. `steps` are ms after mount for stages 1…n; pass a module-level constant.
 * Returns the current stage, whether changes should skip transitions (reset or reduced motion), and replay().
 * Reduced motion jumps straight to the final stage.
 */
export function useStoryboard(steps: readonly number[]) {
  const reduceMotion = usePrefersReducedMotion();
  const finalStage = steps.length;
  const [stage, setStage] = useState(reduceMotion ? finalStage : 0);
  const [replayTrigger, setReplayTrigger] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setStage(finalStage);
      return;
    }
    setStage(0);
    const timers = steps.map((at, i) => setTimeout(() => setStage(i + 1), at));
    return () => timers.forEach(clearTimeout);
  }, [reduceMotion, replayTrigger, steps, finalStage]);

  return {
    stage,
    // Resetting to 0 snaps back instantly; only forward steps animate.
    instant: stage === 0 || reduceMotion,
    replay: () => setReplayTrigger((n) => n + 1),
  };
}
