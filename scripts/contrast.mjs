#!/usr/bin/env node
/**
 * Study-accent contrast table (DD § 1.10). Reproduces every pairing in the
 * design-decisions table: WCAG 2.x contrast (sRGB relative luminance), plus
 * OKLab / OKLCH (Björn Ottosson's matrices) for hue, chroma, and ΔE vs the
 * action blue. Used when deriving a 3rd study's `fg` / `vivid` / `tint`.
 *
 *   node scripts/contrast.mjs                                # the listed studies
 *   node scripts/contrast.mjs flux=#7a3e9d,#9b59c4,#f3edf8   # + a candidate
 *
 * Targets (DD § 1.10 "Process for a 3rd study"):
 *   fg ≥4.5 on canvas / canvas-alt / tint (aim ≥5.0); vivid ≥3.0 (aim ≥3.5);
 *   tint: ink ≥14, ink-secondary ≥5.0, link/focus ≥4.5, tint:canvas 1.10–1.16,
 *   OKLCH chroma ≤0.025; ΔE(OKLab) ≥0.10 from the link for fg and vivid;
 *   hue ≥60° from every listed study's fg.
 */

const BASE = {
  canvas: "#ffffff",
  canvasAlt: "#f5f5f7",
  hairline: "#d2d2d7",
  inkSecondary: "#636366",
  ink: "#1d1d1f",
  link: "#0066cc",
};

const STUDIES = {
  hiring: { fg: "#005b7f", vivid: "#0386b5", tint: "#e8f3fa" },
  benefits: { fg: "#38731d", vivid: "#4c8b2b", tint: "#edf5e7" },
};

// CLI: key=fg,vivid,tint
for (const arg of process.argv.slice(2)) {
  const [key, list] = arg.split("=");
  const [fg, vivid, tint] = (list ?? "").split(",");
  if (!key || !fg || !vivid || !tint) {
    console.error(`Bad argument "${arg}". Use key=#fg,#vivid,#tint`);
    process.exit(1);
  }
  STUDIES[key] = { fg, vivid, tint };
}

// ── color math ─────────────────────────────────────────────────
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const oklab = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
const oklch = (hex) => {
  const [L, a, b] = oklab(hex);
  const h = (Math.atan2(b, a) * 180) / Math.PI;
  return { L, C: Math.hypot(a, b), h: h < 0 ? h + 360 : h };
};
const deltaE = (x, y) => {
  const [a, b] = [oklab(x), oklab(y)];
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
};
const hueGap = (x, y) => {
  const d = Math.abs(oklch(x).h - oklch(y).h) % 360;
  return d > 180 ? 360 - d : d;
};

// ── table ──────────────────────────────────────────────────────
const keys = Object.keys(STUDIES);
const f2 = (n) => n.toFixed(2);
const f3 = (n) => n.toFixed(3);
const pass = (ok) => (ok ? "Pass" : "FAIL");

// [label, value fn, requirement, test (null = informational), formatter]
const rows = [
  ["fg on canvas", (s) => contrast(s.fg, BASE.canvas), "≥4.5", (v) => v >= 4.5],
  ["fg on canvas-alt", (s) => contrast(s.fg, BASE.canvasAlt), "≥4.5", (v) => v >= 4.5],
  ["fg on own tint", (s) => contrast(s.fg, s.tint), "≥4.5", (v) => v >= 4.5],
  ["vivid on canvas", (s) => contrast(s.vivid, BASE.canvas), "≥3", (v) => v >= 3],
  ["vivid on canvas-alt", (s) => contrast(s.vivid, BASE.canvasAlt), "≥3", (v) => v >= 3],
  ["vivid on own tint", (s) => contrast(s.vivid, s.tint), "≥3", (v) => v >= 3],
  ["ink on tint", (s) => contrast(BASE.ink, s.tint), "≥14 (3rd-study)", (v) => v >= 14],
  ["ink-secondary on tint", (s) => contrast(BASE.inkSecondary, s.tint), "≥5.0 (3rd-study)", (v) => v >= 5.0],
  ["link / focus on tint", (s) => contrast(BASE.link, s.tint), "≥4.5", (v) => v >= 4.5],
  ["focus on canvas", () => contrast(BASE.link, BASE.canvas), "≥3", (v) => v >= 3],
  ["focus on canvas-alt", () => contrast(BASE.link, BASE.canvasAlt), "≥3", (v) => v >= 3],
  ["filled dot (fg) vs empty (hairline)", (s) => contrast(s.fg, BASE.hairline), "≥3", (v) => v >= 3],
  ["rule fill (vivid) vs track (hairline)", (s) => contrast(s.vivid, BASE.hairline), "n/a", null],
  ["empty dot (hairline) on canvas", () => contrast(BASE.hairline, BASE.canvas), "n/a", null],
  ["tint vs canvas", (s) => contrast(s.tint, BASE.canvas), "1.10–1.16", (v) => v >= 1.1 && v <= 1.16, f3],
  ["tint vs canvas-alt", (s) => contrast(s.tint, BASE.canvasAlt), "never touch", null, f3],
  ["ΔE(OKLab) fg ↔ link", (s) => deltaE(s.fg, BASE.link), "≥0.10", (v) => v >= 0.1, f3],
  ["ΔE(OKLab) vivid ↔ link", (s) => deltaE(s.vivid, BASE.link), "≥0.10", (v) => v >= 0.1, f3],
  ["tint OKLCH chroma", (s) => oklch(s.tint).C, "≤0.025", (v) => v <= 0.025, f3],
];

const header = ["Pairing", ...keys, "Requirement", "Result"];
const body = rows.map(([label, fn, req, test, fmt = f2]) => {
  const vals = keys.map((k) => fn(STUDIES[k]));
  const result = test ? pass(vals.every(test)) : "n/a";
  return [label, ...vals.map(fmt), req, result];
});

const md = (cells) => `| ${cells.join(" | ")} |`;
console.log("WCAG 2.x contrast + OKLab ΔE (DD § 1.10)\n");
console.log(md(header));
console.log(md(header.map(() => "---")));
body.forEach((r) => console.log(md(r)));

console.log("\nOKLCH (L / C / h°)\n");
console.log(md(["Color", "Hex", "L", "C", "h"]));
console.log(md(["---", "---", "---", "---", "---"]));
const lch = (name, hex) => {
  const { L, C, h } = oklch(hex);
  console.log(md([name, hex, f3(L), f3(C), h.toFixed(1)]));
};
lch("link", BASE.link);
for (const k of keys) for (const role of ["fg", "vivid", "tint"]) lch(`${k} ${role}`, STUDIES[k][role]);

if (keys.length > 1) {
  console.log("\nHue gap between study fg colors (needs ≥60°)\n");
  for (let i = 0; i < keys.length; i++)
    for (let j = i + 1; j < keys.length; j++) {
      const gap = hueGap(STUDIES[keys[i]].fg, STUDIES[keys[j]].fg);
      console.log(`${keys[i]} ↔ ${keys[j]}: ${gap.toFixed(1)}° ${pass(gap >= 60)}`);
    }
}
