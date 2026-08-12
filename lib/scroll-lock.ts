"use client";

import { useEffect } from "react";

/**
 * Reference-counted scroll lock.
 *
 * Several things can want the document frozen at once — the transition
 * curtain, the mobile menu, the gallery overlay. Toggling a class directly
 * from each of them means whichever releases first unlocks the page while
 * the others still need it. Counting fixes that: the lock lifts only when
 * every holder has released.
 */

let holders = 0;

function apply() {
  const on = holders > 0;
  document.documentElement.classList.toggle("is-locked", on);
  document.body.classList.toggle("is-locked", on);
}

export function lockScroll() {
  holders += 1;
  apply();
}

export function unlockScroll() {
  holders = Math.max(0, holders - 1);
  apply();
}

/** Holds the lock for as long as `active` is true, releasing on unmount. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lockScroll();
    return unlockScroll;
  }, [active]);
}
