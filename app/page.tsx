import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ClientWall } from "@/components/site/clients";
import { TransitionLink } from "@/components/site/transition-link";
import {
  DrawRule,
  Reveal,
  RevealGroup,
  RevealItem,
} from "@/components/site/reveal";
import { ScrollBasedVelocity } from "@/components/ui/scroll-based-velocity";
import { TestimonialMarquee } from "@/components/ui/testimonial-marquee";
import { TextMorph } from "@/components/ui/text-morph";
import {
  disciplines,
  facts,
  furniture,
  imageFor,
  initialsOf,
  process,
  projects,
  RATIO_CLASS,
  RATIO_SIZE,
  services,
  site,
  testimonials,
  waLink,
} from "@/lib/site";

const featured = projects.slice(0, 4);
const teaser = furniture.slice(0, 4);

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------
          Hero — asymmetric split. Type carries the weight, the image is
          a supporting column rather than a background wash.
      --------------------------------------------------------------- */}
      <section className="shell grid min-h-[100dvh] grid-cols-1 content-center gap-14 pt-32 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-36">
        <div className="lg:col-span-7 lg:pr-8">
          <Reveal>
            <p className="eyebrow">Jakarta — established {site.founded}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="display mt-7 text-[clamp(3rem,10.5vw,9rem)] text-ink">
              Rooms that
              <br />
              earn their
              <br />
              <span className="text-ember italic">quiet.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 flex items-center gap-3 text-[0.9375rem] text-ash">
              <span className="hidden sm:inline">A studio for</span>
              <TextMorph
                words={[
                  "interiors",
                  "architecture",
                  "furniture",
                  "daylight",
                  "storage",
                ]}
                interval={2100}
                morphDuration={620}
                className="font-display text-[1.375rem] text-ink sm:text-[1.625rem]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={waLink(
                  "Halo Farah, saya menemukan website Anda dan ingin konsultasi soal ruangan saya.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-ink px-7 text-sm text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
              >
                <MessageCircle size={16} strokeWidth={1.5} aria-hidden />
                Chat on WhatsApp
              </a>
              <TransitionLink
                href="/gallery"
                className="group inline-flex items-center gap-2 border-b border-rule-dim pb-1 text-sm text-ink-soft transition-colors hover:border-ember hover:text-ink"
              >
                See the projects
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden
                  className="transition-transform duration-400 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </TransitionLink>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:pt-16">
          <Reveal delay={0.2} y={40}>
            <figure className="relative">
              <img
                src={imageFor("farah-studio-interior-timber-04", 900, 1180, {
                  variant: "shoji",
                })}
                alt="Drawn plate: sliding timber screens with light behind them."
                width={900}
                height={1180}
                className="aspect-[3/4] w-full object-cover"
                fetchPriority="high"
              />
              <figcaption className="mt-4 flex items-start justify-between gap-6 text-[0.75rem] text-ash">
                <span>Rumah Shoji, Bintaro</span>
                <span className="font-mono text-[0.6875rem] text-ash-dim">
                  01 / 04
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="measure mt-10 text-[0.9375rem] leading-relaxed text-ash">
              Four people in Jakarta. We design interiors, draw the
              architecture, make the furniture, and stay on site through the
              build instead of handing over a drawing set and disappearing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Kinetic band — velocity-linked marquee. */}
      <section className="overflow-hidden border-y border-rule bg-ink py-7 text-bone">
        {/* Slow drift. The band is texture, not something to read in a
            hurry, so scrolling barely accelerates it. */}
        <ScrollBasedVelocity
          text={`${disciplines.join("  —  ")}  —  `}
          default_velocity={0.7}
          scrollBoost={1.2}
          className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-none tracking-[-0.02em] text-bone/90"
        />
      </section>

      {/* ---------------------------------------------------------------
          Services — four ways in, each straight to WhatsApp.
      --------------------------------------------------------------- */}
      <section className="shell py-20 sm:py-28 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="display mt-5 text-[clamp(2.25rem,6vw,4.5rem)] text-ink">
                Four ways in
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <TransitionLink
              href="/services"
              className="group inline-flex items-center gap-2 border-b border-rule-dim pb-1 text-sm text-ink-soft transition-colors hover:border-ember hover:text-ink"
            >
              What each includes
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-400 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </TransitionLink>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 border-t border-rule">
          {services.map((service) => (
            <RevealItem
              key={service.index}
              className="grid gap-x-10 gap-y-4 border-b border-rule py-8 lg:grid-cols-12 lg:items-baseline"
            >
              <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-ember lg:col-span-1">
                {service.index}
              </span>
              <h3 className="font-display text-[clamp(1.625rem,3.5vw,2.25rem)] leading-tight text-ink lg:col-span-4">
                {service.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-ash lg:col-span-5">
                {service.summary}
              </p>
              <div className="lg:col-span-2 lg:justify-self-end">
                <a
                  href={waLink(service.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${service.title} on WhatsApp`}
                  className="inline-flex h-11 items-center gap-2.5 rounded-full border border-ink px-5 text-[0.8125rem] text-ink transition-all duration-300 hover:bg-ink hover:text-bone active:scale-[0.98]"
                >
                  <MessageCircle size={15} strokeWidth={1.5} aria-hidden />
                  Enquire
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------------------------------------------------------
          Selected work — offset grid, no equal card rows.
      --------------------------------------------------------------- */}
      <section className="border-t border-rule bg-bone-deep py-20 sm:py-28 lg:py-36">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 className="display mt-5 text-[clamp(2.25rem,6vw,4.5rem)] text-ink">
                  Eight a year, <span className="italic text-ash">no more</span>
                </h2>
                <p className="measure mt-6 text-[0.9375rem] leading-relaxed text-ash">
                  Houses, apartments, villas, and the occasional commercial
                  fit-out. Every one of them supervised through to handover.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <TransitionLink
                href="/gallery"
                className="group inline-flex items-center gap-2 border-b border-rule-dim pb-1 text-sm text-ink-soft transition-colors hover:border-ember hover:text-ink"
              >
                All {projects.length} projects
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden
                  className="transition-transform duration-400 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </TransitionLink>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12">
            {featured.map((project, i) => {
              // Deliberately uneven: spans and offsets differ per item.
              const layout = [
                "lg:col-span-7",
                "lg:col-span-4 lg:col-start-9 lg:mt-28",
                "lg:col-span-5 lg:col-start-2 lg:mt-4",
                "lg:col-span-6 lg:col-start-7 lg:mt-20",
              ][i];
              const [pw, ph] = RATIO_SIZE[project.ratio];

              return (
                <Reveal key={project.slug} className={layout} y={34}>
                  <TransitionLink href="/gallery" className="group block">
                    <div className="relative overflow-hidden bg-bone">
                      <img
                        src={imageFor(project.seed, pw, ph)}
                        alt={`${project.title}, ${project.place} — drawn plate standing in for project photography`}
                        width={pw}
                        height={ph}
                        loading={i < 2 ? "eager" : "lazy"}
                        className={`${RATIO_CLASS[project.ratio]} w-full object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.035]`}
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-bone/85 px-3 py-1 font-mono text-[0.5625rem] tracking-[0.16em] text-ink uppercase backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-rule pt-4">
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.5rem] leading-tight text-ink transition-colors group-hover:text-ember">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 truncate text-[0.8125rem] text-ash">
                          {project.place}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[0.6875rem] tracking-[0.12em] text-ash-dim">
                        {project.year}
                      </span>
                    </div>
                  </TransitionLink>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Furniture teaser.
      --------------------------------------------------------------- */}
      <section className="shell py-20 sm:py-24 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div>
              <p className="eyebrow">Made in the workshop</p>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)] text-ink">
                Custom furniture
              </h2>
              <p className="measure mt-5 text-[0.9375rem] leading-relaxed text-ash">
                Built-ins and loose pieces drawn for real projects. Everything
                can be remade in your dimensions and your timber.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <TransitionLink
              href="/furniture"
              className="group inline-flex items-center gap-2 border-b border-rule-dim pb-1 text-sm text-ink-soft transition-colors hover:border-ember hover:text-ink"
            >
              Open the catalogue
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-400 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </TransitionLink>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {teaser.map((piece) => (
            <RevealItem key={piece.slug}>
              <TransitionLink href="/furniture" className="group block">
                <div className="overflow-hidden bg-bone-deep">
                  <img
                    src={imageFor(piece.seed, 1200, 900, {
                      variant:
                        piece.category === "Storage"
                          ? "case"
                          : piece.category === "Seating"
                            ? "seat"
                            : piece.category === "Tables"
                              ? "table"
                              : piece.category === "Beds"
                                ? "bed"
                                : "shoji",
                    })}
                    alt={`${piece.name} — drawn elevation`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 font-display text-[1.25rem] leading-tight text-ink transition-colors group-hover:text-ember">
                  {piece.name}
                </h3>
                <p className="mt-1 font-mono text-[0.625rem] tracking-[0.14em] text-ash-dim uppercase">
                  {piece.category}
                </p>
              </TransitionLink>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------------------------------------------------------
          Approach — grouped by rule lines rather than boxed in cards.
      --------------------------------------------------------------- */}
      <section className="border-t border-rule bg-bone-deep py-20 sm:py-28 lg:py-36">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow">How it goes</p>
                <h2 className="display mt-5 text-[clamp(2.25rem,5.5vw,4rem)] text-ink">
                  Four moves, in this order
                </h2>
                <p className="measure mt-7 text-[0.9375rem] leading-relaxed text-ash">
                  Nothing here is a surprise to you. You see drawings every
                  fortnight, you hold the samples, and you always know which
                  decisions are still open.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="grid">
              {process.map((step) => (
                <RevealItem
                  key={step.index}
                  className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-rule-dim py-8 first:border-t-0 first:pt-0 sm:gap-x-10"
                >
                  <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-ember">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.625rem] leading-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="measure mt-3 text-[0.9375rem] leading-relaxed text-ash">
                      {step.body}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Facts — bare numbers on rules, no metric cards. */}
      <section className="shell py-20 sm:py-24">
        <DrawRule />
        <RevealGroup className="grid grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <RevealItem
              key={fact.label}
              className="border-b border-rule px-1 py-9 lg:border-r lg:last:border-r-0"
            >
              <p className="font-display text-[clamp(2.75rem,7vw,4.25rem)] leading-none text-ink tabular-nums">
                {fact.value}
              </p>
              <p className="mt-3 text-[0.8125rem] text-ash">{fact.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Clients and vendors. */}
      <ClientWall />

      {/* Words from clients. */}
      <section className="overflow-hidden py-16 sm:py-20">
        <Reveal className="shell">
          <p className="eyebrow">In their words</p>
        </Reveal>
        <div className="mt-10">
          <TestimonialMarquee
            variant="dual"
            speed={38}
            items={testimonials.map((t) => ({
              name: t.name,
              role: t.title,
              text: t.quote,
              avatar: imageFor(`farah-client-${t.name}`, 200, 200, {
                initials: initialsOf(t.name),
              }),
            }))}
          />
        </div>
      </section>
    </>
  );
}
