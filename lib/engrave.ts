// Engraving generators. Each project has its own motif, drawn as fine line-work in a 200×200 box.
// Paths are computed at build time on the server, so visitors download plain SVG.

export type Motif = "threads" | "radar" | "voice" | "reels" | "print" | "waves" | "cross" | "nib" | "globe" | "leaf" | "envelope" | "funnel" | "plate";

type Pt = [number, number];

const TAU = 2 * Math.PI;
const DEG = Math.PI / 180;
const f = (v: number) => v.toFixed(1);
const poly = (pts: Pt[], close: boolean) => "M" + pts.map((q) => `${f(q[0])} ${f(q[1])}`).join("L") + (close ? "Z" : "");

function circle(cx: number, cy: number, r: number, steps: number, wobble = 0, k = 0): string {
  const pts: Pt[] = [];
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * TAU;
    const rr = r + wobble * Math.cos(k * t);
    pts.push([cx + rr * Math.cos(t), cy + rr * Math.sin(t)]);
  }
  return poly(pts, true);
}

function ellipse(cx: number, cy: number, rx: number, ry: number, rot: number, steps: number): string {
  const pts: Pt[] = [];
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * TAU;
    const x = rx * Math.cos(t);
    const y = ry * Math.sin(t);
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return poly(pts, true);
}

