"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  imageFor,
  projectCategories,
  projects,
  RATIO_CLASS,
  RATIO_SIZE,
  waLink,
  type Project,
  type ProjectCategory,
} from "@/lib/site";
import { useScrollLock } from "@/lib/scroll-lock";

const EASE = [0.16, 1, 0.3, 1] as const;

type Filter = "All" | ProjectCategory;

export function GalleryGrid() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);

  const tabs = useMemo(() => ["All", ...projectCategories] as const, []);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  const countFor = (tab: string) =>
    tab === "All"
      ? projects.length
      : projects.filter((p) => p.category === tab).length;

  useScrollLock(Boolean(active));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Filter by property type, which is how clients look for work. */}
      <div
        role="group"
        aria-label="Filter projects by type"
        className="-mx-[var(--spacing-gutter)] flex gap-2 overflow-x-auto px-[var(--spacing-gutter)] pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {tabs.map((tab) => {
          const on = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab as Filter)}
              aria-pressed={on}
              className={cn(
                "h-10 shrink-0 rounded-full border px-4 text-[0.8125rem] whitespace-nowrap transition-all duration-300",
                on
                  ? "border-ink bg-ink text-bone"
                  : "border-rule-dim text-ash hover:border-ink hover:text-ink",
              )}
            >
              {tab}
              <span className="ml-2 font-mono text-[0.625rem] opacity-55">
                {countFor(tab)}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout={!reduced}
        className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.article
              key={project.slug}
              layout={!reduced}
              layoutId={reduced ? undefined : `card-${project.slug}`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.24 } }}
              transition={{ duration: 0.62, ease: EASE, delay: (i % 3) * 0.05 }}
              // Third item in every row drops down, breaking the strict grid.
              className={cn(i % 3 === 2 && "lg:mt-16")}
            >
              <button
                type="button"
                onClick={() => setActive(project)}
                aria-label={`Open ${project.title}`}
                className="group block w-full text-left"
              >
                <div className="relative overflow-hidden bg-bone-deep">
                  <motion.img
                    layoutId={reduced ? undefined : `image-${project.slug}`}
                    src={imageFor(project.seed, ...RATIO_SIZE[project.ratio])}
                    alt={`${project.title} — drawn plate standing in for project photography`}
                    width={RATIO_SIZE[project.ratio][0]}
                    height={RATIO_SIZE[project.ratio][1]}
                    loading={i < 3 ? "eager" : "lazy"}
                    className={cn(
                      RATIO_CLASS[project.ratio],
                      "w-full object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04]",
                    )}
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-bone/85 px-3 py-1 font-mono text-[0.5625rem] tracking-[0.16em] text-ink uppercase backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-5 border-t border-rule pt-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.5rem] leading-tight text-ink transition-colors group-hover:text-ember">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 truncate text-[0.8125rem] text-ash">
                      {project.place}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[0.6875rem] tracking-[0.12em] text-ash-dim tabular-nums">
                    {project.year}
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <div className="mt-16 border-y border-rule py-20 text-center">
          <p className="font-display text-[1.75rem] text-ink">
            Nothing published under {filter} yet
          </p>
          <p className="mt-3 text-[0.9375rem] text-ash">
            We have built in this category, but those projects are still private.
          </p>
          <button
            type="button"
            onClick={() => setFilter("All")}
            className="mt-7 h-11 rounded-full border border-ink px-6 text-[0.8125rem] text-ink transition-colors hover:bg-ink hover:text-bone"
          >
            Show everything
          </button>
        </div>
      )}

      {/* Expanded view — shared element rather than a stacked modal. */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-120 overflow-y-auto overscroll-contain bg-bone/92 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close project"
              className="fixed top-5 right-5 z-10 grid h-12 w-12 place-items-center rounded-full border border-rule-dim bg-bone text-ink transition-colors hover:bg-ink hover:text-bone sm:top-7 sm:right-7"
            >
              <X size={19} strokeWidth={1.5} aria-hidden />
            </button>

            <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
              <div className="lg:col-span-7">
                <motion.div layoutId={reduced ? undefined : `card-${active.slug}`}>
                  <motion.img
                    layoutId={reduced ? undefined : `image-${active.slug}`}
                    src={imageFor(active.seed, 1600, 1200)}
                    alt={`${active.title} — drawn plate standing in for project photography`}
                    width={1600}
                    height={1200}
                    className="w-full object-cover"
                  />
                </motion.div>

                {/* Photograph, 3D view, and detail shots sit together. */}
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {[
                    { key: "3d", label: "3D view", variant: "axon" as const },
                    { key: "plan", label: "Plan", variant: "plan" as const },
                    { key: "detail", label: "Detail", variant: "section" as const },
                  ].map((shot) => (
                    <figure key={shot.key}>
                      <img
                        src={imageFor(
                          `${active.seed}-${shot.key}`,
                          600,
                          450,
                          { variant: shot.variant },
                        )}
                        alt={`${active.title} — ${shot.label}`}
                        width={600}
                        height={450}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <figcaption className="mt-2 font-mono text-[0.5625rem] tracking-[0.16em] text-ash-dim uppercase">
                        {shot.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.18 }}
                className="lg:col-span-4 lg:col-start-9 lg:pt-6"
              >
                <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-ember">
                  {active.category} · {active.year}
                </p>
                <h2 className="display mt-4 text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
                  {active.title}
                </h2>
                <p className="measure mt-6 text-[1.0625rem] leading-relaxed text-ink-soft">
                  {active.blurb}
                </p>

                <dl className="mt-10 border-t border-rule">
                  {[
                    { k: "Location", v: active.place },
                    { k: "Type", v: active.category },
                    { k: "Area", v: active.area },
                    { k: "Engagement", v: active.service },
                    { k: "Completed", v: active.year },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-baseline justify-between gap-6 border-b border-rule py-3.5"
                    >
                      <dt className="eyebrow">{row.k}</dt>
                      <dd className="text-right text-[0.875rem] text-ink">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <p className="eyebrow">Scope of work</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {active.scope.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-rule-dim px-3.5 py-1.5 text-[0.75rem] text-ash"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waLink(
                    `Halo Farah, saya lihat project ${active.title} di website. Saya tertarik untuk project serupa, boleh minta info?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-sm text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
                >
                  <MessageCircle size={16} strokeWidth={1.5} aria-hidden />
                  Enquire about a project like this
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
