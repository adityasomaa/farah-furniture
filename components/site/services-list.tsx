"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { imageFor, services, waLink } from "@/lib/site";
import type { PlateOptions } from "@/lib/plate";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Each engagement is illustrated by the kind of drawing it produces. */
const PLATE_FOR: Record<string, PlateOptions["variant"]> = {
  "01": "plan",
  "02": "section",
  "03": "case",
  "04": "axon",
};

export function ServicesList() {
  // The first engagement is open on arrival so the page never reads as
  // a wall of closed rows.
  const [open, setOpen] = useState<string | null>(services[0].index);

  return (
    <ul className="border-t border-rule">
      {services.map((service) => {
        const isOpen = open === service.index;
        return (
          <li key={service.index} className="border-b border-rule">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : service.index)}
                aria-expanded={isOpen}
                aria-controls={`service-${service.index}`}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-7 text-left sm:gap-8 sm:py-9"
              >
                <span
                  className={cn(
                    "font-mono text-[0.6875rem] tracking-[0.2em] transition-colors duration-300",
                    isOpen ? "text-ember" : "text-ash-dim",
                  )}
                >
                  {service.index}
                </span>

                <span className="min-w-0">
                  <span
                    className={cn(
                      "block font-display text-[clamp(1.75rem,5vw,3.25rem)] leading-none tracking-[-0.02em] transition-all duration-500",
                      "[transition-timing-function:var(--ease-out-expo)]",
                      isOpen
                        ? "text-ink"
                        : "text-ink-lift group-hover:translate-x-1.5 group-hover:text-ink",
                    )}
                  >
                    {service.title}
                  </span>
                  {!isOpen && (
                    <span className="mt-2 hidden text-[0.875rem] text-ash sm:block">
                      {service.summary}
                    </span>
                  )}
                </span>

                <span
                  aria-hidden
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    isOpen
                      ? "border-ember text-ember"
                      : "border-rule-dim text-ash group-hover:border-ink group-hover:text-ink",
                  )}
                >
                  {isOpen ? (
                    <Minus size={16} strokeWidth={1.5} />
                  ) : (
                    <Plus size={16} strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`service-${service.index}`}
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.62, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-10 pb-11 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5 lg:col-start-2">
                      <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                        {service.detail}
                      </p>
                      <p className="mt-6 text-[0.875rem] leading-relaxed text-ash">
                        <span className="text-ink">Best for.</span>{" "}
                        {service.fit}
                      </p>
                      <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.14em] text-ash uppercase">
                        Typical duration — {service.duration}
                      </p>

                      {/* The studio takes work through WhatsApp, so the
                          enquiry arrives already labelled. */}
                      <a
                        href={waLink(service.wa)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/wa mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-sm text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
                      >
                        <MessageCircle size={16} strokeWidth={1.5} aria-hidden />
                        Enquire about {service.title}
                      </a>
                    </div>

                    <div className="lg:col-span-3">
                      <p className="eyebrow">What you get</p>
                      <ul className="mt-4 grid gap-2.5">
                        {service.includes.map((d) => (
                          <li
                            key={d}
                            className="grid grid-cols-[auto_1fr] gap-3 text-[0.875rem] leading-relaxed text-ash"
                          >
                            <span
                              aria-hidden
                              className="mt-2 h-px w-3 bg-rule-dim"
                            />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-3">
                      <img
                        src={imageFor(
                          `farah-service-${service.index}-${service.title.toLowerCase().replace(/\W+/g, "-")}`,
                          800,
                          600,
                          { variant: PLATE_FOR[service.index] },
                        )}
                        alt=""
                        aria-hidden
                        width={800}
                        height={600}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
