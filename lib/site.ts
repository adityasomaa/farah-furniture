export const site = {
  name: "Farah Interior Design & Furniture",
  shortName: "Farah",
  wordmark: "FARAH",
  wordmarkSuffix: "Interior & Furniture",
  legalName: "Farah Interior Design & Furniture (CV Farah Karya Ruang)",
  founder: "Farah",
  role: "Founder & Principal Designer",
  tagline: "Interior design, design & build, and custom furniture",
  category: "Interior design · Custom furniture · Home decor",
  founded: 2018,
  // TODO: replace with the studio's real mailbox before launch.
  email: "halo@farahinterior.id",
  phone: "+62 899 1906 210",
  phoneHref: "+628991906210",
  whatsapp: "628991906210",
  hours: "WhatsApp answered 24 hours",
  updated: "12 August 2026",
} as const;

/**
 * Every commercial call to action on this site lands in WhatsApp Business
 * with the subject already written, so an enquiry arrives labelled rather
 * than as a bare "halo".
 */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type NavItem = { href: string; label: string; index: string };

export const nav: NavItem[] = [
  { href: "/", label: "Home", index: "01" },
  { href: "/about", label: "About", index: "02" },
  { href: "/services", label: "Services", index: "03" },
  { href: "/gallery", label: "Projects", index: "04" },
  { href: "/furniture", label: "Furniture", index: "05" },
  { href: "/contact", label: "Contact", index: "06" },
];

export const legalNav = [
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy", label: "Privacy Policy" },
];

/* TODO: the street address is a placeholder. Replace with the real one. */
export const office = {
  label: "Studio",
  line1: "Jl. Kemang Raya No. 00",
  line2: "Jakarta Selatan 12730, Indonesia",
  note: "Visits by appointment",
  mapsQuery: "Kemang, Jakarta Selatan",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kemang%2C+Jakarta+Selatan",
  mapsEmbed:
    "https://www.google.com/maps?q=Kemang,+Jakarta+Selatan&output=embed",
};

export const studios = [
  {
    city: "Jakarta",
    line1: office.line1,
    line2: office.line2,
    tz: "WIB",
    utc: 7,
  },
  {
    city: "On site",
    line1: "Jabodetabek, Bandung, Yogyakarta, Bali",
    line2: "We travel for survey and site supervision",
    tz: "WIB",
    utc: 7,
  },
];

/* TODO: replace with the studio's real handles. */
export const social = [
  { label: "Instagram", handle: "@farahinterior.id", href: "https://instagram.com/" },
  { label: "TikTok", handle: "@farahinterior.id", href: "https://tiktok.com/" },
  { label: "Pinterest", handle: "Farah Interior", href: "https://pinterest.com/" },
];

/* ---------------------------------------------------------------------- */
/* Services — the four ways a client can engage the studio. Each one ends  */
/* in WhatsApp Business, which is how this studio actually takes work.     */
/* ---------------------------------------------------------------------- */

export type Service = {
  index: string;
  title: string;
  summary: string;
  detail: string;
  includes: string[];
  fit: string;
  duration: string;
  wa: string;
};

