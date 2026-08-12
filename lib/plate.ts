/**
 * Architectural placeholder plates.
 *
 * Rather than pulling arbitrary stock photography, every image slot on this
 * site renders a drawn plate: a section, a plan fragment, a shoji screen, an
 * axonometric. They are built from the brand palette, so the pages read as one
 * designed system instead of a mood board, and they say something true about
 * the studio's work while the real photography is being shot.
 *
 * Each plate is a self-contained SVG returned as a data URI, so it costs no
 * network request, stays sharp at any size, and drops into the existing
 * `<img>` markup unchanged. Output is deterministic: the same seed always
 * produces the same plate, which keeps SSR and the client in agreement.
 */

type Scheme = {
  bg: string;
  mid: string;
  deep: string;
  line: string;
  accent: string;
  glow: string;
};

/* Warm interior tones: paper, oak, walnut, clay. One dark plate in the set so
   a grid of these has rhythm rather than reading as a single flat wash. */
const SCHEMES: Scheme[] = [
  {
    bg: "#F2EBE0",
    mid: "#DFD1BC",
    deep: "#C3AF93",
    line: "#2A241E",
    accent: "#8A5A3F",
    glow: "#FCF7EE",
  },
  {
    bg: "#EDE5D9",
    mid: "#D5C4AB",
    deep: "#B7A084",
    line: "#241F1A",
    accent: "#7C5138",
    glow: "#FAF4E9",
  },
  {
    bg: "#E9E0D3",
    mid: "#CDBBA1",
    deep: "#A98F71",
    line: "#2B241D",
    accent: "#9A6647",
    glow: "#F8F2E7",
  },
  {
    bg: "#F4EFE6",
    mid: "#E0D6C6",
    deep: "#BFAE96",
    line: "#31291F",
    accent: "#6F5B45",
    glow: "#FEFAF3",
  },
  {
    bg: "#2A241E",
    mid: "#3B322A",
    deep: "#4C4136",
    line: "#E8DFD2",
    accent: "#BE7F53",
    glow: "#5A4C3D",
  },
];

const VARIANTS = [
  "shoji",
  "section",
  "plan",
  "axon",
  "arch",
  "stair",
  "lantern",
  "tatami",
] as const;

/** Furniture elevations and logo marks are only ever requested explicitly. */
type Extra = "case" | "seat" | "table" | "bed" | "mark";

type Variant = (typeof VARIANTS)[number] | Extra;

function hash(input: string, salt = 0): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

const pick = <T,>(list: readonly T[], t: number): T =>
  list[Math.min(list.length - 1, Math.floor(t * list.length))];

/** Trims float noise so the encoded URI stays small. */
const n = (v: number) => Math.round(v * 100) / 100;

type Ctx = { s: Scheme; W: number; H: number; r: (salt: number) => number };

/* ---------------------------------------------------------------------- */
/* Variants. Each returns the inner markup for a 0 0 W H viewBox.          */
/* Compositions anchor to fractions of H so they hold up tall and wide.    */
/* ---------------------------------------------------------------------- */

/** Sliding screens with light behind them. */
function shoji({ s, W, H, r }: Ctx) {
  const pad = W * 0.09;
  const top = H * 0.1;
  const floor = H * 0.82;
  const cols = 3 + Math.floor(r(1) * 2);
  const rows = 3 + Math.floor(r(2) * 3);
  const cw = (W - pad * 2) / cols;
  const rh = (floor - top) / rows;
  const litCol = Math.floor(r(3) * cols);
  const litRow = Math.floor(r(4) * rows);

  let cells = "";
  for (let c = 0; c < cols; c++) {
    for (let q = 0; q < rows; q++) {
      const lit = c === litCol && q === litRow;
      cells += `<rect x='${n(pad + c * cw)}' y='${n(top + q * rh)}' width='${n(cw)}' height='${n(rh)}' fill='${lit ? s.accent : "url(#g1)"}' fill-opacity='${lit ? 0.9 : 1}' stroke='${s.line}' stroke-width='0.5'/>`;
    }
  }

  return `
<defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'>
<stop offset='0' stop-color='${s.glow}'/><stop offset='1' stop-color='${s.mid}'/>
</linearGradient></defs>
<rect width='${W}' height='${H}' fill='${s.bg}'/>
${cells}
<rect x='0' y='${n(floor)}' width='${W}' height='${n(H - floor)}' fill='${s.deep}'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='0.9'/>
<rect x='${n(pad)}' y='${n(top)}' width='${n(W - pad * 2)}' height='${n(floor - top)}' fill='none' stroke='${s.line}' stroke-width='1.1'/>`;
}

