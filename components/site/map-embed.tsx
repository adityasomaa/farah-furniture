"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";
import { imageFor, office } from "@/lib/site";

/**
 * Google Maps, loaded only when the visitor asks for it.
 *
 * An embedded map is a third-party frame that sets Google cookies the moment
 * it loads. Rendering it automatically would contradict the consent banner,
 * which promises nothing beyond the strictly necessary runs before a choice.
 * Clicking the button is that choice, made explicitly and per visit.
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden border border-rule bg-bone-deep">
      {loaded ? (
        <iframe
          src={office.mapsEmbed}
          title={`Map showing ${office.line1}, ${office.line2}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="aspect-[16/10] w-full border-0"
        />
      ) : (
        <div className="relative">
          <img
            src={imageFor("farah-office-locator", 1600, 1000, {
              variant: "plan",
            })}
            alt=""
            aria-hidden
            width={1600}
            height={1000}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover opacity-70"
          />

          <div className="absolute inset-0 grid place-items-center bg-bone/55 p-6 backdrop-blur-[2px]">
            <div className="text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-ink text-bone">
                <MapPin size={18} strokeWidth={1.5} aria-hidden />
              </span>
              <p className="mt-4 text-[0.9375rem] text-ink">
                {office.line1}
              </p>
              <p className="mt-1 text-[0.8125rem] text-ash">{office.line2}</p>
              <p className="measure mx-auto mt-4 text-[0.75rem] leading-relaxed text-ash-dim">
                The map is a Google frame that sets its own cookies, so we do
                not load it until you say so.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setLoaded(true)}
                  className="h-11 rounded-full bg-ink px-5 text-[0.8125rem] text-bone transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
                >
                  Load the map
                </button>
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink px-5 text-[0.8125rem] text-ink transition-colors hover:bg-ink hover:text-bone"
                >
                  Open in Google Maps
                  <ExternalLink size={14} strokeWidth={1.5} aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
