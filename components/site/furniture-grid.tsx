"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  furniture,
  furnitureCategories,
  imageFor,
  waLink,
  type FurnitureCategory,
  type FurniturePiece,
} from "@/lib/site";
import type { PlateOptions } from "@/lib/plate";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Each category is drawn as the elevation a shop drawing would show. */
const PLATE_FOR: Record<FurnitureCategory, PlateOptions["variant"]> = {
  Storage: "case",
  Seating: "seat",
  Tables: "table",
  Partitions: "shoji",
  Beds: "bed",
};

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5">
      <dt className="shrink-0 font-mono text-[0.625rem] tracking-[0.16em] text-ash-dim uppercase">
        {label}
      </dt>
      <dd className="text-right text-[0.8125rem] text-ink-soft">{value}</dd>
    </div>
  );
}

export function FurnitureGrid() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<"All" | FurnitureCategory>("All");

  const tabs = useMemo(
    () => ["All", ...furnitureCategories] as const,
    [],
  );

  const visible = useMemo(
    () =>
      filter === "All"
        ? furniture
        : furniture.filter((f) => f.category === filter),
    [filter],
  );

  const countFor = (tab: string) =>
    tab === "All"
      ? furniture.length
      : furniture.filter((f) => f.category === tab).length;

  return (
    <>
      <div
        role="group"
        aria-label="Filter furniture by type"
        className="-mx-[var(--spacing-gutter)] flex gap-2 overflow-x-auto px-[var(--spacing-gutter)] pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {tabs.map((tab) => {
          const on = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab as "All" | FurnitureCategory)}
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
          {visible.map((piece, i) => (
            <Piece key={piece.slug} piece={piece} index={i} reduced={!!reduced} />
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function Piece({
  piece,
  index,
  reduced,
}: {
  piece: FurniturePiece;
  index: number;
  reduced: boolean;
}) {
  return (
    <motion.article
      layout={!reduced}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.24 } }}
      transition={{ duration: 0.62, ease: EASE, delay: (index % 3) * 0.05 }}
      className="group flex flex-col"
    >
      <div className="overflow-hidden bg-bone-deep">
        <img
          src={imageFor(piece.seed, 1200, 900, {
            variant: PLATE_FOR[piece.category],
          })}
          alt={`${piece.name} — drawn elevation standing in for product photography`}
          width={1200}
          height={900}
          loading={index < 3 ? "eager" : "lazy"}
          className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-rule pt-4">
        <h3 className="font-display text-[1.5rem] leading-tight text-ink">
          {piece.name}
        </h3>
        <span className="shrink-0 font-mono text-[0.625rem] tracking-[0.14em] text-ash-dim uppercase">
          {piece.category}
        </span>
      </div>

      <p className="measure mt-3 text-[0.875rem] leading-relaxed text-ash">
        {piece.blurb}
      </p>

      <dl className="mt-5">
        <Spec label="Material" value={piece.material} />
        <Spec label="Finish" value={piece.finish} />
        <Spec label="Size" value={piece.dimensions} />
        <Spec label="Lead time" value={piece.lead} />
        <Spec label="Made for" value={piece.madeFor} />
      </dl>

      <a
        href={waLink(
          `Halo Farah, saya tertarik dengan ${piece.name} (${piece.category}). Boleh minta info harga dan detailnya?`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex h-11 items-center justify-center gap-2.5 rounded-full border border-ink px-5 text-[0.8125rem] text-ink transition-all duration-300 hover:bg-ink hover:text-bone active:scale-[0.98]"
      >
        <MessageCircle size={15} strokeWidth={1.5} aria-hidden />
        Ask about this piece
      </a>
    </motion.article>
  );
}