export const services: Service[] = [
  {
    index: "01",
    title: "Design Only",
    summary:
      "A complete drawing set your own contractor can price and build from.",
    detail:
      "We survey the place, resolve the layout, choose the materials, and hand over drawings detailed enough that a builder can quote them without guessing. You appoint and manage the contractor; we stay reachable to answer their questions.",
    includes: [
      "Site survey and measured drawings",
      "Layout, 3D visuals, and material palette",
      "Lighting and electrical plan",
      "Working drawings and finishing schedule",
    ],
    fit: "You already have a builder you trust, or you are building in stages.",
    duration: "6–12 weeks",
    wa: "Halo Farah, saya tertarik dengan layanan Design Only. Boleh minta info lebih lanjut?",
  },
  {
    index: "02",
    title: "Design & Build",
    summary:
      "One party responsible from the first survey to the day you move in.",
    detail:
      "Design, contractor coordination, and weekly site supervision under a single scope. You are not refereeing between a designer and a builder when something on site does not match the drawing, because both are us.",
    includes: [
      "Everything in Design Only",
      "Contractor tender and comparison",
      "Weekly site inspection and progress reports",
      "Snagging list closed before handover",
    ],
    fit: "Whole houses, villas, and major renovations where nobody wants to coordinate three parties.",
    duration: "3–9 months",
    wa: "Halo Farah, saya tertarik dengan layanan Design & Build. Boleh minta info lebih lanjut?",
  },
  {
    index: "03",
    title: "Custom Furniture",
    summary:
      "Built-ins and loose pieces drawn to the millimetre and made by workshops we know.",
    detail:
      "Wardrobes, kitchen sets, tatami platforms, sliding partitions, and freestanding pieces. We draw it, specify the timber and the ironmongery, sample the finish, and inspect it before it leaves the workshop.",
    includes: [
      "Joinery drawings and shop details",
      "Timber, veneer, and hardware specification",
      "Workshop coordination and finish sampling",
      "Pre-delivery inspection and installation",
    ],
    fit: "A kitchen, a storage wall, or a full set of pieces for a finished house.",
    duration: "5–10 weeks",
    wa: "Halo Farah, saya tertarik dengan Custom Furniture. Boleh minta info lebih lanjut?",
  },
  {
    index: "04",
    title: "Consultation",
    summary:
      "An afternoon of straight answers before you commit to anything.",
    detail:
      "A studio or site visit where we look at your plan, your budget, and your constraints, and tell you what we would do. You leave with notes and a direction. No obligation to engage us afterwards, and the fee comes off the project if you do.",
    includes: [
      "One studio or site session",
      "Layout and feasibility review",
      "Indicative budget and sequence",
      "Written summary afterwards",
    ],
    fit: "You are still deciding whether to renovate, rebuild, or move.",
    duration: "1–2 sessions",
    wa: "Halo Farah, saya ingin booking Consultation. Boleh minta info jadwal dan biayanya?",
  },
];

/** The capabilities behind the four services. Shown on About. */
export const expertise = [
  {
    title: "Interior Design",
    body: "Layout, materials, lighting, and the details that decide whether a room feels generous or cramped.",
  },
  {
    title: "Architectural Design",
    body: "New builds, extensions, and facades, drawn to be permitted and drawn to be built.",
  },
  {
    title: "Space Planning",
    body: "Circulation, daylight, storage, and acoustic separation, resolved before anything decorative is chosen.",
  },
  {
    title: "Custom Joinery",
    body: "Built-ins measured to the millimetre and specified for timber that has to survive Jakarta humidity.",
  },
  {
    title: "Home Decor & Styling",
    body: "Lighting, textiles, ceramics, and planting. The last ten per cent that people actually feel.",
  },
  {
    title: "Build Supervision",
    body: "Weekly site inspection, progress-claim verification, and a snagging list that gets closed.",
  },
];

/* ---------------------------------------------------------------------- */
/* Projects — grouped by property type, which is how clients look for      */
/* them, rather than by the discipline we happened to apply.               */
/* ---------------------------------------------------------------------- */

export const projectCategories = [
  "Residential",
  "Apartment",
  "Hospitality",
  "Commercial",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  service: string;
  place: string;
  year: string;
  area: string;
  ratio: "tall" | "wide" | "square";
  blurb: string;
  scope: string[];
  seed: string;
};

