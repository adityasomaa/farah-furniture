"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { SLATS, type Phase, type Variant, timingFor } from "./transition-config";
import styles from "./transition-curtain.module.css";

const BRAND = site.wordmark.split("");

type Props = {
  phase: Phase;
  variant: Variant;
  label: string;
  index: string;
};

/** Counts 000 -> 100 by writing to the DOM, never through React state. */
function Counter({ duration, active }: { duration: number; active: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active) return;
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = "100";
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out-quart, so the count decelerates into 100
      const eased = 1 - Math.pow(1 - t, 4);
      node.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, active]);

  return (
    <span ref={ref} className={styles.count} suppressHydrationWarning>
      000
    </span>
  );
}

export function TransitionCurtain({ phase, variant, label, index }: Props) {
  const isIntro = phase === "intro";
  const isHome = variant === "home" || isIntro;
  const t = timingFor(variant, isIntro);
  const slats = isHome ? SLATS : 1;

  const style = {
    "--close-ms": `${t.close}ms`,
    "--open-ms": `${t.open}ms`,
    "--hold-ms": `${t.hold}ms`,
  } as CSSProperties;

  return (
    <div
      className={styles.curtain}
      data-phase={phase}
      data-variant={isHome ? "home" : "route"}
      style={style}
      aria-hidden={phase === "idle"}
    >
      {/* Trailing panel: only the route wipe uses it. */}
      {!isHome && (
        <div className={styles.under} aria-hidden>
          <div className={styles.panel} />
        </div>
      )}

      <div className={styles.panels} aria-hidden>
        {Array.from({ length: slats }, (_, i) => (
          <div
            key={i}
            className={styles.panel}
            style={
              {
                transitionDelay: isHome ? `${i * t.slat}ms` : undefined,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className={styles.content}>
        {isHome ? (
          <div className={styles.card}>
            <div className={styles.mark}>
              {BRAND.map((letter, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </div>
            <span className={styles.markSub}>
              Interior Design &amp; Furniture — Jakarta
            </span>
            <div className={styles.meter}>
              <div className={styles.meterFill} />
            </div>
            <Counter
              duration={t.hold}
              active={phase === "intro" || phase === "held"}
            />
          </div>
        ) : (
          <div className={styles.plate}>
            <span className={styles.plateIndex}>{index}</span>
            <span className={styles.plateLabel}>{label}</span>
            <span className={styles.plateRule} />
          </div>
        )}
      </div>

      {/* Announces the destination once the swap has happened. */}
      <p className="sr-only" role="status" aria-live="polite">
        {phase === "held" ? `${label} loaded` : ""}
      </p>
    </div>
  );
}