/** Cut section: wall, ceiling, a window and the light it throws. */
function section({ s, W, H, r }: Ctx) {
  const floor = H * 0.78;
  const ceil = H * 0.13;
  const wall = W * 0.14;
  const winY = ceil + (floor - ceil) * 0.16;
  const winH = (floor - ceil) * 0.42;
  const winX = W * 0.3 + r(1) * W * 0.16;
  const winW = W * 0.26;

  return `
<defs><linearGradient id='g1' x1='0' y1='0' x2='0.4' y2='1'>
<stop offset='0' stop-color='${s.glow}' stop-opacity='0.95'/>
<stop offset='1' stop-color='${s.glow}' stop-opacity='0'/>
</linearGradient></defs>
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='0' y='0' width='${W}' height='${n(ceil)}' fill='${s.deep}'/>
<rect x='0' y='${n(ceil)}' width='${n(wall)}' height='${n(floor - ceil)}' fill='${s.mid}'/>
<polygon points='${n(winX)},${n(winY)} ${n(winX + winW)},${n(winY)} ${n(winX + winW * 1.9)},${n(floor)} ${n(winX - winW * 0.5)},${n(floor)}' fill='url(#g1)'/>
<rect x='${n(winX)}' y='${n(winY)}' width='${n(winW)}' height='${n(winH)}' fill='${s.glow}' stroke='${s.line}' stroke-width='0.9'/>
<line x1='${n(winX + winW / 2)}' y1='${n(winY)}' x2='${n(winX + winW / 2)}' y2='${n(winY + winH)}' stroke='${s.line}' stroke-width='0.6'/>
<rect x='${n(W * 0.62)}' y='${n(floor - H * 0.14)}' width='${n(W * 0.24)}' height='${n(H * 0.14)}' fill='${s.accent}'/>
<rect x='${n(wall + W * 0.04)}' y='${n(floor - H * 0.07)}' width='${n(W * 0.12)}' height='${n(H * 0.07)}' fill='${s.deep}'/>
<rect x='0' y='${n(floor)}' width='${W}' height='${n(H - floor)}' fill='${s.mid}'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1.2'/>
<line x1='0' y1='${n(ceil)}' x2='${W}' y2='${n(ceil)}' stroke='${s.line}' stroke-width='0.9'/>`;
}