export const projects: Project[] = [
  {
    slug: "rumah-shoji",
    title: "Rumah Shoji",
    category: "Residential",
    service: "Design & Build",
    place: "Bintaro, Tangerang Selatan",
    year: "2026",
    area: "245 m²",
    ratio: "tall",
    blurb:
      "A 1990s two-storey house with too many walls. We removed four of them and replaced two with sliding timber screens, so the ground floor can be one room or three depending on the hour.",
    scope: [
      "Interior design",
      "Custom joinery",
      "Lighting design",
      "Build supervision",
    ],
    seed: "farah-rumah-shoji-91",
  },
  {
    slug: "kirana-residence",
    title: "Kirana Residence",
    category: "Residential",
    service: "Design & Build",
    place: "Dago, Bandung",
    year: "2025",
    area: "410 m²",
    ratio: "wide",
    blurb:
      "Built on a slope everyone told the owners was unusable. The house steps down with it, and every level opens to the valley rather than to the road.",
    scope: [
      "Architectural design",
      "Interior design",
      "Landscape coordination",
      "Build supervision",
    ],
    seed: "farah-kirana-residence-44",
  },
  {
    slug: "kopi-anaya",
    title: "Kopi Anaya",
    category: "Commercial",
    service: "Design & Build",
    place: "Kemang, Jakarta Selatan",
    year: "2025",
    area: "42 m²",
    ratio: "square",
    blurb:
      "Forty-two square metres that needed to seat eighteen without feeling like a waiting room. Tatami-height bench along one wall, everything else on castors.",
    scope: ["Interior design", "Custom furniture", "Signage", "Fit-out"],
    seed: "farah-kopi-anaya-27",
  },
  {
    slug: "villa-padma",
    title: "Villa Padma",
    category: "Hospitality",
    service: "Design & Build",
    place: "Ubud, Bali",
    year: "2025",
    area: "620 m²",
    ratio: "wide",
    blurb:
      "A three-pavilion villa for a family that visits four times a year. Detailed so it can be closed up for months and opened in an afternoon.",
    scope: [
      "Architectural design",
      "Interior design",
      "Custom furniture",
      "Build supervision",
    ],
    seed: "farah-villa-padma-63",
  },
  {
    slug: "menteng-townhouse",
    title: "Menteng Townhouse",
    category: "Residential",
    service: "Design Only",
    place: "Menteng, Jakarta Pusat",
    year: "2024",
    area: "310 m²",
    ratio: "tall",
    blurb:
      "Heritage frontage, nothing behind it worth keeping. We kept the facade and the mango tree, and rebuilt the plan around both.",
    scope: ["Space planning", "Interior design", "Heritage facade study"],
    seed: "farah-menteng-townhouse-18",
  },
  {
    slug: "amaya-apartment",
    title: "Amaya Apartment",
    category: "Apartment",
    service: "Custom Furniture",
    place: "Senopati, Jakarta Selatan",
    year: "2024",
    area: "68 m²",
    ratio: "square",
    blurb:
      "Sixty-eight square metres for two people who both work from home. Two desks, no spare room, and a wall of joinery that hides one of them at six o'clock.",
    scope: ["Space planning", "Custom joinery", "Lighting design"],
    seed: "farah-amaya-apartment-72",
  },
  {
    slug: "griya-sekar",
    title: "Griya Sekar",
    category: "Hospitality",
    service: "Design & Build",
    place: "Kotagede, Yogyakarta",
    year: "2024",
    area: "380 m²",
    ratio: "wide",
    blurb:
      "A joglo the family did not want to lose, turned into a six-room guesthouse. We restored the frame and put the new rooms quietly behind it rather than around it.",
    scope: [
      "Heritage restoration",
      "Architectural design",
      "Interior design",
      "Custom furniture",
    ],
    seed: "farah-griya-sekar-35",
  },
  {
    slug: "verde-residences",
    title: "Verde Residences 21B",
    category: "Apartment",
    service: "Design Only",
    place: "Pondok Indah, Jakarta Selatan",
    year: "2024",
    area: "94 m²",
    ratio: "tall",
    blurb:
      "A handover-condition unit with a developer layout that wasted the only good view. One wall moved 1.4 metres and the whole plan resolved.",
    scope: ["Space planning", "Interior design", "Custom joinery"],
    seed: "farah-verde-residences-81",
  },
  {
    slug: "kanwa-clinic",
    title: "Kanwa Dental Studio",
    category: "Commercial",
    service: "Design & Build",
    place: "Alam Sutera, Tangerang",
    year: "2023",
    area: "130 m²",
    ratio: "square",
    blurb:
      "A clinic that did not want to feel like one. Warm timber, indirect light, and the equipment detailed into joinery instead of standing on show.",
    scope: ["Interior design", "Custom joinery", "Lighting design", "Fit-out"],
    seed: "farah-kanwa-clinic-52",
  },
  {
    slug: "rumah-tanah-baru",
    title: "Rumah Tanah Baru",
    category: "Residential",
    service: "Consultation",
    place: "Depok, Jawa Barat",
    year: "2023",
    area: "180 m²",
    ratio: "tall",
    blurb:
      "A finished house that felt like a showroom. Same layout, warmer timber, half the furniture, and the owners finally use the back room.",
    scope: ["Consultation", "Styling direction", "Furniture selection"],
    seed: "farah-rumah-tanah-baru-58",
  },
];

