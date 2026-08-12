import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { FurnitureGrid } from "@/components/site/furniture-grid";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { furniture, furnitureCategories, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Furniture",
  description:
    "Custom furniture by Farah: built-in storage, seating, tables, partitions, and beds, drawn to the millimetre and made by workshops we have used for years.",
};

export default function FurniturePage() {
  return (
    <>
      <PageHero
        index="05"
        title={
          <>
            Made to the
            <br />
            <span className="italic text-ember">millimetre</span>
          </>
        }
        lede="Pieces we have drawn and had built for real projects. Everything here can be remade in your dimensions and your timber, and most of it started as a problem a shop-bought piece could not solve. Prices depend on size, material, and finish, so ask."
        meta={[
          { label: "Pieces shown", value: String(furniture.length) },
          { label: "Types", value: String(furnitureCategories.length) },
          { label: "Lead time", value: "4–9 weeks" },
        ]}
      />

      <section className="shell pb-20 sm:pb-28 lg:pb-32">
        <FurnitureGrid />

        <Reveal>
          <div className="mt-20 grid gap-8 border-t border-rule pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h2 className="display text-[clamp(1.75rem,4.5vw,2.75rem)] text-ink">
                Have something else in mind?
              </h2>
              <p className="measure mt-5 text-[0.9375rem] leading-relaxed text-ash">
                Nothing here is a fixed product line. Send us a photograph of
                the space, a rough size, and what it has to hold, and we will
                come back with a drawing and a price. Most commissions start
                exactly this way.
              </p>
            </div>
            <div className="lg:justify-self-end lg:self-center">
              <a
                href={waLink(
                  "Halo Farah, saya ingin custom furniture. Boleh saya kirim foto ruangan dan ukurannya?",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-ink px-7 text-sm text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
              >
                <MessageCircle size={16} strokeWidth={1.5} aria-hidden />
                Send us the space
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