/** Plan fragment: partitions, door swings, furniture blocks. */
function plan({ s, W, H, r }: Ctx) {
  const m = W * 0.1;
  const w = W - m * 2;
  const h = H - m * 2;
  const split = m + w * (0.42 + r(1) * 0.16);
  const cross = m + h * (0.46 + r(2) * 0.14);
  const d = Math.min(w, h) * 0.16;

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='${n(m)}' y='${n(m)}' width='${n(w)}' height='${n(h)}' fill='${s.glow}' stroke='${s.line}' stroke-width='1.6'/>
<line x1='${n(split)}' y1='${n(m)}' x2='${n(split)}' y2='${n(cross)}' stroke='${s.line}' stroke-width='1.1'/>
<line x1='${n(split)}' y1='${n(cross)}' x2='${n(m + w)}' y2='${n(cross)}' stroke='${s.line}' stroke-width='1.1'/>
<rect x='${n(split)}' y='${n(cross)}' width='${n(m + w - split)}' height='${n(m + h - cross)}' fill='${s.accent}' fill-opacity='0.16'/>
<path d='M ${n(split)} ${n(cross - d)} A ${n(d)} ${n(d)} 0 0 1 ${n(split + d)} ${n(cross)}' fill='none' stroke='${s.line}' stroke-width='0.6'/>
<path d='M ${n(m + w * 0.22)} ${n(cross)} A ${n(d)} ${n(d)} 0 0 1 ${n(m + w * 0.22 + d)} ${n(cross + d)}' fill='none' stroke='${s.line}' stroke-width='0.6'/>
<rect x='${n(m + w * 0.06)}' y='${n(m + h * 0.08)}' width='${n(w * 0.26)}' height='${n(h * 0.2)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.6'/>
<rect x='${n(split + w * 0.08)}' y='${n(m + h * 0.1)}' width='${n(w * 0.2)}' height='${n(h * 0.14)}' fill='${s.deep}' stroke='${s.line}' stroke-width='0.6'/>
<rect x='${n(m + w * 0.08)}' y='${n(cross + h * 0.12)}' width='${n(w * 0.18)}' height='${n(h * 0.18)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.6'/>
<circle cx='${n(split + w * 0.3)}' cy='${n(cross + h * 0.26)}' r='${n(Math.min(w, h) * 0.08)}' fill='none' stroke='${s.line}' stroke-width='0.6'/>`;
}

/** Axonometric corner: floor plane and two walls. */
function axon({ s, W, H, r }: Ctx) {
  const cx = W * 0.5;
  const cy = H * (0.62 + r(1) * 0.06);
  const dx = W * 0.34;
  const dy = H * 0.17;
  const wallH = H * (0.3 + r(2) * 0.08);

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<polygon points='${n(cx)},${n(cy + dy)} ${n(cx - dx)},${n(cy)} ${n(cx)},${n(cy - dy)} ${n(cx + dx)},${n(cy)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.9'/>
<polygon points='${n(cx - dx)},${n(cy)} ${n(cx)},${n(cy - dy)} ${n(cx)},${n(cy - dy - wallH)} ${n(cx - dx)},${n(cy - wallH)}' fill='${s.glow}' stroke='${s.line}' stroke-width='0.9'/>
<polygon points='${n(cx + dx)},${n(cy)} ${n(cx)},${n(cy - dy)} ${n(cx)},${n(cy - dy - wallH)} ${n(cx + dx)},${n(cy - wallH)}' fill='${s.deep}' stroke='${s.line}' stroke-width='0.9'/>
<polygon points='${n(cx - dx * 0.5)},${n(cy - wallH * 0.62)} ${n(cx - dx * 0.12)},${n(cy - dy * 0.4 - wallH * 0.62)} ${n(cx - dx * 0.12)},${n(cy - dy * 0.4 - wallH * 0.2)} ${n(cx - dx * 0.5)},${n(cy - wallH * 0.2)}' fill='${s.accent}' fill-opacity='0.55'/>
<polygon points='${n(cx)},${n(cy + dy * 0.1)} ${n(cx - dx * 0.42)},${n(cy - dy * 0.11)} ${n(cx - dx * 0.42)},${n(cy - dy * 0.11 - H * 0.06)} ${n(cx)},${n(cy + dy * 0.1 - H * 0.06)}' fill='${s.deep}' stroke='${s.line}' stroke-width='0.6'/>
<line x1='${n(cx)}' y1='${n(cy + dy)}' x2='${n(cx)}' y2='${n(cy - dy - wallH)}' stroke='${s.line}' stroke-width='0.5' stroke-opacity='0.4'/>`;
}

