/**
 * Single source of truth for the page-transition timeline.
 *
 * Every transition runs the same four beats, in this order:
 *   1. close    — a panel covers the viewport
 *   2. swap     — the route commits while nothing is visible
 *   3. reset    — scroll jumps to the top while nothing is visible
 *   4. open     — the panel clears the viewport
 *
 * The CSS durations below are handed to the panels as custom properties so
 * the stylesheet and the JS scheduler can never drift apart.
 */

export type Variant = "home" | "route";
export type Phase = "intro" | "idle" | "closing" | "held" | "opening";

export const TIMING = {
  /** First paint of the site: the brand card plays, then clears. */
  intro: {
    close: 0,
    hold: 1900,
    open: 1000,
    slat: 90,
  },
  /** Navigating *to* the home page from elsewhere. */
  home: {
    close: 760,
    hold: 900,
    open: 980,
    slat: 90,
  },
  /** Navigating to any non-home page. */
  route: {
    close: 700,
    hold: 420,
    open: 820,
    slat: 0,
  },
} as const;

/** Hard ceiling on how long we wait for the new route to commit. */
export const ROUTE_COMMIT_TIMEOUT = 2600;

/** Number of vertical slats in the home/intro reveal. */
export const SLATS = 3;

export function timingFor(variant: Variant, isIntro = false) {
  if (isIntro) return TIMING.intro;
  return variant === "home" ? TIMING.home : TIMING.route;
}

/** Total wall-clock of a transition, used only for logging/debugging. */
export function totalFor(variant: Variant, isIntro = false) {
  const t = timingFor(variant, isIntro);
  return t.close + t.hold + t.open + t.slat * (SLATS - 1);
}
