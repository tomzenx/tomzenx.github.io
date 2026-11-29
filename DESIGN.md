---
version: alpha
name: Portfolio Quiet
description: Tommy Truong's product-design portfolio. Light-only, one blue action color, one identity accent per case study (Iteration 2, approved 2026-11-24), system type, full-color screenshots on a neutral canvas.
colors:
  primary: "#0066cc"
  primary-hover: "#0055b3"
  link: "{colors.primary}"
  link-hover: "{colors.primary-hover}"
  accent: "{colors.primary}"
  focus: "{colors.primary}"
  ink: "#1d1d1f"
  ink-secondary: "#636366"
  ink-inverse: "#ffffff"
  canvas: "#ffffff"
  canvas-alt: "#f5f5f7"
  hairline: "#d2d2d7"
  study-hiring-fg: "#005b7f"
  study-hiring-vivid: "#0386b5"
  study-hiring-tint: "#e8f3fa"
  study-benefits-fg: "#38731d"
  study-benefits-vivid: "#4c8b2b"
  study-benefits-tint: "#edf5e7"
typography:
  display:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 96px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.025em
  h1:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.02em
  h2:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.02em
  h3:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.125
    letterSpacing: -0.015em
  h4:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.19
    letterSpacing: -0.01em
  lede:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.01em
  body-lg:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em
  body:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: -0.022em
  body-sm:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.016em
  caption:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: -0.01em
  numeral:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif
    fontSize: 216px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
rounded:
  md: 12px
  lg: 18px
  full: 9999px
spacing:
  step-1: 4px
  step-2: 8px
  step-3: 12px
  step-4: 16px
  step-5: 20px
  step-6: 24px
  step-8: 32px
  step-10: 40px
  step-12: 48px
  step-16: 64px
  step-20: 80px
  nav: 52px
  gutter: 24px
  section: 96px
  page-top: 172px
  container-wide: 1100px
  container-content: 980px
  container-headline: 820px
  container-prose: 692px
components:
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  band-alt:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.ink}"
  nav-chrome:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    height: "{spacing.nav}"
  mobile-menu:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.h2}"
  skip-link:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
  text-link-inline:
    textColor: "{colors.link}"
    typography: "{typography.body}"
  text-link-inline-hover:
    textColor: "{colors.link-hover}"
  text-link-standalone:
    textColor: "{colors.link}"
    typography: "{typography.body-lg}"
  text-link-standalone-hover:
    textColor: "{colors.link-hover}"
  text-link-quiet:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
  text-link-quiet-hover:
    textColor: "{colors.ink}"
  text-link-nav:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
  case-study-tile:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.h1}"
    rounded: "{rounded.lg}"
  case-study-tile-eyebrow-hiring:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.study-hiring-fg}"
    typography: "{typography.body}"
  case-study-tile-eyebrow-benefits:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.study-benefits-fg}"
    typography: "{typography.body}"
  testimonial-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.step-8}"
  testimonial-attribution:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
  page-hero-lede:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.lede}"
  figure-caption:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
  figure-plate:
    backgroundColor: "{colors.canvas-alt}"
    rounded: "{rounded.lg}"
    padding: "{spacing.step-12}"
  prose:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    width: "{spacing.container-prose}"
  insight:
    textColor: "{colors.ink}"
    typography: "{typography.h3}"
    width: "{spacing.container-headline}"
  stat-value: # unscoped fallback. Inside a data-study scope: {colors.study-hiring-vivid} / {colors.study-benefits-vivid}, canvas only, never in the tint band
    textColor: "{colors.ink}"
    typography: "{typography.h2}"
  pager-title:
    textColor: "{colors.link}"
    typography: "{typography.h4}"
  divider:
    backgroundColor: "{colors.hairline}"
    height: 1px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.h2}"
  footer-fine-print:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
  before-after-handle:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
  highlight-band-hiring:
    backgroundColor: "{colors.study-hiring-tint}"
    textColor: "{colors.ink}"
  highlight-band-benefits:
    backgroundColor: "{colors.study-benefits-tint}"
    textColor: "{colors.ink}"
  eyebrow-hiring:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.study-hiring-fg}"
    typography: "{typography.body}"
  eyebrow-benefits:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.study-benefits-fg}"
    typography: "{typography.body}"
  number-hook-hiring:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.study-hiring-vivid}"
    typography: "{typography.numeral}"
  number-hook-benefits:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.study-benefits-vivid}"
    typography: "{typography.numeral}"
  number-hook-timeline-line:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.h1}"