/** Nested openings, receding into depth. */
function arch({ s, W, H, r }: Ctx) {
  const floor = H * 0.86;
  const layers = 3;
  const tones = [s.mid, s.deep, s.accent];
  let out = "";
  for (let i = 0; i < layers; i++) {
    const k = 1 - i * 0.19;
    const w = W * 0.62 * k;
    const top = floor - H * 0.62 * k;
    const x = W * 0.5 - w / 2;
    const rad = w / 2;
    out += `<path d='M ${n(x)} ${n(floor)} L ${n(x)} ${n(top + rad)} A ${n(rad)} ${n(rad)} 0 0 1 ${n(x + w)} ${n(top + rad)} L ${n(x + w)} ${n(floor)} Z' fill='${tones[i]}' fill-opacity='${i === layers - 1 ? 0.85 : 1}' stroke='${s.line}' stroke-width='0.7'/>`;
  }
  const dotY = floor - H * (0.3 + r(1) * 0.1);
  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
${out}
<circle cx='${n(W * 0.5)}' cy='${n(dotY)}' r='${n(W * 0.035)}' fill='${s.glow}'/>
<rect x='0' y='${n(floor)}' width='${W}' height='${n(H - floor)}' fill='${s.deep}'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1.2'/>`;
}

/** Stair flight against a light wall. */
function stair({ s, W, H, r }: Ctx) {
  const steps = 6 + Math.floor(r(1) * 3);
  const x0 = W * 0.16;
  const y0 = H * 0.84;
  const rise = (H * 0.56) / steps;
  const run = (W * 0.66) / steps;
  let path = `M ${n(x0)} ${n(y0)}`;
  for (let i = 0; i < steps; i++) {
    path += ` L ${n(x0 + i * run)} ${n(y0 - (i + 1) * rise)} L ${n(x0 + (i + 1) * run)} ${n(y0 - (i + 1) * rise)}`;
  }
  path += ` L ${n(x0 + steps * run)} ${n(y0)} Z`;

  return `
<defs><linearGradient id='g1' x1='0' y1='0' x2='0.3' y2='1'>
<stop offset='0' stop-color='${s.glow}'/><stop offset='1' stop-color='${s.bg}'/>
</linearGradient></defs>
<rect width='${W}' height='${H}' fill='url(#g1)'/>
<path d='${path}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.9' stroke-linejoin='miter'/>
<line x1='${n(x0)}' y1='${n(y0 - rise * 2.2)}' x2='${n(x0 + steps * run)}' y2='${n(y0 - rise * (steps + 1.2))}' stroke='${s.accent}' stroke-width='1.4'/>
<rect x='0' y='${n(y0)}' width='${W}' height='${n(H - y0)}' fill='${s.deep}'/>
<line x1='0' y1='${n(y0)}' x2='${W}' y2='${n(y0)}' stroke='${s.line}' stroke-width='1.2'/>`;
}

/** Paper lantern over a low horizon. */
function lantern({ s, W, H, r }: Ctx) {
  const cy = H * (0.42 + r(1) * 0.06);
  const rad = Math.min(W, H) * 0.19;
  const floor = H * 0.8;
  let ribs = "";
  for (let i = 1; i < 5; i++) {
    const y = cy - rad + (rad * 2 * i) / 5;
    const half = Math.sqrt(Math.max(0, rad * rad - (y - cy) * (y - cy)));
    ribs += `<line x1='${n(W * 0.5 - half)}' y1='${n(y)}' x2='${n(W * 0.5 + half)}' y2='${n(y)}' stroke='${s.line}' stroke-width='0.45' stroke-opacity='0.5'/>`;
  }
  return `
<defs><radialGradient id='g1' cx='0.5' cy='0.42' r='0.6'>
<stop offset='0' stop-color='${s.glow}' stop-opacity='0.9'/>
<stop offset='1' stop-color='${s.glow}' stop-opacity='0'/>
</radialGradient></defs>
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='0' y='0' width='${W}' height='${n(H * 0.1)}' fill='${s.deep}'/>
<line x1='${n(W * 0.5)}' y1='${n(H * 0.1)}' x2='${n(W * 0.5)}' y2='${n(cy - rad)}' stroke='${s.line}' stroke-width='0.6'/>
<circle cx='${n(W * 0.5)}' cy='${n(cy)}' r='${n(rad * 2.4)}' fill='url(#g1)'/>
<circle cx='${n(W * 0.5)}' cy='${n(cy)}' r='${n(rad)}' fill='${s.glow}' stroke='${s.line}' stroke-width='0.8'/>
${ribs}
<rect x='${n(W * 0.14)}' y='${n(floor - H * 0.1)}' width='${n(W * 0.3)}' height='${n(H * 0.1)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.6'/>
<rect x='${n(W * 0.62)}' y='${n(floor - H * 0.06)}' width='${n(W * 0.2)}' height='${n(H * 0.06)}' fill='${s.accent}'/>
<rect x='0' y='${n(floor)}' width='${W}' height='${n(H - floor)}' fill='${s.deep}'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1.1'/>`;
}