/* ---------------------------------------------------------------------- */
/* Furniture catalogue                                                     */
/* ---------------------------------------------------------------------- */

export const furnitureCategories = [
  "Storage",
  "Seating",
  "Tables",
  "Partitions",
  "Beds",
] as const;

export type FurnitureCategory = (typeof furnitureCategories)[number];

export type FurniturePiece = {
  slug: string;
  name: string;
  category: FurnitureCategory;
  material: string;
  finish: string;
  dimensions: string;
  lead: string;
  blurb: string;
  madeFor: string;
  seed: string;
};

export const furniture: FurniturePiece[] = [
  {
    slug: "shoji-sliding-panel",
    name: "Shoji Sliding Panel",
    category: "Partitions",
    material: "Solid oak frame, washi-laminated acrylic",
    finish: "Natural oil",
    dimensions: "900 × 2100 mm per leaf",
    lead: "5–6 weeks",
    blurb:
      "Replaces a wall you only need half the time. The acrylic core takes a knock from a child or a vacuum cleaner without tearing, which paper does not.",
    madeFor: "Rumah Shoji",
    seed: "farah-fn-shoji-panel",
  },
  {
    slug: "kaya-sideboard",
    name: "Kaya Sideboard",
    category: "Storage",
    material: "Solid mahogany, brass pulls",
    finish: "Hardwax oil, satin",
    dimensions: "1800 × 450 × 720 mm",
    lead: "6–7 weeks",
    blurb:
      "Four soft-close drawers over a cable void, so the router and the chargers live inside it rather than behind it.",
    madeFor: "Menteng Townhouse",
    seed: "farah-fn-kaya-sideboard",
  },
  {
    slug: "tatami-platform-bed",
    name: "Tatami Platform Bed",
    category: "Beds",
    material: "Solid teak, woven rattan headboard",
    finish: "Matte lacquer",
    dimensions: "2000 × 1800 × 320 mm",
    lead: "6 weeks",
    blurb:
      "Low enough that a small bedroom reads taller. Ventilated slat base, because a solid one grows mould here within a year.",
    madeFor: "Villa Padma",
    seed: "farah-fn-tatami-bed",
  },
  {
    slug: "anaya-cafe-bench",
    name: "Anaya Café Bench",
    category: "Seating",
    material: "Reclaimed ironwood, powder-coated steel",
    finish: "Clear matte",
    dimensions: "2400 × 420 × 450 mm",
    lead: "4 weeks",
    blurb:
      "Built for eleven hours of daily use. The seat unclips for refinishing without taking the frame off the wall.",
    madeFor: "Kopi Anaya",
    seed: "farah-fn-anaya-bench",
  },
  {
    slug: "larik-bookcase",
    name: "Larik Bookcase",
    category: "Storage",
    material: "Oak veneer on marine ply, oak edging",
    finish: "Natural oil",
    dimensions: "2400 × 320 × 2400 mm",
    lead: "7 weeks",
    blurb:
      "Floor to ceiling, fixed shelves at book heights that people actually own rather than at equal spacing.",
    madeFor: "Verde Residences 21B",
    seed: "farah-fn-larik-bookcase",
  },
  {
    slug: "padma-dining-table",
    name: "Padma Dining Table",
    category: "Tables",
    material: "Single-slab suar, blackened steel base",
    finish: "Hardwax oil",
    dimensions: "2600 × 1000 × 750 mm",
    lead: "8–9 weeks",
    blurb:
      "One slab, seats ten, and the base sits inboard so nobody at the end straddles a leg.",
    madeFor: "Villa Padma",
    seed: "farah-fn-padma-table",
  },
  {
    slug: "sekar-console",
    name: "Sekar Console",
    category: "Tables",
    material: "Solid jati, hand-carved apron",
    finish: "Wax, low sheen",
    dimensions: "1400 × 380 × 800 mm",
    lead: "9 weeks",
    blurb:
      "Carved by the workshop that restored the joglo frame it stands under, using the same motif at a quarter scale.",
    madeFor: "Griya Sekar",
    seed: "farah-fn-sekar-console",
  },
  {
    slug: "rukun-wardrobe",
    name: "Rukun Wardrobe System",
    category: "Storage",
    material: "Oak veneer, aluminium sliding track",
    finish: "Natural oil, matte",
    dimensions: "Modular, 600 mm bays",
    lead: "6–8 weeks",
    blurb:
      "A bay system rather than a fitted wall, so it can be dismantled and rebuilt in the next apartment.",
    madeFor: "Amaya Apartment",
    seed: "farah-fn-rukun-wardrobe",
  },
];