---

# Portfolio "Quiet"

## Overview

**Quiet, confident, the work up front.** Tommy Truong is a product designer, currently at Cisco. The site is white space, black and gray type, one blue for action, one quiet identity accent per case study, and full-color product screenshots — the screenshots stay the main color. Apple-level restraint: system type, no decoration, no tricks. One idea per section.

- **Mode:** light only (`color-scheme: light`). No dark mode, no dark sections.
- **Code-first:** no Figma file. Tokens live in `src/app/globals.css` (Tailwind v4): primitives in `:root` as `--quiet-p-*`, aliases in `@theme inline` with the **`quiet-` prefix** in every namespace (`--color-quiet-ink` → `text-quiet-ink`, `--text-quiet-h1` → `text-quiet-h1`, `--radius-quiet-lg` → `rounded-quiet-lg`). Token names below drop the `quiet-` prefix; in code, always add it.
- **Source of truth:** `design-decisions.md` (token map § 1, type scale § 2, component inventory § 3, reconciliation § 5) wins over `brand-guide.md` wherever § 5 reconciled them. Claude-shaped depth lives in the sibling skills `portfolio-quiet-design-system-{colors,type,components}` in this folder.
- **Responsive values:** YAML sizes are the large-breakpoint (1440px) values. In code, display/h1/h2/h3/lede/body-lg, `gutter`, `section`, and `page-top` are `clamp()`s (see Typography and Layout).
- **Approved by Tommy (2026-11-22):** `ink-secondary` is `#636366`; visited links are the same blue as unvisited. **(2026-11-24):** the six study-accent hexes and the rule "one action color (`#0066cc`) + one identity accent per case study"; accent homepage tile eyebrows; ink Hiring hook line B; the `numeral` type token as a logged one-off.

**What this file does NOT cover** (stays in `brand-guide.md` / `design-decisions.md` / the components skill): voice and copy, motion and animation (Reveal, durations, easings, reduced-motion behavior — see `portfolio-quiet-design-system-components/motion.md`), iconography, breakpoints (`quiet-md` 735px / `quiet-lg` 1069px / `quiet-xl` 1441px), the nav chrome blur utility, asset references, and the Flux Exhibit's client palette (Exhibit not built — Flux tabled 2026-11-23).

## Colors

One action color (`#0066cc`), plus *(Iteration 2, approved 2026-11-24)* one identity accent per case study, scoped (see Study accents below). Everything else is near-black or gray on white or `#f5f5f7`.

- **Primary / Link / Accent / Focus (`#0066cc`, Apple link blue):** the **only** action color. Links, the skip-link fill, and the 2px focus outline (3px offset). Never decorative, never tinted, never on a heading. *(Iteration 2 study accents are separate identity tokens; see below.)*
- **Primary-hover / Link-hover (`#0055b3`):** the hover/active **shade** of the same blue — a state, not a second accent.
- **Ink (`#1d1d1f`):** headings, body, all nav text, icons (via `currentColor`). 16.83:1 on canvas, 15.46:1 on canvas-alt.
- **Ink-secondary (`#636366`, approved 2026-11-22):** captions, eyebrows outside a study scope, meta labels, ledes, attributions. 5.99:1 / 5.50:1. Never on the translucent nav.
- **Ink-inverse (`#ffffff`):** only on the accent fill (skip link).
- **Canvas (`#ffffff`):** page background, default section, homepage Benefits tile band, testimonial cards, mobile-menu overlay.
- **Canvas-alt (`#f5f5f7`):** alternate homepage bands (Hiring tile, Testimonials), image plates behind white screenshots, the one Highlight band per case study *(Iteration 2: the Highlight band becomes the study tint inside a `data-study` scope)*.
- **Chrome (`rgb(255 255 255 / 0.8)`, code alias `--color-quiet-chrome`; not in the YAML because the pinned 0.1.1 linter accepts only 6-digit hex):** the nav blur layer only, with `saturate(180%) blur(24px)` and a 6% black bottom edge, on a **child** layer — never on `<nav>`.
- **Hairline (`#d2d2d7`):** decorative dividers only (footer top, list separators, pager top). Never the only boundary of a control.