/** Mat grid laid in running bond. */
function tatami({ s, W, H, r }: Ctx) {
  const m = W * 0.08;
  const w = W - m * 2;
  const h = H - m * 2;
  const rows = 4 + Math.floor(r(1) * 2);
  const rh = h / rows;
  const accentRow = Math.floor(r(2) * rows);
  let mats = "";
  for (let i = 0; i < rows; i++) {
    const cols = i % 2 === 0 ? 2 : 3;
    const cw = w / cols;
    for (let c = 0; c < cols; c++) {
      const isAccent = i === accentRow && c === 0;
      mats += `<rect x='${n(m + c * cw)}' y='${n(m + i * rh)}' width='${n(cw)}' height='${n(rh)}' fill='${isAccent ? s.accent : c % 2 === 0 ? s.mid : s.deep}' fill-opacity='${isAccent ? 0.75 : 1}' stroke='${s.line}' stroke-width='0.55'/>`;
    }
  }
  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
${mats}
<rect x='${n(m)}' y='${n(m)}' width='${n(w)}' height='${n(h)}' fill='none' stroke='${s.line}' stroke-width='1.3'/>`;
}

/* ---------------------------------------------------------------------- */
/* Furniture elevations. Drawn the way a shop drawing is: object squared   */
/* on a floor line, with dimension ticks, on an otherwise empty ground.    */
/* ---------------------------------------------------------------------- */

/** Dimension ticks under a piece, so it reads as a drawing not a picture. */
function ticks(s: Scheme, x: number, w: number, y: number) {
  return `<line x1='${n(x)}' y1='${n(y)}' x2='${n(x + w)}' y2='${n(y)}' stroke='${s.line}' stroke-width='0.35' stroke-opacity='0.5'/>
<line x1='${n(x)}' y1='${n(y - 1.4)}' x2='${n(x)}' y2='${n(y + 1.4)}' stroke='${s.line}' stroke-width='0.35' stroke-opacity='0.5'/>
<line x1='${n(x + w)}' y1='${n(y - 1.4)}' x2='${n(x + w)}' y2='${n(y + 1.4)}' stroke='${s.line}' stroke-width='0.35' stroke-opacity='0.5'/>`;
}

/** Cabinet, sideboard, bookcase: a case on legs with a divided front. */
function caseGood({ s, W, H, r }: Ctx) {
  const floor = H * 0.82;
  const leg = H * 0.07;
  const w = W * 0.68;
  const x = (W - w) / 2;
  const h = H * (0.4 + r(1) * 0.14);
  const top = floor - leg - h;
  const bays = 3 + Math.floor(r(2) * 2);
  const bw = w / bays;
  const shelves = 1 + Math.floor(r(3) * 2);

  let front = "";
  for (let i = 1; i < bays; i++) {
    front += `<line x1='${n(x + i * bw)}' y1='${n(top)}' x2='${n(x + i * bw)}' y2='${n(top + h)}' stroke='${s.line}' stroke-width='0.55'/>`;
  }
  for (let i = 1; i <= shelves; i++) {
    const y = top + (h * i) / (shelves + 1);
    front += `<line x1='${n(x)}' y1='${n(y)}' x2='${n(x + w)}' y2='${n(y)}' stroke='${s.line}' stroke-width='0.45' stroke-opacity='0.7'/>`;
  }
  for (let i = 0; i < bays; i++) {
    front += `<circle cx='${n(x + i * bw + bw / 2)}' cy='${n(top + h * 0.72)}' r='0.9' fill='${s.accent}'/>`;
  }

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='${n(x)}' y='${n(top)}' width='${n(w)}' height='${n(h)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.9'/>
${front}
<rect x='${n(x + w * 0.05)}' y='${n(floor - leg)}' width='${n(w * 0.04)}' height='${n(leg)}' fill='${s.deep}'/>
<rect x='${n(x + w * 0.91)}' y='${n(floor - leg)}' width='${n(w * 0.04)}' height='${n(leg)}' fill='${s.deep}'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1'/>
${ticks(s, x, w, floor + H * 0.07)}`;
}

