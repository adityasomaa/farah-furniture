"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { legalNav, nav, site, studios } from "@/lib/site";
import { useScrollLock } from "@/lib/scroll-lock";
import { TransitionLink } from "./transition-link";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lifted, setLifted] = useState(false);
  const lastY = useRef(0);

  /* Hide on scroll down, reveal on scroll up. Transform only. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setLifted(y > 24);
      if (y < 120) setHidden(false);
      else setHidden(y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The menu holds the scroll lock while it is open, alongside whatever
     the transition curtain may also be holding. */
  useScrollLock(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-100 transition-transform duration-500",
          "[transition-timing-function:var(--ease-out-expo)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div
          className={cn(
            "transition-colors duration-500",
            lifted && !open
              ? "border-b border-rule/70 bg-bone/80 backdrop-blur-xl"
              : "border-b border-transparent",
          )}
        >
          <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
            <TransitionLink
              href="/"
              onNavigate={() => setOpen(false)}
              aria-label={`${site.name} — home`}
              className={cn(
                "group flex items-baseline gap-2 transition-colors",
                open ? "text-bone" : "text-ink hover:text-ember",
              )}
            >
              <span className="font-display text-[1.375rem] leading-none tracking-[0.06em]">
                {site.wordmark}
              </span>
              <span
                className={cn(
                  // Hidden on the narrowest screens: the lockup would
                  // otherwise crowd the hamburger at 375px.
                  "hidden font-mono text-[0.625rem] tracking-[0.22em] uppercase transition-colors min-[400px]:inline",
                  open ? "text-bone/50" : "text-ash",
                )}
              >
                {site.wordmarkSuffix}
              </span>
            </TransitionLink>

            <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <TransitionLink
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative py-1 text-[0.8125rem] tracking-[0.01em] text-ink-soft transition-colors hover:text-ink"
                  >
                    <span className="mr-1.5 font-mono text-[0.625rem] text-ash-dim">
                      {item.index}
                    </span>
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-px h-px origin-left bg-ember transition-transform duration-400",
                        "[transition-timing-function:var(--ease-out-expo)]",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </TransitionLink>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <TransitionLink
                href="/contact"
                className="hidden rounded-full border border-ink px-5 py-2.5 text-[0.75rem] tracking-[0.02em] text-ink transition-all duration-300 hover:bg-ink hover:text-bone active:scale-[0.97] lg:inline-flex"
              >
                Start a project
              </TransitionLink>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={cn(
                  "relative grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors duration-300 lg:hidden",
                  open
                    ? "border-bone/30 text-bone"
                    : "border-rule-dim text-ink hover:border-ink",
                )}
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span aria-hidden className="relative block h-[9px] w-[18px]">
                  <span
                    className={cn(
                      "absolute left-0 block h-px w-full bg-current transition-all duration-400",
                      "[transition-timing-function:var(--ease-out-expo)]",
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 block h-px bg-current transition-all duration-400",
                      "[transition-timing-function:var(--ease-out-expo)]",
                      open
                        ? "bottom-1/2 w-full translate-y-1/2 -rotate-45"
                        : "bottom-0 w-[70%]",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-90 flex flex-col bg-ink text-bone lg:hidden"
          >
            <div className="shell flex flex-1 flex-col justify-center pt-24 pb-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {nav.map((item, i) => {
                  const active = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ y: 34, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 12, opacity: 0, transition: { duration: 0.2 } }}
                      transition={{
                        duration: 0.7,
                        delay: 0.18 + i * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="border-b border-bone/10"
                    >
                      <TransitionLink
                        href={item.href}
                        onNavigate={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-4 sm:py-5"
                      >
                        <span className="font-mono text-[0.625rem] tracking-[0.2em] text-ember-lift">
                          {item.index}
                        </span>
                        <span
                          className={cn(
                            "font-display text-[2.25rem] leading-none tracking-[-0.02em] transition-all duration-500 sm:text-[3rem]",
                            "[transition-timing-function:var(--ease-out-expo)]",
                            active
                              ? "text-bone"
                              : "text-bone/55 group-hover:translate-x-2 group-hover:text-bone",
                          )}
                        >
                          {item.label}
                        </span>
                      </TransitionLink>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-10 grid gap-8 sm:grid-cols-2"
              >
                <div className="grid gap-2">
                  <span className="eyebrow text-ash-dim">Reach us</span>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-bone/80 underline-offset-4 hover:text-bone hover:underline"
                  >
                    {site.email}
                  </a>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="font-mono text-sm text-bone/60 hover:text-bone"
                  >
                    {site.phone}
                  </a>
                </div>
                <div className="grid gap-2">
                  <span className="eyebrow text-ash-dim">Studios</span>
                  {studios.map((s) => (
                    <p key={s.city} className="text-sm text-bone/60">
                      <span className="text-bone/80">{s.city}</span> — {s.line1}
                    </p>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.58 }}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-bone/10 pt-6"
              >
                {legalNav.map((item) => (
                  <TransitionLink
                    key={item.href}
                    href={item.href}
                    onNavigate={() => setOpen(false)}
                    className="font-mono text-[0.6875rem] tracking-[0.14em] text-bone/45 uppercase hover:text-bone"
                  >
                    {item.label}
                  </TransitionLink>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
