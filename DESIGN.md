# DESIGN.md — Farah Interior Design & Furniture

Reference for anyone extending this site. Register: **brand** (design is the product).

## The scene that set the theme

A couple sits on the sofa at 9pm scrolling this on a laptop, deciding whether to
hand over their house. That forces warm paper, not clinical white and not
tech-black: the site should feel like the rooms in the photographs, which are
timber, washi, and indirect light. A dark "design studio" site would have been
the first reflex; a glossy white architecture portfolio the second. Both were
rejected.

## Colour — committed, warm, one accent

All values are OKLCH. Never `#000` or `#fff`; every neutral is tinted toward the
brand hue. Tokens live in `app/globals.css` under `@theme`.

| Token | Value | Role |
| --- | --- | --- |
| `bone` | `oklch(0.968 0.0075 78)` | Page ground |
| `bone-deep` | `oklch(0.938 0.0095 76)` | Alternating sections |
| `ink` | `oklch(0.188 0.011 62)` | Text, and inverted surfaces |
| `ash` | `oklch(0.515 0.013 68)` | Secondary text |
| `rule` | `oklch(0.876 0.01 74)` | Hairlines |
| `ember` | `oklch(0.498 0.092 44)` | The single accent — clay |

Ember is pulled from the studio's own terracotta-and-timber interiors and kept
deliberately desaturated, so it sits beside oak and washi without shouting over
either. It carries emphasis only: one word per headline, active states, section
indices. Full-ink sections (footer, manifesto, curtains) provide contrast
without introducing a second hue.

## Typography

- **Display** — Instrument Serif 400. Editorial, high contrast. Used for every
  heading and for large numerals. The `FARAH` wordmark is set in it at
  `tracking-[0.06em]`, locked up with `Interior & Furniture` in mono.
- **Sans** — Geist. Body and interface.
- **Mono** — Geist Mono. Indices, metadata, timestamps, tabular figures.

Inter is deliberately absent. Body measure is capped at 65–75ch via `.measure`.
Headline scale uses `clamp()` throughout, never fixed px.

## Layout

- `.shell` — max 96rem, fluid gutter `clamp(1.25rem, 5vw, 4.5rem)`.
- Asymmetry is the default. Home work grid uses four different column spans and
  offsets; the gallery drops every third card by `mt-16`.
- Grouping is done with rules and negative space. Cards appear only where
  elevation is doing real work.
- Full-height sections use `min-h-[100dvh]`, never `h-screen`.

## Motion

- Easing: `--ease-out-expo` for entrances, `--ease-in-out-expo` for curtains.
  No bounce, no elastic, no linear.
- Only `transform` and `opacity` are animated. Layout properties never are.
- Scroll reveals fire once, with a `-12%` viewport margin.
- `prefers-reduced-motion` collapses reveals to plain divs, holds curtains at
  1ms.

## Things deliberately not done

Side-stripe borders · gradient text · decorative glassmorphism · the
hero-metric template · identical three-card feature rows · centred hero ·
emoji as icons · neon glows · custom cursors.

## Extending

Content is data, not markup — add to `lib/site.ts` and the pages follow.
Transition timings are in `components/site/transition-config.ts`; changing a
number there changes both the scheduler and the CSS, because the durations are
handed to the panels as custom properties.