/** Bench or seat: seat plane, back, and a visible frame. */
function seat({ s, W, H, r }: Ctx) {
  const floor = H * 0.8;
  const w = W * 0.72;
  const x = (W - w) / 2;
  const seatY = floor - H * 0.17;
  const seatT = H * 0.045;
  const backH = H * (0.2 + r(1) * 0.1);

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='${n(x + w * 0.06)}' y='${n(seatY - backH)}' width='${n(w * 0.88)}' height='${n(backH)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.8'/>
<line x1='${n(x + w * 0.06)}' y1='${n(seatY - backH * 0.55)}' x2='${n(x + w * 0.94)}' y2='${n(seatY - backH * 0.55)}' stroke='${s.line}' stroke-width='0.45' stroke-opacity='0.6'/>
<rect x='${n(x)}' y='${n(seatY)}' width='${n(w)}' height='${n(seatT)}' fill='${s.accent}' stroke='${s.line}' stroke-width='0.8'/>
<rect x='${n(x + w * 0.07)}' y='${n(seatY + seatT)}' width='${n(w * 0.035)}' height='${n(floor - seatY - seatT)}' fill='${s.deep}'/>
<rect x='${n(x + w * 0.895)}' y='${n(seatY + seatT)}' width='${n(w * 0.035)}' height='${n(floor - seatY - seatT)}' fill='${s.deep}'/>
<line x1='${n(x + w * 0.09)}' y1='${n(floor - (floor - seatY) * 0.35)}' x2='${n(x + w * 0.91)}' y2='${n(floor - (floor - seatY) * 0.35)}' stroke='${s.deep}' stroke-width='0.8'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1'/>
${ticks(s, x, w, floor + H * 0.08)}`;
}

/** Table: a slab over an inboard base. */
function table({ s, W, H, r }: Ctx) {
  const floor = H * 0.8;
  const w = W * 0.78;
  const x = (W - w) / 2;
  const topY = floor - H * 0.26;
  const slab = H * (0.045 + r(1) * 0.02);
  const inset = w * 0.16;

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='${n(x)}' y='${n(topY)}' width='${n(w)}' height='${n(slab)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.9'/>
<line x1='${n(x)}' y1='${n(topY + slab * 0.55)}' x2='${n(x + w)}' y2='${n(topY + slab * 0.55)}' stroke='${s.line}' stroke-width='0.3' stroke-opacity='0.45'/>
<rect x='${n(x + inset)}' y='${n(topY + slab)}' width='${n(w * 0.035)}' height='${n(floor - topY - slab)}' fill='${s.line}'/>
<rect x='${n(x + w - inset - w * 0.035)}' y='${n(topY + slab)}' width='${n(w * 0.035)}' height='${n(floor - topY - slab)}' fill='${s.line}'/>
<line x1='${n(x + inset)}' y1='${n(topY + slab + (floor - topY - slab) * 0.5)}' x2='${n(x + w - inset)}' y2='${n(topY + slab + (floor - topY - slab) * 0.5)}' stroke='${s.line}' stroke-width='0.7'/>
<rect x='${n(x + w * 0.42)}' y='${n(topY - H * 0.05)}' width='${n(w * 0.16)}' height='${n(H * 0.05)}' fill='${s.accent}'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1'/>
${ticks(s, x, w, floor + H * 0.08)}`;
}

