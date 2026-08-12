"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Desktop-only smooth scrolling.
 *
 * Tablets and phones keep their native inertia: hijacking momentum scroll
 * on a touch device costs more than it buys, and iPadOS in particular
 * fights the rAF loop. The query below is deliberately strict —
 * `pointer: fine` excludes touch tablets even at desktop widths.
 */
const DESKTOP = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia(DESKTOP);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lenis: Lenis | null = null;
    let raf = 0;

    // Lenis writes its own classes onto <html>. Clearing them once can lose
    // a race with its teardown, so we clear again on the next frame.
    const clearClasses = () =>
      document.documentElement.classList.remove(
        "lenis",
        "lenis-smooth",
        "lenis-scrolling",
        "lenis-stopped",
      );

    const stop = () => {
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      cancelAnimationFrame(raf);
      clearClasses();
      // Only sweep again if we are still stopped — otherwise a resize back
      // to desktop would have this strip the classes off a live instance.
      requestAnimationFrame(() => {
        if (!lenis) clearClasses();
      });
    };

    const start = () => {
      if (lenis || !media.matches || reduced.matches) return;

      lenis = new Lenis({
        duration: 1.15,
        // ease-out-expo: fast pickup, long settle. Matches the curtain.
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        // Never smooth touch input, even if a hybrid device slips through.
        syncTouch: false,
        touchMultiplier: 0,
        wheelMultiplier: 1,
        autoResize: true,
      });

      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    const sync = () => {
      if (media.matches && !reduced.matches) start();
      else stop();
    };

    sync();

    /* The curtain owns scroll position during a transition. */
    const onClosing = () => lenis?.stop();
    const onReset = () => {
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    const onRevealed = () => {
      lenis?.start();
      lenis?.resize();
    };

    media.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    window.addEventListener("farah:closing", onClosing);
    window.addEventListener("farah:reset-scroll", onReset);
    window.addEventListener("farah:revealed", onRevealed);

    return () => {
      media.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      window.removeEventListener("farah:closing", onClosing);
      window.removeEventListener("farah:reset-scroll", onReset);
      window.removeEventListener("farah:revealed", onRevealed);
      stop();
    };
  }, []);

  return null;
}
