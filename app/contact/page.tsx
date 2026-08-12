import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { MapEmbed } from "@/components/site/map-embed";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { StudioClock } from "@/components/site/studio-clock";
import { services, site, social, office, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Message Farah on WhatsApp, or send a brief. Studio in Jakarta Selatan, on site across Jabodetabek, Bandung, Yogyakarta, and Bali.",
};

const faqs = [
  {
    q: "What do you need from us to start?",
    a: "A rough size, how many people live there, and what is not working. Photographs help. If you have the developer's floor plan, even better, though we will measure it ourselves anyway.",
  },
  {
    q: "Do you work outside Jakarta?",
    a: "Regularly. Bandung, Yogyakarta, and Bali so far, plus most of Jabodetabek. We travel for the survey and for site visits, and charge travel at cost.",
  },
  {
    q: "Can you work with our own contractor?",
    a: "Yes, and often that is the right answer if you already trust someone. Take Design Only and we will answer their questions through the build.",
  },
  {
    q: "Do you make furniture without a full project?",
    a: "Yes. Custom Furniture is a standalone service. Send a photograph of the space and a rough size and we will come back with a drawing and a price.",
  },
  {
    q: "How far out are you booked?",
    a: "Three to six weeks for a survey. Two projects are open for the second half of 2026.",
  },
  {
    q: "Is the fee separate from the build cost?",
    a: "Yes. Our fee covers design and, where engaged, supervision. Materials, joinery, and contractor works are quoted separately and paid directly by you, so you can see exactly what everything costs.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="06"
        title={
          <>
            Tell us about
            <br />
            the <span className="italic text-ember">space</span>
          </>
        }
        lede="WhatsApp is how we actually take work, and it is answered around the clock. If you would rather write properly, the form below reaches the same four people and gets a considered reply within two working days."
        meta={[
          { label: "WhatsApp", value: "24 hours" },
          { label: "Open slots", value: "02" },
          { label: "Survey in", value: "3–6 weeks" },
        ]}
      />

      {/* WhatsApp first: one tap per service, subject already written. */}
      <section className="shell pb-16">
        <Reveal>
          <div className="rounded-2xl border border-rule bg-bone-deep p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow text-ember">Fastest route</p>
                <h2 className="display mt-4 text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
                  Message us on WhatsApp
                </h2>
                <p className="measure mt-3 text-[0.9375rem] leading-relaxed text-ash">
                  Pick what you need and the message writes itself, so your
                  enquiry arrives labelled instead of as a bare hello.
                </p>
              </div>
              <p className="font-mono text-[0.8125rem] text-ink tabular-nums">
                {site.phone}
              </p>
            </div>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <a
                  key={service.index}
                  href={waLink(service.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-14 items-center gap-3 rounded-full border border-ink/15 bg-bone px-4 text-[0.875rem] text-ink transition-all duration-300 hover:border-ink hover:-translate-y-px active:scale-[0.98]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-bone transition-colors group-hover:bg-ember">
                    <MessageCircle size={15} strokeWidth={1.5} aria-hidden />
                  </span>
                  {service.title}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="shell grid gap-16 pb-20 lg:grid-cols-12 lg:gap-14 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
              Or write us a brief
            </h2>
          </Reveal>
          <div className="mt-8">
            <EnquiryForm />
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <Reveal>
            <div className="border-t border-rule pt-7">
              <p className="eyebrow">Direct</p>
              <div className="mt-5 grid gap-3">
                <a
                  href={waLink(
                    "Halo Farah, saya menemukan website Anda dan ingin bertanya.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit border-b border-rule-dim pb-0.5 text-[0.9375rem] text-ink transition-colors hover:border-ember hover:text-ember"
                >
                  WhatsApp {site.phone}
                </a>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="w-fit font-mono text-[0.875rem] text-ash transition-colors hover:text-ink"
                >
                  Call {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="w-fit text-[0.9375rem] text-ash transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
                <p className="mt-1 font-mono text-[0.6875rem] tracking-[0.12em] text-ash-dim uppercase">
                  {site.hours}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 border-t border-rule pt-7">
              <div className="flex items-baseline gap-3">
                <p className="eyebrow">{office.label}</p>
                <StudioClock utcOffset={7} tz="WIB" />
              </div>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                {office.line1}
                <br />
                {office.line2}
              </p>
              <p className="mt-2 text-[0.8125rem] text-ash">{office.note}</p>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-ash">
                On site across Jabodetabek, Bandung, Yogyakarta, and Bali.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 border-t border-rule pt-7">
              <p className="eyebrow">Social</p>
              <ul className="mt-5 grid gap-3">
                {social.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <span className="text-[0.9375rem] text-ink transition-colors group-hover:text-ember">
                        {item.label}
                      </span>
                      <span className="font-mono text-[0.75rem] text-ash-dim">
                        {item.handle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </aside>
      </section>

      {/* Location */}
      <section className="shell pb-20 sm:pb-24">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
              Find the studio
            </h2>
            <p className="text-[0.8125rem] text-ash">
              Please message before visiting
            </p>
          </div>
          <MapEmbed />
        </Reveal>
      </section>

      {/* FAQ — on rules, not in boxes. */}
      <section className="border-t border-rule bg-bone-deep py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <h2 className="display text-[clamp(2rem,5vw,3.25rem)] text-ink">
              Asked
              <br />
              often
            </h2>
          </Reveal>

          <div className="grid">
            {faqs.map((faq, i) => (
              <Reveal
                key={faq.q}
                delay={i * 0.04}
                className="border-t border-rule-dim py-7 first:border-t-0 first:pt-0"
              >
                <h3 className="font-display text-[1.375rem] leading-snug text-ink">
                  {faq.q}
                </h3>
                <p className="measure mt-3 text-[0.9375rem] leading-relaxed text-ash">
                  {faq.a}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