/** Low platform bed with a headboard. */
function bed({ s, W, H, r }: Ctx) {
  const floor = H * 0.82;
  const w = W * 0.82;
  const x = (W - w) / 2;
  const baseH = H * 0.1;
  const mattH = H * 0.085;
  const headH = H * (0.22 + r(1) * 0.08);
  const baseY = floor - baseH;

  let weave = "";
  for (let i = 1; i < 6; i++) {
    const hx = x + w * 0.04 + (w * 0.3 * i) / 6;
    weave += `<line x1='${n(hx)}' y1='${n(baseY - mattH - headH)}' x2='${n(hx)}' y2='${n(baseY - mattH)}' stroke='${s.line}' stroke-width='0.3' stroke-opacity='0.45'/>`;
  }

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<rect x='${n(x)}' y='${n(baseY - mattH - headH)}' width='${n(w * 0.34)}' height='${n(headH)}' fill='${s.deep}' stroke='${s.line}' stroke-width='0.8'/>
${weave}
<rect x='${n(x)}' y='${n(baseY - mattH)}' width='${n(w)}' height='${n(mattH)}' fill='${s.glow}' stroke='${s.line}' stroke-width='0.8'/>
<rect x='${n(x + w * 0.03)}' y='${n(baseY)}' width='${n(w * 0.94)}' height='${n(baseH)}' fill='${s.mid}' stroke='${s.line}' stroke-width='0.8'/>
<rect x='${n(x + w * 0.06)}' y='${n(baseY - mattH * 0.6)}' width='${n(w * 0.18)}' height='${n(mattH * 0.6)}' fill='${s.accent}' fill-opacity='0.8'/>
<line x1='0' y1='${n(floor)}' x2='${W}' y2='${n(floor)}' stroke='${s.line}' stroke-width='1'/>
${ticks(s, x, w, floor + H * 0.06)}`;
}

/** Abstract geometric mark, standing in for a client or partner logo. */
function mark({ s, W, H, r }: Ctx) {
  const cx = W / 2;
  const cy = H / 2;
  const u = Math.min(W, H) * 0.3;
  const kind = Math.floor(r(1) * 4);

  const shapes = [
    `<circle cx='${n(cx - u * 0.28)}' cy='${n(cy)}' r='${n(u * 0.62)}' fill='${s.accent}' fill-opacity='0.9'/><circle cx='${n(cx + u * 0.28)}' cy='${n(cy)}' r='${n(u * 0.62)}' fill='${s.line}' fill-opacity='0.82'/>`,
    `<rect x='${n(cx - u * 0.7)}' y='${n(cy - u * 0.7)}' width='${n(u * 1.4)}' height='${n(u * 1.4)}' fill='none' stroke='${s.line}' stroke-width='${n(u * 0.2)}'/><circle cx='${n(cx)}' cy='${n(cy)}' r='${n(u * 0.34)}' fill='${s.accent}'/>`,
    `<polygon points='${n(cx)},${n(cy - u * 0.78)} ${n(cx + u * 0.72)},${n(cy + u * 0.5)} ${n(cx - u * 0.72)},${n(cy + u * 0.5)}' fill='${s.line}' fill-opacity='0.85'/><rect x='${n(cx - u * 0.16)}' y='${n(cy - u * 0.1)}' width='${n(u * 0.32)}' height='${n(u * 0.6)}' fill='${s.accent}'/>`,
    `<path d='M ${n(cx - u * 0.7)} ${n(cy + u * 0.6)} L ${n(cx - u * 0.7)} ${n(cy)} A ${n(u * 0.7)} ${n(u * 0.7)} 0 0 1 ${n(cx + u * 0.7)} ${n(cy)} L ${n(cx + u * 0.7)} ${n(cy + u * 0.6)} Z' fill='${s.line}' fill-opacity='0.85'/><rect x='${n(cx - u * 0.2)}' y='${n(cy + u * 0.1)}' width='${n(u * 0.4)}' height='${n(u * 0.5)}' fill='${s.bg}'/>`,
  ];

  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
${shapes[kind]}`;
}

