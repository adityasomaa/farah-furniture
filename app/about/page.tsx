import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import {
  DrawRule,
  Reveal,
  RevealGroup,
  RevealItem,
} from "@/components/site/reveal";
import { KineticTextReveal } from "@/components/ui/kinetic-text-reveal";
import { TextRepel } from "@/components/ui/text-repel";
import {
  expertise,
  facts,
  imageFor,
  initialsOf,
  site,
  studios,
  waLink,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Four people in Jakarta. How Farah works, who is on your project, and why the studio stays deliberately small.",
};

const people = [
  {
    name: "Farah",
    role: "Founder, Principal Designer",
    bio: "Started the studio after six years at a large Jakarta contractor, where she watched good drawings get value-engineered into nothing on site.",
    seed: "farah-person-farah-01",
  },
  {
    name: "Rangga Mahendra",
    role: "Architect",
    bio: "Handles massing, structure, and permits. The reason our drawings survive contact with a structural engineer.",
    seed: "farah-person-rangga-02",
  },
  {
    name: "Sekar Prameswari",
    role: "Interior Designer",
    bio: "Materials and joinery. Knows which timber moves in Jakarta humidity and which workshop will actually match a sample.",
    seed: "farah-person-sekar-03",
  },
  {
    name: "Damar Wicaksono",
    role: "Site & Project Lead",
    bio: "Fifteen years on building sites before he joined us. Walks every project weekly and closes the snagging list before handover.",
    seed: "farah-person-damar-04",
  },
];