/** Banknote-style rosette: n phase-shifted lobed curves. Used for the hero wallpaper. */
export function rosette(cx: number, cy: number, A: number, B: number, k: number, n: number, steps: number, twist: number): string {
  let d = "";
  for (let i = 0; i < n; i++) {
    const ph = (i / n) * (TAU / k);
    const pts: Pt[] = [];
    for (let s = 0; s <= steps; s++) {
      const t = (s / steps) * TAU;
      const r = A + B * Math.cos(k * (t + ph)) + twist * Math.cos(3 * k * (t - ph));
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    d += poly(pts, true);
  }
  return d;
}

export const wallpaper = {
  l1: rosette(500, 500, 430, 30, 20, 9, 560, 3),
  l2: rosette(500, 500, 340, 42, 14, 8, 440, 5),
  l3: rosette(500, 500, 240, 26, 26, 6, 500, 2.5),
  l4: rosette(500, 500, 150, 20, 11, 10, 280, 2),
};

function threads(): string {
  let d = "";
  for (let i = 0; i < 12; i++) d += ellipse(100, 100, 86, 28, (i * Math.PI) / 12, 120);
  for (let i = 0; i < 12; i++) d += ellipse(100, 100, 50, 15, (i * Math.PI) / 12 + Math.PI / 24, 90);
  return d + circle(100, 100, 94, 200) + circle(100, 100, 90, 240, 1, 36) + circle(100, 100, 7, 40);
}

function radar(): string {
  let d = "";
  [18, 34, 50, 66, 82].forEach((r, j) => { d += circle(100, 100, r, 220, 0.9, 40 + j * 6); });
  d += circle(100, 100, 94, 200);
  for (let a = 0; a < 360; a += 10) {
    const t = a * DEG;
    const r0 = a % 30 === 0 ? 10 : 76;
    d += poly([[100 + r0 * Math.cos(t), 100 + r0 * Math.sin(t)], [100 + 90 * Math.cos(t), 100 + 90 * Math.sin(t)]], false);
  }
  for (let i = 0; i < 18; i++) {
    const t = (-90 - i * 2.4) * DEG;
    d += poly([[100, 100], [100 + 82 * Math.cos(t), 100 + 82 * Math.sin(t)]], false);
  }
  ([[134, 72, 3.2], [62, 124, 2.6], [118, 140, 2.2]] as const).forEach((b) => { d += circle(b[0], b[1], b[2], 24); });
  return d;
}

function voice(): string {
  let d = "";
  for (let j = 0; j < 10; j++) {
    const r = 26 + j * 6.6, a = 0.6 + j * 0.55, k = 6 + j * 2;
    const pts: Pt[] = [];
    for (let s = 0; s <= 280; s++) {
      const t = (s / 280) * TAU;
      const rr = r + a * Math.sin(k * t + j * 0.7);
      pts.push([100 + rr * Math.cos(t), 100 + rr * Math.sin(t)]);
    }
    d += poly(pts, true);
  }
  return d + "M86 118V97A14 14 0 0 1 114 97V118Z" + "M91 118V99A9 9 0 0 1 109 99V118" + "M82 118H118" + circle(100, 100, 94, 200);
}

function reels(): string {
  let d = "";
  ([[72, 100], [128, 100]] as const).forEach((c, ci) => {
    d += circle(c[0], c[1], 46, 160) + circle(c[0], c[1], 41, 220, 1, 30) + circle(c[0], c[1], 8, 40);
    for (let h = 0; h < 5; h++) {
      const t = (h / 5) * TAU + (ci ? Math.PI : 0);
      d += circle(c[0] + 23 * Math.cos(t), c[1] + 23 * Math.sin(t), 7.5, 36);
    }
  });
  [1, 0.8, 0.6].forEach((s) => {
    const right: Pt[] = [];
    const left: Pt[] = [];
    for (let i = 0; i <= 40; i++) {
      const y = -36.5 + (73 * i) / 40;
      const w = Math.sqrt(Math.max(0, 46 * 46 - y * y));
      right.push([100 + (72 + w - 100) * s, 100 + y * s]);
      left.push([100 + (128 - w - 100) * s, 100 + y * s]);
    }
    d += poly(right.concat(left.reverse()), true);
  });
  return d;
}

function print(): string {
  let d = "";
  for (let j = 0; j < 14; j++) {
    const rx = 8 + j * 5.4, ry = 10 + j * 5.6, t0 = 110 * DEG, t1 = 430 * DEG;
    const pts: Pt[] = [];
    for (let s = 0; s <= 150; s++) {
      const t = t0 + ((t1 - t0) * s) / 150;
      const w = 1 + 0.025 * Math.sin(9 * t + j);
      pts.push([100 + rx * w * Math.cos(t), 96 + ry * w * Math.sin(t)]);
    }
    d += poly(pts, false);
  }
  return d + circle(100, 100, 94, 200);
}

function waves(): string {
  let d = "";
  const x0 = 14, x1 = 172;
  for (let j = 0; j < 15; j++) {
    const yb = 44 + j * 8;
    const pts: Pt[] = [];
    for (let s = 0; s <= 170; s++) {
      const x = x0 + ((x1 - x0) * s) / 170;
      const u = (x - x0) / (x1 - x0);
      const y = 100 + (yb - 100) * (1 - 0.86 * u) + (4 + (j % 3) * 1.5) * Math.sin(0.12 * x * (1 + j * 0.06) + j) * (1 - u);
      if ((x - 100) ** 2 + (y - 100) ** 2 < 88 * 88) pts.push([x, y]);
    }
    if (pts.length > 1) d += poly(pts, false);
  }
  return d + "M172 100H186M179 93L186 100L179 107" + circle(100, 100, 94, 200);
}

function cross(): string {
  let d = "";
  for (let i = 0; i < 7; i++) {
    const w = 20 - i * 2.7, L = 62 - i * 2.7, c = 100;
    d += poly([[c - w, c - L], [c + w, c - L], [c + w, c - w], [c + L, c - w], [c + L, c + w], [c + w, c + w], [c + w, c + L], [c - w, c + L], [c - w, c + w], [c - L, c + w], [c - L, c - w], [c - w, c - w]], true);
  }
  return d + circle(100, 100, 94, 240, 1.2, 36) + circle(100, 100, 86, 200);
}

function nib(): string {
  const bz = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  };
  let d = "";
  [1, 0.84, 0.68, 0.52].forEach((sc) => {
    const right: Pt[] = [];
    for (let i = 0; i <= 40; i++) right.push(bz([100, 30], [126, 58], [134, 96], [120, 132], i / 40));
    right.push([100, 170]);
    const left = right.slice(0, -1).map((q): Pt => [200 - q[0], q[1]]).reverse();
    d += poly(right.concat(left).map((q): Pt => [100 + (q[0] - 100) * sc, 120 + (q[1] - 120) * sc]), true);
  });
  return d + "M100 120V170" + circle(100, 112, 5, 30) + circle(100, 100, 94, 200) + circle(100, 100, 90, 260, 1, 32);
}