/** Initials on a tinted ground, framed by an opening. Used for people. */
function monogram({ s, W, H }: Ctx, initials: string) {
  const cy = H * 0.54;
  const rad = W * 0.3;
  return `
<rect width='${W}' height='${H}' fill='${s.bg}'/>
<path d='M ${n(W * 0.5 - rad)} ${n(H)} L ${n(W * 0.5 - rad)} ${n(cy)} A ${n(rad)} ${n(rad)} 0 0 1 ${n(W * 0.5 + rad)} ${n(cy)} L ${n(W * 0.5 + rad)} ${n(H)} Z' fill='${s.mid}'/>
<text x='${n(W * 0.5)}' y='${n(cy + W * 0.11)}' text-anchor='middle' font-family='Georgia,Times New Roman,serif' font-size='${n(W * 0.3)}' fill='${s.line}' fill-opacity='0.82'>${initials}</text>
<rect x='0' y='${n(H * 0.9)}' width='${W}' height='${n(H * 0.1)}' fill='${s.deep}'/>
<line x1='0' y1='${n(H * 0.9)}' x2='${W}' y2='${n(H * 0.9)}' stroke='${s.line}' stroke-width='0.9'/>`;
}

const RENDER: Record<Variant, (c: Ctx) => string> = {
  shoji,
  section,
  plan,
  axon,
  arch,
  stair,
  lantern,
  tatami,
  case: caseGood,
  seat,
  table,
  bed,
  mark,
};

export type PlateOptions = {
  /** Renders an initials monogram instead of a room. For people. */
  initials?: string;
  /** Forces a variant. Omit to derive one from the seed. */
  variant?: Variant;
};

/** Builds the raw SVG markup for a plate. */
export function plateSvg(
  seed: string,
  width: number,
  height: number,
  opts: PlateOptions = {},
): string {
  const W = 100;
  const H = Math.round((100 * height) / width);
  const s = pick(SCHEMES, hash(seed, 7));
  const r = (salt: number) => hash(seed, salt * 131 + 3);
  const ctx: Ctx = { s, W, H, r };

  // Only the room compositions are picked automatically; furniture
  // elevations and logo marks have to be asked for by name.
  const body = opts.initials
    ? monogram(ctx, opts.initials)
    : RENDER[opts.variant ?? pick(VARIANTS, hash(seed, 29))](ctx);

  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' width='${width}' height='${height}' preserveAspectRatio='xMidYMid slice' role='img'>${body.replace(/\n\s*/g, "")}</svg>`;
}

/**
 * Data URI for use in `src`. Single-quoted attributes above mean only a few
 * characters need escaping, which keeps the encoded string short.
 */
export function plate(
  seed: string,
  width: number,
  height: number,
  opts: PlateOptions = {},
): string {
  const svg = plateSvg(seed, width, height, opts)
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E");
  return `data:image/svg+xml,${svg}`;
}

/** Initials for a person's name, e.g. "Sekar Prameswari" -> "SP". */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
