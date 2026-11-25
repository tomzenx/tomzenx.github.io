---
name: portfolio-quiet-design-system-type
description: Use when setting, editing, or auditing any type in the Portfolio "Quiet" UI (Tommy Truong's portfolio) — headings, intro display, ledes, body, captions, nav, eyebrows, case-study prose. Enforces one family (system stack with Inter fallback, no serif), weights 400/600 only, the 10-token `quiet-*` scale (display, h1–h4, lede, body-lg, body, body-sm, caption) with the sketch-reconciled values from design-decisions § 2, style ≠ element (heading level comes from the outline), sentence case with no uppercase or tracked labels, and no italic emphasis. Three axes — marketing (display, headings, lede), interface (body family + UI recipes), editorial (case-study long-form composition). Read the relevant axis file before choosing a style.
---

# Portfolio "Quiet" design system — type

One family, two weights, ten sizes *(eleven with Iteration 2's `quiet-numeral`, NumberHook only, approved 2026-11-24)*. Hierarchy comes from size, weight (400 ↔ 600), and color (ink ↔ ink-secondary), never from a second typeface, italics, or uppercase. The scale was reconciled against Tommy's browser-tested sketch (design-decisions § 5), so several values differ from the brand guide's original table — **the values here are the current ones.**

## Axes

| Axis | Use when | File |
|---|---|---|
| Marketing | Setting the intro display line, a page title, a heading (h1–h4 styles), a lede, an eyebrow, or a stat numeral | [`marketing.md`](./marketing.md) |
| Interface | Setting body copy, tile summaries, CTAs, captions, meta labels, nav, footer, attribution, the © line — the body family and its UI recipes | [`interface.md`](./interface.md) |
| Editorial | Composing **case-study and /about long-form**: the chapter outline, Prose rules, Insight lines, captions, measure, and how the other two axes combine on a reading page | [`editorial.md`](./editorial.md) |

**Why an editorial axis:** the case studies (two listed: Hiring, Benefits; Flux tabled) are the product (brand: "the work up front"), not a blog. They have their own outline (h1 → h2 chapters → h3 items), a style-to-element mapping that differs from the homepage, the Insight chapter break, and prose rules (measure, no italic, `<strong>` = 600). Editorial adds **no tokens** — it's composition rules over marketing + interface, scoped to case-study and /about long-form, **not general h2 vocabulary**.

## Hard rules (apply across every axis)

1. **Bind via `text-quiet-<level>` only.** Each level is one Tailwind v4 utility that bundles size + line-height + tracking + weight (`--text-quiet-h2`, `--text-quiet-h2--line-height`, …). Never `text-[15px]`, `leading-[1.85]`, `tracking-[…]`, legacy `--font-size-*` / `--tracking-*`, or Tailwind's default `text-xl` etc.
2. **One family: `font-quiet`.** `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", var(--font-inter), "Helvetica Neue", Arial, sans-serif`. SF on Apple devices; **Inter** (`next/font`, `--font-inter`) everywhere else. `system-ui` is deliberately excluded so Windows/Android get Inter, not Segoe/Roboto. "SF Pro Text" precedes "SF Pro Display" (brand order — Text suits the 17px body). The token is `--font-quiet`, **not** the sketch's `--font-display` (prefix rule; amendment § 5 #25).
3. **No serif. No third typeface.** Playfair retires from redesigned surfaces (it survives F3 only where the frozen Flux page or `/presentation-design` still reference it). The Flux Exhibit's scoped client fonts (Manrope / Geist Mono) would be the only exception — **not built, Flux tabled**.
4. **Weights 400 and 600 only.** No 300, 500, or 700. `font-semibold` is the only weight modifier.
5. **Style ≠ element.** A token sets size, line-height, tracking, and weight. The heading level comes from the document outline. Tile titles are `<h3>` in `quiet-h1` style; homepage testimonial head is `<h2>` in `quiet-h3` style.
6. **Sentence case everywhere. No uppercase, no positive tracking, no tracked labels.** Eyebrows are sentence case at body size, 600. Legacy 10–11px uppercase eyebrows tracked 3–4px are retired.
7. **No italic emphasis.** Emphasis is 600 weight or a restructured sentence. Legacy italic-gold words are retired.
8. **One `<h1>` per page, no skipped levels.** No `<br />`-forced breaks — use `text-balance` on headings ≥ h3 style.
9. **Color never binds to a type style.** Pick color from [portfolio-quiet-design-system-colors/text.md](../portfolio-quiet-design-system-colors/text.md) independently.
10. **12px (`quiet-caption`) is the site minimum.**

## Amendments baked in (design-decisions § 5 overrules brand guide § Typography and DS template § 5)

| Brand guide / template said | Now | Don't |
|---|---|---|
| Display `clamp(48,6vw,80)`, -0.015em | `clamp(3rem, 8vw, 6rem)`, 1.05, -0.025em (sketch) | Don't cap display at 80px |
| H1 `clamp(40,5vw,56)`, -0.005em | `clamp(2rem, 5vw, 3.5rem)`, 1.07, -0.02em; **tile titles use h1 style** | Don't set tile titles in an h4/24px style |
| H2 `clamp(32,4vw,48)`, -0.003em | `clamp(1.75rem, 4vw, 3rem)`, -0.02em (min lowered so h1 > h2 on mobile) | |
| H3 tracking 0 | -0.015em, `clamp(1.5rem, 3vw, 2rem)` | |
| H4 24px | 21px (`1.3125rem`), -0.01em | |
| H5, H6, Button tokens | **Dropped.** Eyebrow = recipe (17/600/secondary); testimonial name = 14/600 recipe; links inherit their context size | Don't create `quiet-h5`, `quiet-h6`, `quiet-button`, or `quiet-eyebrow` |
| Body Large 21px +0.011em | **Split:** `quiet-lede` (21→28, -0.01em) + `quiet-body-lg` (19→24, 0) | Don't use the old 21px/+0.011em body-large |
| `--font-display`, SF Pro Display first (sketch) | `--font-quiet`, SF Pro Text first | |

## Pending items (design against the current value)

- **Inter tracking** was tuned on SF (Tommy's Mac). Inter at -0.025em / 96px and -0.022em / 17px may run 1–2% tight. Verify on Windows/Android before lock; adjust **tracking only, never size**.

## Source of truth

- Scale, recipes, rules: [`design-decisions.md`](../../../../../../dashi/personal/projects/portfolio/docs/design-decisions.md) § 2 (and § 5 for the reconciliation) — **wins**
- Family, pairing rules, voice: [`brand-guide.md`](../../../../../../dashi/personal/projects/portfolio/docs/brand-guide.md) § Typography, § Voice
- Code (once built): `src/app/globals.css` `@theme inline` → `--font-quiet`, `--text-quiet-*` (+ `--line-height`, `--letter-spacing`, `--font-weight` sub-vars). `next/font` Inter: `variable: "--font-inter"`, reduce weights to `["400","600"]` once legacy retires.
- Sibling skills: `portfolio-quiet-design-system-colors` (text colors), `portfolio-quiet-design-system-components` (which component uses which style)

## What this skill does NOT cover

- **Text color** → [portfolio-quiet-design-system-colors/text.md](../portfolio-quiet-design-system-colors/text.md)
- **Component anatomy** (where an eyebrow sits in a tile, MetaBlock layout) → `portfolio-quiet-design-system-components`
- **Spacing between text blocks, containers, measure tokens** → [portfolio-quiet-design-system-components/skill.md](../portfolio-quiet-design-system-components/skill.md) (layout tokens). Editorial notes the prose measure rule but the `quiet-prose` container is owned there.
- **Copy itself** — voice rules live in `brand-guide.md` § Voice; sketch copy ("In their words", "Let's work together.") is placeholder until P2/P3.
- **Motion on text** — none, by rule (no word-by-word reveals); reveal rules in [components/motion.md](../portfolio-quiet-design-system-components/motion.md).