function globe(): string {
  let d = circle(100, 100, 80, 200);
  for (let a = 15; a < 90; a += 15) d += ellipse(100, 100, 80 * Math.cos(a * DEG), 80, 0, 120);
  [-60, -45, -30, -15, 0, 15, 30, 45, 60].forEach((lat) => {
    const y = 100 + 80 * Math.sin(lat * DEG);
    const w = 80 * Math.cos(lat * DEG);
    d += poly([[100 - w, y], [100 + w, y]], false);
  });
  const q = (t: number): Pt => [
    (1 - t) * (1 - t) * 52 + 2 * (1 - t) * t * 96 + t * t * 150,
    (1 - t) * (1 - t) * 84 + 2 * (1 - t) * t * 30 + t * t * 116,
  ];
  for (let i = 0; i < 24; i += 2) d += poly([q(i / 24), q((i + 1) / 24)], false);
  return d + circle(52, 84, 3.4, 24) + circle(150, 116, 3.4, 24) + circle(100, 100, 94, 240, 1, 32);
}

function leaf(): string {
  // Nested leaf outlines with a midrib and paired veins: fresh stock.
  const edge = (t: number, sc: number): Pt => {
    const y = 34 + 132 * t;
    const w = 52 * Math.sin(Math.PI * t) * (1 - 0.25 * t);
    return [100 + w * sc, 100 + (y - 100) * sc];
  };
  let d = "";
  [1, 0.86, 0.72, 0.58].forEach((sc) => {
    const right: Pt[] = [];
    for (let i = 0; i <= 60; i++) right.push(edge(i / 60, sc));
    const left = right.map((q): Pt => [200 - q[0], q[1]]).reverse();
    d += poly(right.concat(left), true);
  });
  d += "M100 34V178";
  for (let i = 1; i < 8; i++) {
    const t = i / 8, [x, y] = edge(t, 0.94);
    d += poly([[100, y + 14], [x, y]], false) + poly([[100, y + 14], [200 - x, y]], false);
  }
  return d + circle(100, 100, 94, 200) + circle(100, 100, 90, 260, 1, 28);
}

function envelope(): string {
  // Concentric envelopes, flaps open: a first email to the right person.
  let d = "";
  for (let i = 0; i < 6; i++) {
    const w = 70 - i * 9, h = 46 - i * 6, c = 104;
    d += poly([[100 - w, c - h], [100 + w, c - h], [100 + w, c + h], [100 - w, c + h]], true);
    d += poly([[100 - w, c - h], [100, c + h * 0.15], [100 + w, c - h]], false);
  }
  d += poly([[30, 58], [100, 22], [170, 58]], false);
  return d + circle(100, 22, 3, 24) + circle(100, 100, 94, 220, 1.1, 30) + circle(100, 100, 88, 200);
}

function funnel(): string {
  // A triage funnel: wide intake, stage rings, a single decision point.
  let d = "";
  for (let i = 0; i < 7; i++) {
    const s = 1 - i * 0.11;
    d += poly([[100 - 64 * s, 44], [100 + 64 * s, 44], [100 + 12 * s, 128], [100 + 12 * s, 160], [100 - 12 * s, 160], [100 - 12 * s, 128]], true);
  }
  [44, 72, 100, 128].forEach((y, j) => { d += ellipse(100, y, 64 - j * 17.3, 6 - j, 0, 90); });
  ([[78, 30, 3], [100, 24, 3.4], [124, 32, 2.6], [90, 36, 2], [112, 38, 2.2]] as const).forEach((b) => { d += circle(b[0], b[1], b[2], 20); });
  return d + circle(100, 172, 4, 24) + circle(100, 100, 94, 240, 1, 34);
}

function plate(): string {
  // A place setting from above: rimmed plate, fork and knife, and a ring of seats.
  let d = "";
  [44, 38, 30, 22].forEach((r, j) => { d += circle(100, 100, r, 200, j === 0 ? 0.8 : 0, 24); });
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * TAU;
    d += circle(100 + 74 * Math.cos(t), 100 + 74 * Math.sin(t), 4.2, 24);
  }
  d += "M46 62Q52 108 58 62M52 108V150" + "M146 62Q160 78 150 112L146 150M146 62V150";
  return d + circle(100, 100, 94, 240, 1, 34);
}

const builders: Record<Motif, () => string> = { threads, radar, voice, reels, print, waves, cross, nib, globe, leaf, envelope, funnel, plate };
const cache = new Map<Motif, string>();

export function engraving(m: Motif): string {
  if (!cache.has(m)) cache.set(m, builders[m]());
  return cache.get(m)!;
}
