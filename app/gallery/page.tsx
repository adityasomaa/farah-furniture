import type { Metadata } from "next";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid";
import { imageFor, projectCategories, projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work by Farah: residential, apartment, hospitality, and commercial interiors across Jakarta, Bandung, Yogyakarta, and Bali.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        index="04"
        title={
          <>
            Everything we
            <br />
            can <span className="italic text-ember">show you</span>
          </>
        }
        lede="Houses, apartments, villas, and a few commercial fit-outs. Filter by property type, or open one to read the brief, the scope of work, and what the place was like before. There is more we cannot publish because people still live in it."
        meta={[
          { label: "Projects", value: String(projects.length) },
          { label: "Types", value: String(projectCategories.length) },
          { label: "Span", value: "2023–2026" },
        ]}
      />

      {/* Tilted band — scroll-driven perspective, seams into the grid. */}
      <section
        aria-hidden
        className="hidden overflow-hidden border-y border-rule bg-bone-deep md:block"
      >
        <ScrollTiltedGrid
          smoothScroll={false}
          aspectRatio="16 / 10"
          maxTilt={16}
          maxBlur={3}
          perspective={1200}
          sectionPadding="4rem"
          images={projects.map((p) => ({
            src: imageFor(p.seed, 1000, 700),
            alt: p.title,
          }))}
        />
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <h2 className="display text-[clamp(1.75rem,4vw,2.75rem)] text-ink">
              The archive
            </h2>
            <p className="text-[0.8125rem] text-ash">
              Tap any project for scope, area, and location
            </p>
          </div>
        </Reveal>

        <GalleryGrid />
      </section>
    </>
  );
}
