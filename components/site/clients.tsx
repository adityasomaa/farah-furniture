import { clients, imageFor, partners } from "@/lib/site";
import { DrawRule, Reveal, RevealGroup, RevealItem } from "./reveal";

/**
 * Client and vendor walls.
 *
 * The marks are generated placeholders. When real logo files arrive they drop
 * straight into the same `<img>` slots — swap the `src` and nothing else moves.
 */
export function ClientWall() {
  return (
    <section className="border-t border-rule bg-bone-deep py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Worked with</p>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)] text-ink">
                Clients
              </h2>
              <p className="measure mt-6 text-[0.9375rem] leading-relaxed text-ash">
                Homeowners, operators, and a few developers. Most of our work
                arrives through people we have already built for.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-4">
            {clients.map((name) => (
              <RevealItem
                key={name}
                className="flex flex-col items-center justify-center gap-4 bg-bone-deep px-4 py-9"
              >
                <img
                  src={imageFor(`farah-client-mark-${name}`, 240, 160, {
                    variant: "mark",
                  })}
                  alt=""
                  aria-hidden
                  width={240}
                  height={160}
                  loading="lazy"
                  className="h-11 w-auto opacity-70 grayscale transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] hover:opacity-100 hover:grayscale-0"
                />
                <span className="text-center text-[0.75rem] leading-tight text-ash">
                  {name}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <DrawRule className="my-16 bg-rule-dim" />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow">Made with</p>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)] text-ink">
                Vendors &amp; partners
              </h2>
              <p className="measure mt-6 text-[0.9375rem] leading-relaxed text-ash">
                The workshops and suppliers who actually make the work. We use
                the same ones repeatedly, which is why finishes match between
                projects.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="grid sm:grid-cols-2">
            {partners.map((partner) => (
              <RevealItem
                key={partner.name}
                className="flex items-center gap-5 border-b border-rule-dim py-5"
              >
                <img
                  src={imageFor(`farah-partner-mark-${partner.name}`, 200, 200, {
                    variant: "mark",
                  })}
                  alt=""
                  aria-hidden
                  width={200}
                  height={200}
                  loading="lazy"
                  className="h-10 w-10 shrink-0 opacity-65 grayscale"
                />
                <span className="min-w-0">
                  <span className="block truncate text-[0.9375rem] text-ink">
                    {partner.name}
                  </span>
                  <span className="block font-mono text-[0.625rem] tracking-[0.16em] text-ash-dim uppercase">
                    {partner.trade}
                  </span>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
