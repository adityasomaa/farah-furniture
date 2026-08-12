"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  ALL_OFF,
  ALL_ON,
  CATEGORIES,
  type Category,
  type Consent,
  getConsent,
  setConsent,
} from "@/lib/consent";
import { useConsent } from "@/lib/use-consent";
import { TransitionLink } from "./transition-link";

type Draft = Pick<Consent, "analytics" | "preferences" | "marketing">;

const EASE = [0.16, 1, 0.3, 1] as const;

function Switch({
  checked,
  disabled,
  onChange,
  label,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-300",
        "after:absolute after:top-1/2 after:h-4 after:w-4 after:-translate-y-1/2 after:rounded-full",
        "after:transition-transform after:duration-300 after:[transition-timing-function:var(--ease-out-expo)]",
        checked
          ? "border-ember-lift bg-ember-lift/25 after:translate-x-[1.375rem] after:bg-ember-lift"
          : "border-bone/25 bg-bone/5 after:translate-x-[0.1875rem] after:bg-bone/50",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
      )}
    />
  );
}

export function CookieConsent() {
  const stored = useConsent();
  /* The banner waits for the intro curtain rather than appearing over it. */
  const [revealed, setRevealed] = useState(false);
  /* Set when the footer or privacy page reopens preferences deliberately. */
  const [reopened, setReopened] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [detail, setDetail] = useState(false);
  const [draft, setDraft] = useState<Draft>({
    analytics: false,
    preferences: false,
    marketing: false,
  });
  const panelRef = useRef<HTMLDivElement>(null);

  const undecided = stored === null;
  const visible = !dismissed && (reopened || (undecided && revealed));

  useEffect(() => {
    const show = () => setRevealed(true);
    window.addEventListener("farah:revealed", show, { once: true });
    // Fallback in case the reveal event fired before this mounted.
    const timer = setTimeout(show, 4200);
    return () => {
      window.removeEventListener("farah:revealed", show);
      clearTimeout(timer);
    };
  }, []);

  /* Footer / privacy page can reopen this at any time. */
  useEffect(() => {
    const open = () => {
      const existing = getConsent();
      if (existing) {
        setDraft({
          analytics: existing.analytics,
          preferences: existing.preferences,
          marketing: existing.marketing,
        });
      }
      setDetail(true);
      setDismissed(false);
      setReopened(true);
    };
    window.addEventListener("farah:consent-open", open);
    return () => window.removeEventListener("farah:consent-open", open);
  }, []);

  /* Escape closes it, but only once a choice actually exists. */
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !getConsent()) return;
      setReopened(false);
      setDismissed(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  const commit = useCallback((value: Draft) => {
    setConsent(value);
    setReopened(false);
    setDismissed(true);
    setDetail(false);
  }, []);

  const acceptAll = () => commit(ALL_ON);
  const rejectAll = () => commit(ALL_OFF);
  const saveSelection = () => commit(draft);
  const close = () => {
    setReopened(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="consent"
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{
            y: 20,
            opacity: 0,
            // Stop capturing clicks the moment it starts leaving, so an
            // interrupted exit can never leave an invisible click trap.
            pointerEvents: "none",
            transition: { duration: 0.32 },
          }}
          transition={{ duration: 0.72, ease: EASE, delay: 0.12 }}
          className={cn(
            "fixed z-110 bg-ink text-bone shadow-[0_24px_70px_-24px_oklch(0.19_0.011_62/0.6)]",
            "inset-x-3 bottom-3 rounded-2xl",
            "sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[26.5rem] sm:rounded-lg",
            // Keeps clear of the floating contact button on small screens.
            "max-sm:mb-[4.75rem]",
          )}
        >
          <div className="max-h-[min(78dvh,40rem)] overflow-y-auto overscroll-contain p-5 sm:p-6">
            <p className="eyebrow text-ember-lift">Cookies</p>
            <h2
              id="consent-title"
              className="mt-3 font-display text-[1.5rem] leading-tight text-bone"
            >
              We keep this short
            </h2>
            <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-bone/65">
              Only the strictly necessary cookies run before you choose.
              Everything else stays off until you switch it on, and you can
              change your mind from the footer at any time.
            </p>

            <AnimatePresence initial={false}>
              {detail && (
                <motion.div
                  key="detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <ul className="mt-5 divide-y divide-bone/10 border-y border-bone/10">
                    {CATEGORIES.map((cat) => {
                      const isLocked = Boolean(cat.locked);
                      const checked = isLocked
                        ? true
                        : draft[cat.key as keyof Draft];
                      return (
                        <li
                          key={cat.key}
                          className="flex items-start gap-4 py-4"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[0.8125rem] font-medium text-bone">
                                {cat.name}
                              </span>
                              {isLocked && (
                                <span className="font-mono text-[0.5625rem] tracking-[0.16em] text-ash-dim uppercase">
                                  Always on
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-[0.75rem] leading-relaxed text-bone/55">
                              {cat.body}
                            </p>
                            <p className="mt-1.5 font-mono text-[0.625rem] text-bone/35">
                              {cat.examples}
                            </p>
                          </div>
                          <div className="pt-1">
                            <Switch
                              label={cat.name}
                              checked={checked}
                              disabled={isLocked}
                              onChange={(v) =>
                                setDraft((d) => ({
                                  ...d,
                                  [cat.key as Category]: v,
                                }))
                              }
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5 flex flex-col gap-2.5">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="h-11 flex-1 rounded-full bg-bone px-4 text-[0.8125rem] font-medium text-ink transition-transform duration-200 hover:bg-white active:scale-[0.98]"
                >
                  Accept all
                </button>
                <button
                  type="button"
                  onClick={detail ? saveSelection : rejectAll}
                  className="h-11 flex-1 rounded-full border border-bone/25 px-4 text-[0.8125rem] text-bone transition-colors duration-200 hover:border-bone/60 active:scale-[0.98]"
                >
                  {detail ? "Save choices" : "Reject all"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => setDetail((v) => !v)}
                  aria-expanded={detail}
                  className="text-[0.75rem] text-bone/55 underline underline-offset-4 transition-colors hover:text-bone"
                >
                  {detail ? "Hide details" : "Manage individually"}
                </button>
                <TransitionLink
                  href="/privacy"
                  onNavigate={close}
                  className="font-mono text-[0.625rem] tracking-[0.14em] text-bone/40 uppercase transition-colors hover:text-bone"
                >
                  Privacy
                </TransitionLink>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
