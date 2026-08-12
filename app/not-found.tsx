import { TransitionLink } from "@/components/site/transition-link";
import { nav } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70dvh] flex-col justify-center py-32">
      <p className="font-mono text-[0.6875rem] tracking-[0.24em] text-ember">
        404
      </p>
      <h1 className="display mt-7 max-w-[14ch] text-[clamp(2.75rem,9vw,6.5rem)] text-ink">
        That page is not here
      </h1>
      <p className="measure mt-7 text-[1.0625rem] leading-relaxed text-ash">
        It may have been retired, or the address may have a typo in it. Here is
        everything that does exist.
      </p>

      <nav aria-label="All pages" className="mt-12 max-w-2xl border-t border-rule">
        {nav.map((item) => (
          <TransitionLink
            key={item.href}
            href={item.href}
            className="group flex items-baseline gap-5 border-b border-rule py-5"
          >
            <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-ash-dim">
              {item.index}
            </span>
            <span className="font-display text-[1.625rem] text-ink transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-1.5 group-hover:text-ember">
              {item.label}
            </span>
          </TransitionLink>
        ))}
      </nav>
    </section>
  );
}
