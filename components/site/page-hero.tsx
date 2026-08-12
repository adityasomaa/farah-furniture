import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { DrawRule, Reveal } from "./reveal";

/**
 * Shared masthead for the inner pages. Deliberately left-aligned and
 * asymmetric — the index sits in the margin, the title runs long.
 */
export function PageHero({
  index,
  title,
  lede,
  meta,
  className,
}: {
  index: string;
  title: ReactNode;
  lede: string;
  meta?: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <header className={cn("shell pt-32 pb-14 sm:pt-40 lg:pt-48", className)}>
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[0.6875rem] tracking-[0.24em] text-ember">
            {index}
          </span>
          <span className="h-px w-10 bg-rule-dim" />
          <span className="eyebrow">{site.name}</span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h1 className="display mt-8 max-w-[19ch] text-[clamp(2.75rem,9vw,7.5rem)] text-ink">
          {title}
        </h1>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">
        <Reveal delay={0.14}>
          <p className="measure text-[1.0625rem] leading-relaxed text-ash sm:text-lg">
            {lede}
          </p>
        </Reveal>

        {meta && (
          <Reveal delay={0.2}>
            <dl className="flex flex-wrap gap-x-10 gap-y-5">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="eyebrow">{m.label}</dt>
                  <dd className="mt-2 font-mono text-sm text-ink tabular-nums">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>

      <DrawRule className="mt-14" />
    </header>
  );
}