/* ---------------------------------------------------------------------- */
/* Clients and partners                                                    */
/* TODO: replace with the studio's real client and vendor list, and swap   */
/* the generated marks for supplied logo files.                            */
/* ---------------------------------------------------------------------- */

export const clients = [
  "Amerta Group",
  "Lentera Hospitality",
  "Kopi Anaya",
  "Verde Residences",
  "Padma Estate",
  "Sekala Living",
  "Kanwa Dental",
  "Nusa Tirta",
];

export const partners = [
  { name: "Jati Wangi Workshop", trade: "Joinery" },
  { name: "Terrazzo Nusantara", trade: "Surfaces" },
  { name: "Cahaya Lighting", trade: "Lighting" },
  { name: "Batu Alam Selaras", trade: "Stone" },
  { name: "Tenun Bali Lestari", trade: "Textiles" },
  { name: "Prima Baja Ringan", trade: "Steelwork" },
];

export const testimonials = [
  {
    quote:
      "They spent two hours asking where we put our shoes and where the kids do homework. The plan they came back with was nothing like what we asked for, and it was right.",
    name: "Ratih Kusumawardhani",
    title: "Owner, Rumah Shoji",
  },
  {
    quote:
      "Our contractor stopped cutting corners the week Farah started walking the site. That alone paid for the supervision fee.",
    name: "Bagas Prasetyo",
    title: "Owner, Villa Padma",
  },
  {
    quote:
      "Forty-two square metres and we now seat eighteen. Two years on, nothing has fallen apart, which in this industry is remarkable.",
    name: "Nadira Halim",
    title: "Founder, Kopi Anaya",
  },
  {
    quote:
      "They talked us out of the marble and into a local terrazzo. It looks better and it survived the children.",
    name: "Yohanes Wibisono",
    title: "Owner, Menteng Townhouse",
  },
];

export const process = [
  {
    index: "01",
    title: "Survey",
    body: "We measure the place properly and spend an afternoon in it. Where the light lands, where the damp is, what you already own and want to keep. Most briefs change after this visit.",
  },
  {
    index: "02",
    title: "Plan",
    body: "Layout and circulation before anything decorative. You get two options, we tell you which one we would build and exactly what you give up with the other.",
  },
  {
    index: "03",
    title: "Detail",
    body: "Materials, lighting, joinery, and working drawings a contractor can price without guessing. Samples in your hands, not on a screen.",
  },
  {
    index: "04",
    title: "Build",
    body: "We walk the site weekly, check the work against the drawings, and close the snagging list before you move in. Not every studio stays for this part.",
  },
];

export const facts = [
  { value: "42", label: "spaces completed" },
  { value: "8", label: "years in practice" },
  { value: "6", label: "cities built in" },
  { value: "4", label: "people, no more" },
];

export const disciplines = expertise.map((e) => e.title);

export { plate as imageFor, initialsOf } from "./plate";

/**
 * Intrinsic size per card ratio. The plates are composed to fill the frame
 * they are given, so asking for the ratio the card actually displays stops
 * `object-cover` cropping the drawing.
 */
export const RATIO_SIZE: Record<Project["ratio"], [number, number]> = {
  tall: [1000, 1250],
  wide: [1600, 1100],
  square: [1200, 1200],
};

export const RATIO_CLASS: Record<Project["ratio"], string> = {
  tall: "aspect-[4/5]",
  wide: "aspect-[16/11]",
  square: "aspect-square",
};
