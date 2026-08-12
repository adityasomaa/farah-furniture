import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ServicesList } from "@/components/site/services-list";
import { TransitionLink } from "@/components/site/transition-link";
import { Reveal } from "@/components/site/reveal";
import { StickyScrollCards } from "@/components/ui/sticky-scroll-cards";
import { imageFor, projects, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four ways to work with Farah: Design Only, Design & Build, Custom Furniture, and Consultation. Each one reaches us directly on WhatsApp.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="03"
        title={
          <>
            Four ways
            <br />
            to <span className="italic text-ember">start</span>
          </>
        }
        lede="Drawings only, or drawings and the build. A single piece of furniture, or an afternoon of straight answers before you commit to anything. Pick the one that matches where you are, and it goes straight to WhatsApp."
        meta={[
          { label: "Services", value: "04" },
          { label: "Projects a year", value: "08" },
          { label: "Survey in", value: "3–6 weeks" },
        ]}
      />

      <section className="shell pb-8">
        <ServicesList />
      </section>

      {/* Visual stack — cards pin and settle as the section scrolls. */}
      <section className="relative border-y border-rule bg-bone-deep">
        <StickyScrollCards
          hint="what these produce"
          cards={projects.slice(0, 5).map((p) => ({
            title: `${p.title} — ${p.service}`,
            src: imageFor(p.seed, 1200, 900),
          }))}
        />
      </section>

      <section className="shell py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="eyebrow">Behind all four</p>
          <h2 className="display mt-5 max-w-[18ch] text-[clamp(2.25rem,6vw,4rem)] text-ink">
            Most projects use several at once
          </h2>
          <p className="measure mt-7 text-[0.9375rem] leading-relaxed text-ash">
            The four above are how you engage us. Underneath them sit six
            capabilities — interior design, architecture, space planning,
            joinery, styling, and site supervision — and a single house
            usually needs four of them.{" "}
            <TransitionLink
              href="/about"
              className="border-b border-rule-dim text-ink transition-colors hover:border-ember hover:text-ember"
            >
              What each one covers
            </TransitionLink>
            .
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={waLink(
                "Halo Farah, saya masih bingung pilih layanan yang mana. Boleh dibantu?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-3 rounded-full bg-ink px-7 text-sm text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
            >
              <MessageCircle size={16} strokeWidth={1.5} aria-hidden />
              Not sure which one? Ask us
            </a>
            <TransitionLink
              href="/gallery"
              className="group inline-flex items-center gap-2 border-b border-rule-dim pb-1 text-sm text-ink-soft transition-colors hover:border-ember hover:text-ink"
            >
              See what they produced
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-400 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </TransitionLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