No secondary, success, warning, error, or info colors exist. Link vs body ink is only 3.02:1, so **inline links are always underlined**. Link on worst-case nav chrome is 3.47:1, so **nav text is ink only**.

### Study accents (Iteration 2; brand-specialist approved with changes; **approved by Tommy 2026-11-24**; a11y re-measures on the built pages)

**Rule ("one action color (`#0066cc`) + one identity accent per case study"):** each listed case study owns **one identity accent family**: `fg` (text at any size, ≥4.5:1), `vivid` (text ≥24px only, no bold exception, and graphics; ≥3:1; never inside the tint band), and `tint` (its one band). Components bind **one semantic token** (`quiet-study-accent`, `quiet-study-vivid`, `quiet-study-tint`). A `data-study="hiring|benefits"` attribute on the case study's `<main>` and on its homepage tile `<article>` swaps the family. Outside a scope the tokens fall back to ink-secondary, ink, and canvas-alt, so nothing outside a study changes. **`#0066cc` stays the only action color.** Links, the focus ring, breadcrumb, pager, nav, and footer never take an accent.

| Study | fg | vivid | tint |
|---|---|---|---|
| Hiring (Cisco blue) | `#005b7f`: 7.49 canvas / 6.88 canvas-alt / 6.65 tint | `#0386b5`: 4.13 / 3.80 / 3.67 | `#e8f3fa`: ink 14.93, ink-secondary 5.31, link/focus 4.94 |
| Benefits (warm green) | `#38731d`: 5.77 / 5.30 / 5.17 | `#4c8b2b`: 4.17 / 3.83 / 3.74 | `#edf5e7`: ink 15.08, ink-secondary 5.37, link/focus 4.99 |

