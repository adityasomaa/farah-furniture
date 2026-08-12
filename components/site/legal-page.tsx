import type { ReactNode } from "react";
import { DrawRule, Reveal } from "./reveal";

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

/**
 * Long-form legal layout: a sticky contents rail on desktop, a plain
 * single column on smaller screens. Measure is capped so the text stays
 * readable rather than running the full width of the shell.
 */
export function LegalPage({
  index,
  title,
  intro,
  updated,
  sections,
}: {
  index: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <header className="shell pt-32 pb-12 sm:pt-40 lg:pt-48">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.6875rem] tracking-[0.24em] text-ember">
              {index}
            </span>
            <span className="h-px w-10 bg-rule-dim" />
            <span className="eyebrow">Legal</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="display mt-8 max-w-[16ch] text-[clamp(2.5rem,8vw,6rem)] text-ink">
            {title}
          </h1>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="measure mt-9 text-[1.0625rem] leading-relaxed text-ash">
            {intro}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-7 font-mono text-[0.6875rem] tracking-[0.14em] text-ash-dim uppercase">
            Last updated — {updated}
          </p>
        </Reveal>

        <DrawRule className="mt-12" />
      </header>

      <div className="shell grid gap-12 pb-24 lg:grid-cols-[15rem_1fr] lg:gap-20 lg:pb-32">
        <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-4">Contents</p>
          <ol className="grid gap-2.5">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="group flex gap-3 text-[0.8125rem] leading-snug text-ash transition-colors hover:text-ink"
                >
                  <span className="font-mono text-[0.625rem] text-ash-dim tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0">
          {sections.map((section, i) => (
            <Reveal
              key={section.id}
              as="section"
              className="scroll-mt-28 border-t border-rule py-10 first:border-t-0 first:pt-0"
            >
              <div id={section.id} className="scroll-mt-28">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.6875rem] text-ash-dim tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-[clamp(1.625rem,3.5vw,2.25rem)] leading-tight text-ink">
                    {section.heading}
                  </h2>
                </div>
                <div className="measure mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-ink-soft [&_a]:border-b [&_a]:border-rule-dim [&_a]:transition-colors hover:[&_a]:border-ember hover:[&_a]:text-ember [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-5">
                  {section.body}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
