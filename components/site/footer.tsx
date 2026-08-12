"use client";

import { ArrowUpRight } from "lucide-react";
import { legalNav, nav, site, studios, waLink } from "@/lib/site";
import { openConsentPreferences } from "@/lib/consent";
import { TransitionLink } from "./transition-link";
import { StudioClock } from "./studio-clock";

export function Footer() {
  return (
    <footer className="relative mt-px bg-ink text-bone">
      <div className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-ember-lift">Next available</p>
            <p className="mt-5 font-display text-[clamp(2rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-bone">
              Two projects open for
              <br />
              <span className="text-ash-dim italic">late 2026</span>.
            </p>
            <TransitionLink
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-bone/25 pb-2 text-sm text-bone transition-colors hover:border-ember-lift"
            >
              Tell us about the space
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-400 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </TransitionLink>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav aria-label="Footer" className="grid content-start gap-3">
              <p className="eyebrow mb-1 text-ash-dim">Pages</p>
              {nav.map((item) => (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-bone/65 transition-colors hover:text-bone"
                >
                  {item.label}
                </TransitionLink>
              ))}
            </nav>

            <div className="grid content-start gap-3">
              <p className="eyebrow mb-1 text-ash-dim">Direct</p>
              <a
                href={waLink(
                  "Halo Farah, saya menemukan website Anda dan ingin bertanya.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-sm text-bone/65 transition-colors hover:text-bone"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="w-fit font-mono text-sm text-bone/65 transition-colors hover:text-bone"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="w-fit text-sm text-bone/65 transition-colors hover:text-bone"
              >
                {site.email}
              </a>
              <p className="mt-1 text-[0.75rem] text-bone/40">{site.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-bone/10 pt-10 sm:grid-cols-2">
          {studios.map((studio) => (
            <div key={studio.city}>
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-lg text-bone">
                  {studio.city}
                </h2>
                <StudioClock utcOffset={studio.utc} tz={studio.tz} />
              </div>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-bone/50">
                {studio.line1}
                <br />
                {studio.line2}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-bone/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.6875rem] tracking-[0.1em] text-bone/35">
            © {site.founded}–2026 {site.legalName}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legalNav.map((item) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                className="font-mono text-[0.6875rem] tracking-[0.14em] text-bone/45 uppercase transition-colors hover:text-bone"
              >
                {item.label}
              </TransitionLink>
            ))}
            <button
              type="button"
              onClick={openConsentPreferences}
              className="font-mono text-[0.6875rem] tracking-[0.14em] text-bone/45 uppercase transition-colors hover:text-bone"
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