- **Tommy's calls (2026-11-24):** homepage tile eyebrows take the accent (`case-study-tile-eyebrow-hiring` / `-benefits` above: 6.88 on canvas-alt, 5.77 on canvas). The Hiring hook's line B is **ink**, like line A (`number-hook-timeline-line`).
- **Where:** the homepage tile eyebrow, SectionHeading eyebrows, the Highlight band (tint replaces canvas-alt), NumberHook (numeral and rule `vivid`; eyebrows and filled dots `fg`; the timeline's sentence lines stay ink), and StatList values (`vivid`). **Not:** the PageHero eyebrow (breadcrumb-adjacent), Insight, hook lines, captions, any link, or any company or client name outside the homepage tile eyebrow.
- **On the homepage tile:** `fg` only — never `vivid` or `tint`; title ink, CTA link.
- **`stat-value` in a study:** the YAML `stat-value` is the unscoped fallback (ink). Inside a `data-study` scope StatList values bind `study-*-vivid` (`quiet-study-vivid`: `study-hiring-vivid` / `study-benefits-vivid`, ≥24px so ≥3:1 applies), on canvas only, never inside the tint band.
- **Hiring vs `#0066cc`:** Hiring's `fg` is darker (OKLCH L 0.444 vs 0.522) and about half the chroma (0.093 vs 0.177), toward Cisco cyan (h 234° vs 256°), ΔE 0.124. It reads as deep ocean blue, never link blue, and it's never used on a link.
- **Surfaces:** the homepage has no tinted bands. Each case study has exactly one tinted band (Highlight), with the hook before it on canvas. Tint never touches canvas-alt, and `vivid` never sits inside it.
- **Benefits green is warm, not "success":** `#38731d` is HSL ≈101° (status greens sit ≈135–142°). An identity green never sits next to checkmarks, arrows, "live/complete" badges, or Before/After result labels.
- **3rd study:** hue from the work: the client's brand primary or dominant UI color, or, if that collides with a listed study (hue <60° apart), the dominant color of the work's imagery. Record the source; never use the client's exact brand hex (Hiring = Cisco brand blue, darkened; Benefits = collage imagery). Derive with `scripts/contrast.mjs` to the same floors. Hue ≥60° from the existing studies, ΔE ≥0.10 from `#0066cc`. Add 3 primitives and one `[data-study]` block. Zero component edits. Brand-specialist checks the hue source, the no-exact-hex rule, and that no accent lands on a company or client name before Tommy approves. Full process in `portfolio-quiet-design-system-colors/study-accent.md`.
- **Linter note:** `npx @google/design.md@0.1.1 lint` reports 0 errors and **2 expected warnings** (`number-hook-*`, 4.13 / 4.17 < 4.5). The linter checks body-text AA. The numeral is 96–216px display text, where WCAG large-text 3:1 applies. `vivid` is never used below 24px.

## Typography

**One family:** the system stack `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Arial, sans-serif` — SF Pro on Apple devices, Inter (via `next/font`, `--font-inter`) everywhere else. Code token: `--font-quiet`. No serif, no italic, no uppercase, no tracked labels. **Weights 400 and 600 only.** Hierarchy comes from size, weight, and ink vs ink-secondary.

| Token | Code size | Use |
|---|---|---|
| display | `clamp(3rem, 8vw, 6rem)` | Homepage "Product Designer." only |
| h1 | `clamp(2rem, 5vw, 3.5rem)` | Page titles; homepage tile titles (as `<h3>`) |
| h2 | `clamp(1.75rem, 4vw, 3rem)` | Case-study chapters, footer heading, stat numerals, mobile-menu links |
| h3 | `clamp(1.5rem, 3vw, 2rem)` | Homepage section heads, sub-sections, Insight line |
| h4 | `1.3125rem` | List item titles, pager titles |
| lede | `clamp(1.3125rem, 2.4vw, 1.75rem)` | Intro line 3, PageHero lede |
| body-lg | `clamp(1.1875rem, 2vw, 1.5rem)` | Tile summary and CTA, footer email, section intros |
| body | `1.0625rem` | Default body, prose, quotes |
| body-sm | `0.875rem` | Nav, captions, meta, attribution, breadcrumb |
| caption | `0.75rem` | © line, skip link — **site minimum** |

Style ≠ element: the heading level comes from the outline. One `<h1>` per page, no skipped levels, sentence case, `text-balance` instead of `<br />`. Eyebrows are a recipe (body, 600, ink-secondary; chapter and homepage tile eyebrows take `study-accent` inside a study scope), not a token. Prose measure ≤ 692px.

## Layout

Mobile-first with Apple's breakpoints (small ≤734, medium 735–1068, large 1069–1440). Spacing uses a 4px scale limited to steps 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20. The block gap is 48px (step-12); figure margin in a case study is 64px (step-16).

- **nav** 52px — nav height, overlay offset, anchor scroll offset.
- **gutter** `clamp(20px, 2.5vw, 24px)` — horizontal page padding.
- **section** `clamp(64px, 9vw, 96px)` — vertical padding of every section and tile band.
- **page-top** `calc(52px + clamp(72px, 10vw, 120px))` — first block under the fixed nav.
- **Containers:** wide 1100 (nav, footer, tile images, wide figures), content 980 (intro, grids, pager), headline 820 (tile text, PageHero title, Insight), prose 692 (running text, captions).

Headers are centered; long-form content is start-aligned. Homepage bands alternate canvas / canvas-alt by role (project-spec § 4.3; Flux tabled 2026-11-23, two tiles): Intro canvas → Hiring tile canvas-alt → Benefits tile canvas → Testimonials canvas-alt (cards canvas, white) → Footer canvas + hairline. No two adjacent bands share a surface.

## Elevation & Depth

Flat. No shadows, glows, or gradients. Depth comes from canvas vs canvas-alt and white space. The only translucent surface is the nav chrome blur layer. Redesigned pages have no dark mass (the Flux Exhibit specimen panel is not built — Flux tabled).

## Shapes

Three radii, assigned by surface:

- **md (12px):** every image at small (≤734px); images inside prose at all sizes.
- **lg (18px):** at ≥735px, tile images, wide figures, BeforeAfter (and Exhibit, not built — Flux tabled); testimonial cards and image plates at all sizes.
- **full (9999px):** skip link, avatars, BeforeAfter handle.

Nothing else is rounded: no rounded sections, nav, tags, or links. Case-study images are always **16:9** (the /about portrait is the only 4:5).

## Components

20 components (19 built; Exhibit specced but not built — Flux tabled) and **no Button** — every CTA is a text link with "›". Full anatomy lives in `portfolio-quiet-design-system-components/`.

- **Chrome:** Nav (fixed, 52px, blur on a child layer, ink-only links), MobileMenu (≤734px, opaque canvas overlay, focus-trapped dialog), Footer (canvas + hairline top, h2 heading, email link, © line), TextLink (`inline` underlined / `standalone` / `quiet` / `nav`), SkipLink (accent pill).
- **Index:** Intro (name, "Product Designer.", "Currently at Cisco Systems." — no reveal), CaseStudyTile (full-width band, text above a 16:9 image, one stretched link, hover scale ≤1.02; two tiles, Hiring → Benefits), Testimonial (canvas/white card on a canvas-alt band).
- **Case study:** PageHero, MetaBlock, SectionHeading, Prose, Figure, PointList, DetailList, StatList, Insight, BeforeAfter, Exhibit (not built — Flux tabled), CaseStudyPager.
- **Motion primitive:** Reveal — fade + 16px rise, 600ms, once; always the same element; zero-duration transition under reduced motion.
- **Product moments (Iteration 2, approved 2026-11-24):** InsetToBleed (tile images open inset → frame/bleed), NumberHook (one full-viewport fact per study: Benefits "11 of 96", Hiring "launch day → by morning"), PinnedFigure (a screenshot pans or zooms while pinned). All are server components, CSS scroll-driven, no JS; static end state (reduced motion and engines without scroll timelines; JS on/off doesn't matter, it's CSS). Budget ≤1 hook + ≤2 image moments per case study.

## Do's and Don'ts

- Do use `#0066cc` as the single action color (every link, the focus ring, the skip link); treat `#0055b3` as its hover shade, never a second accent.
- Do (Iteration 2) give each case study its identity accent only through `quiet-study-*` tokens inside a `data-study` scope; don't color a link, focus ring, breadcrumb, pager, nav, or footer with it, don't use `vivid` below 24px or inside the tint band, and don't set an identity green beside status cues (checkmarks, arrows, live/complete badges).
- Do prefix every code token with `quiet-` and bind components to aliases only; don't use literal hex, `bg-[rgba(…)]`, primitives, or legacy tokens in components.
- Do underline every inline link in running text; don't rely on blue alone.
- Do keep all nav text in ink; don't color the nav "Contact" link blue or use secondary gray on the chrome.
- Do put `backdrop-filter` on a child layer inside the fixed header; don't put `backdrop-filter`, `filter`, or `transform` on `<nav>` or `<header>`.
- Do keep Reveal rendering the same element and set its transition to zero under reduced motion; don't branch the rendered tree.
- Don't reveal the intro, the first tile, page heroes, or prose paragraphs.
- Don't use serif type, italic emphasis, uppercase or tracked labels, or a third weight.
- Don't use grain, orbs, gradients, glows, a custom cursor, word-by-word reveals, blur-in reveals, springs, or parallax. (Iteration 2's CSS scroll-driven moments are allowed only via InsetToBleed, NumberHook, and PinnedFigure: transform/opacity/clip-path, gated on `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference`, static end state otherwise.)
- Do keep case-study images 16:9 on a neutral canvas; don't wash, recolor, overlay text on, or shadow them.
- Do use the system font stack with Inter as the fallback; don't add `system-ui` ahead of Inter.
- Don't add a Button, status colors, dark sections, or new component types without passing the simplification gate.
- Don't place two same-surface bands next to each other (two canvas or two canvas-alt).
- Do use `ink-secondary #636366` and same-color visited links as final (approved by Tommy 2026-11-22).
