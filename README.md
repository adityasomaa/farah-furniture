# Farah Interior Design & Furniture — Company Profile

Company profile site for **Farah Interior Design & Furniture**, an interior
design, design & build, and custom furniture studio in Jakarta. Editorial, warm-paper aesthetic with a
sequenced page-transition system, built to the studio's own brief.

**Live:** https://farah-furniture.vercel.app

---

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Runtime | React 19.2 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens) |
| Motion | Framer Motion 13 |
| Smooth scroll | Lenis 1.3 — desktop pointers only |
| Components | [Componentry](https://componentry.dev) registry (shadcn-compatible) |
| Icons | lucide-react |
| Analytics | Vercel Web Analytics, consent-gated |
| Hosting | Vercel |

Every route is statically prerendered.

## Pages

`/` · `/about` · `/services` · `/gallery` (Projects) · `/furniture` · `/contact`
· `/terms` · `/privacy`

The Projects page is served from `/gallery` and labelled "Projects" in the nav.

## Built to the client's brief

Structure follows Farah's own requirements, not a generic template:

- **Four services**, exactly as specified: Design Only, Design & Build,
  Custom Furniture, Consultation. Each ends in a WhatsApp Business link with
  the subject already written (`waLink()` in `lib/site.ts`), so an enquiry
  arrives labelled instead of as a bare "halo".
- **Projects filter by property type** (Residential, Apartment, Hospitality,
  Commercial) rather than by discipline, and each opens to show photo, 3D
  view, plan, description, location, area, engagement, and scope of work.
- **Furniture catalogue** with per-piece material, finish, dimensions, lead
  time, and a WhatsApp enquiry naming that piece.
- **Clients and vendors/partners** walls plus testimonials.
- **Contact** carries address, WhatsApp, phone, email, social, and a Google
  Map that loads only when the visitor clicks — an embedded map is a
  third-party frame that would otherwise set Google cookies before consent,
  contradicting the banner.

## The transition system

Two distinct loaders, both running the same strictly ordered four-beat sequence.
Timings live in one place: [`components/site/transition-config.ts`](components/site/transition-config.ts).

1. **close** — a curtain covers the viewport
2. **swap** — the route commits, behind the curtain
3. **reset** — scroll jumps to the top, still behind the curtain
4. **open** — the curtain clears

Content never changes while anything is visible. The provider parks on a
route-commit signal (with a 2.6s ceiling) so the swap happens only once Next
has actually rendered the destination.

| Loader | When | Look |
| --- | --- | --- |
| **Home** | First paint, and any navigation to `/` | Three slats, `FARAH` wordmark, 000→100 counter |
| **Route** | Navigation to any other page | Double-panel upward wipe with the page index and name |

The intro curtain is rendered by the server, so there is no flash of unstyled
content on first load.

### Smooth scrolling

Lenis attaches only on `(min-width: 1024px) and (hover: hover) and (pointer: fine)`.
Tablets and phones keep native inertia — `pointer: fine` excludes touch tablets
even at desktop widths.

## Cookie consent

Functional, not decorative:

- Nothing beyond strictly necessary runs before a choice is made.
- Four categories, granular toggles, reject as easy as accept.
- Stored in a first-party cookie (`farah_consent`, 180 days) and mirrored to `localStorage`.
- Withdrawing a category **deletes** the cookies it dropped, not just future ones.
- `AnalyticsGate` mounts Vercel Analytics on grant and unmounts on withdrawal,
  driven by `useSyncExternalStore`.
- Reopen any time from the footer or the privacy page.

## Contact form

A React 19 Server Action (`app/contact/actions.ts`) with server-side validation,
a honeypot, field-level errors, focus management, and pending/success states.

> **Note:** the action validates and logs the enquiry. Sending mail needs a
> transactional provider API key, which belongs in the environment rather than
> the repo — the single call site is marked in the action.

## Accessibility

Skip link · visible focus rings · 44px minimum touch targets · `aria-expanded`
/ `aria-controls` on all disclosures · `role="status"` route announcements ·
full `prefers-reduced-motion` support · zoom never blocked.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
```

## Project layout

```
app/                    routes, server actions, sitemap, robots
components/site/        chrome, transition system, page primitives
components/ui/          vendored Componentry registry code
lib/                    content model, consent store, scroll lock, utils
```

`components/ui/` is upstream code pulled from the Componentry registry and is
replaced wholesale on update, so it is held to the compiler rather than to our
lint rules (see `eslint.config.mjs`). Everything authored here stays strict.

## Real vs. placeholder content

**Real**, taken from the studio's WhatsApp Business profile:

- Studio name, and the category (home decor, interior design, architectural design)
- Phone / WhatsApp: `+62 899 1906 210`
- Open 24 hours

**Placeholder — replace before this is used commercially.** All of it lives in
[`lib/site.ts`](lib/site.ts):

- `email` (`halo@farahinterior.id`) — not a real mailbox
- `legalName` — the registered entity name and form
- `founded` (2018), and every figure in `facts`
- Office street address in `office` — currently a placeholder number
- Social handles in `social` — the links do not point at real accounts
- All ten `projects`, all eight `furniture` pieces, all `clients` and
  `partners`, all four `testimonials`, three of the four `people`

The company-profile PDF is requested over WhatsApp rather than downloaded,
because there is no file yet. Point the About page button at a real PDF when
one exists.

## Placeholder imagery

There is no stock photography on this site. Every image slot renders a drawn
**plate** from [`lib/plate.ts`](lib/plate.ts): a section, a plan fragment, a
shoji screen, an axonometric, a stair, a lantern, a tatami grid, or a nested
arch, composed from the brand palette.

- Deterministic — the same seed always yields the same plate, so SSR and the
  client agree and builds are reproducible.
- Self-contained SVG data URIs: no network request, sharp at any size, and
  around 1.2 KB each.
- Five colour schemes rotate, one of them dark, so a grid has rhythm.
- Services and furniture map to the drawing each one actually produces:
  Design Only gets a plan, Custom Furniture gets a cabinet elevation, and the
  catalogue draws seats, tables, beds, cases, and screens by category.
- Client and partner logos render abstract geometric marks until real files
  arrive.
- People render an initials monogram rather than a stand-in face.

Swapping in real photography means changing `imageFor` in
[`lib/site.ts`](lib/site.ts) back to a URL builder. Every call site already
passes a stable seed and explicit dimensions, so nothing else needs touching.

## Language

The site is in English. If the audience is primarily Indonesian, the copy is
all isolated in `lib/site.ts` plus the page files, so a translation pass does
not touch the transition, consent, or layout code.