const timeline = [
  {
    year: "2018",
    body: "Farah leaves the contractor. One laptop, one client, a two-bedroom apartment in Tebet that needed storage more than it needed a concept.",
  },
  {
    year: "2020",
    body: "Rangga joins and the studio starts taking architectural work rather than sub-contracting it out.",
  },
  {
    year: "2023",
    body: "First project outside Java. Villa work in Bali teaches us to detail for buildings that sit empty half the year.",
  },
  {
    year: "2026",
    body: "Still four people. We turned down more work last year than we took, which is the point.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="02"
        title={
          <>
            A small studio that
            <br />
            stays <span className="italic text-ember">on site</span>
          </>
        }
        lede="Farah is four people in Jakarta. We are not trying to become forty. The studio is sized so that the person who surveys your house is the person who draws it and the person who checks it being built, and so that we can afford to disagree with you when it matters."
        meta={[
          { label: "Founded", value: String(site.founded) },
          { label: "Based", value: "Jakarta" },
          { label: "Headcount", value: "04" },
        ]}
      />

      {/* Founder ------------------------------------------------------ */}
      <section className="shell grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <Reveal className="lg:col-span-5" y={34}>
          <figure>
            <img
              src={imageFor("farah-person-farah-01", 1000, 1250, {
                initials: initialsOf(`${site.founder} ${site.name}`),
              })}
              alt={`Placeholder portrait plate for ${site.founder}, ${site.role}.`}
              width={1000}
              height={1250}
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-4 text-[0.75rem] text-ash">
              {site.founder} — {site.role}
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <p className="eyebrow">The short version</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-7 space-y-6 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>
                I spent six years at a contractor watching good drawings get
                quietly cheapened on site. Nobody was being dishonest. The
                designer had gone home after handover, so when a decision had
                to be made at seven in the morning, someone made it who had
                never sat in the room.
              </p>
              <p>
                That is why we survey properly and why we stay through the
                build. We spend an afternoon in your house before we draw
                anything: where the light lands, where the damp is, where the
                shoes pile up. The plan we come back with is usually not the
                brief you sent, and that conversation is the actual work.
              </p>
              <p>
                We stay four people because the moment we hire a fifth, someone
                has to manage rather than build, and nobody is on site on a
                Tuesday morning. That is when houses go wrong.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-9 font-display text-[1.5rem] leading-snug text-ink italic">
              — {site.founder}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Manifesto line ---------------------------------------------- */}
      <section className="border-y border-rule bg-bone-deep py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">What we believe</p>
          </Reveal>
          <div className="mt-8">
            <KineticTextReveal
              text="A good room survives the third monsoon, the second child, and the day you stop tidying it."
              splitBy="words"
              direction="up"
              stagger={0.035}
              blur
              className="display block max-w-[22ch] text-[clamp(2rem,6vw,4.5rem)] text-ink"
            />
          </div>
          <Reveal delay={0.2}>
            <p className="measure mt-10 text-[0.9375rem] leading-relaxed text-ash">
              Anything that only works in the handover photographs is styling,
              not design. We detail for the Tuesday three years from now, when
              the storage is full, the timber has moved, and nobody has
              plumped a cushion since April.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Expertise ---------------------------------------------------- */}
      <section className="shell py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="eyebrow">Experience &amp; expertise</p>
          <h2 className="display mt-5 max-w-[18ch] text-[clamp(2.25rem,6vw,4rem)] text-ink">
            What we can actually do
          </h2>
          <p className="measure mt-7 text-[0.9375rem] leading-relaxed text-ash">
            Six capabilities behind the four ways you can engage us. A single
            house usually needs four of them, which is why they live in one
            studio rather than in four subcontracts.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => (
            <RevealItem
              key={item.title}
              className="border-b border-rule py-8 sm:odd:pr-8 sm:even:pl-8 lg:px-8 lg:first:pl-0"
            >
              <span className="font-mono text-[0.625rem] tracking-[0.2em] text-ash-dim">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-[1.5rem] leading-tight text-ink">
                {item.title}
              </h3>
              <p className="measure mt-2.5 text-[0.875rem] leading-relaxed text-ash">
                {item.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Company profile. Requested through WhatsApp until the studio
            supplies a PDF to link directly. */}
        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-6 border-t border-rule pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
            <div>
              <h3 className="font-display text-[clamp(1.5rem,3.5vw,2.25rem)] leading-tight text-ink">
                Want the full company profile?
              </h3>
              <p className="measure mt-3 text-[0.9375rem] leading-relaxed text-ash">
                The complete deck covers past projects in detail, our workshop
                partners, indicative fees, and the standard scope for each
                service. We send it as a PDF.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <a
                href={waLink(
                  "Halo Farah, boleh minta company profile (PDF) Farah?",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-ink px-7 text-sm text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden />
                Request the PDF
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* People ------------------------------------------------------- */}
      <section className="shell py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="eyebrow">In the room</p>
          <h2 className="display mt-5 text-[clamp(2.25rem,6vw,4rem)] text-ink">
            All four of us
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((person) => (
            <RevealItem key={person.name}>
              <img
                src={imageFor(person.seed, 700, 800, {
                  initials: initialsOf(person.name),
                })}
                alt={`Placeholder portrait plate for ${person.name}.`}
                width={700}
                height={800}
                loading="lazy"
                className="aspect-[7/8] w-full object-cover grayscale transition-all duration-[900ms] [transition-timing-function:var(--ease-out-expo)] hover:grayscale-0"
              />
              <h3 className="mt-5 font-display text-[1.375rem] leading-tight text-ink">
                {person.name}
              </h3>
              <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.1em] text-ember uppercase">
                {person.role}
              </p>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-ash">
                {person.bio}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Timeline ----------------------------------------------------- */}
      <section className="shell pb-20 sm:pb-28">
        <DrawRule />
        <div className="grid gap-12 pt-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <h2 className="display text-[clamp(2rem,5vw,3.25rem)] text-ink">
              Eight years,
              <br />
              roughly
            </h2>
          </Reveal>

          <RevealGroup className="grid">
            {timeline.map((entry) => (
              <RevealItem
                key={entry.year}
                className="grid grid-cols-[4.5rem_1fr] gap-x-6 border-t border-rule py-7 first:border-t-0 first:pt-0 sm:grid-cols-[6rem_1fr]"
              >
                <span className="font-mono text-[0.8125rem] text-ember tabular-nums">
                  {entry.year}
                </span>
                <p className="measure text-[0.9375rem] leading-relaxed text-ink-soft">
                  {entry.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Numbers + studios ------------------------------------------- */}
      <section className="border-t border-rule bg-bone-deep py-20 sm:py-24">
        <div className="shell">
          <RevealGroup className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {facts.map((fact) => (
              <RevealItem key={fact.label}>
                <p className="font-display text-[clamp(2.5rem,6vw,3.75rem)] leading-none text-ink tabular-nums">
                  {fact.value}
                </p>
                <p className="mt-2.5 text-[0.8125rem] text-ash">{fact.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <DrawRule className="my-14 bg-rule-dim" />

          <div className="grid gap-10 sm:grid-cols-2 lg:gap-20">
            {studios.map((studio) => (
              <Reveal key={studio.city}>
                <h3 className="font-display text-[1.75rem] text-ink">
                  {studio.city}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ash">
                  {studio.line1}
                  <br />
                  {studio.line2}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Playful sign-off — cursor-reactive, desktop-only affordance. */}
      <section className="hidden overflow-hidden py-24 lg:block">
        <div className="shell">
          <TextRepel
            text="Come and measure"
            radius={170}
            strength={26}
            className="display justify-center text-[clamp(3rem,9vw,7rem)] text-ink"
          />
        </div>
      </section>
    </>
  );
}
