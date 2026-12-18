# Portfolio "Quiet" type — marketing axis

The display family: the homepage intro line, page titles, headings, ledes, and the two heading-adjacent recipes (eyebrow, stat numeral). All headings are 600; the lede is 400.

## Weights in use

- **600** — display, h1, h2, h3, h4, eyebrow recipe
- **400** — lede

## Tokens

Sizes are rem inside clamps (WCAG 1.4.4). Tracking is `em` so it carries across SF and Inter. Computed px at 390 / 734 / 1068 / 1440.

| Token (utility) | Weight | Size | LH | Tracking | 390 | 734 | 1068 | 1440 | Typical elements |
|---|---|---|---|---|---|---|---|---|---|
| `quiet-display` | 600 | `clamp(3rem, 8vw, 6rem)` | 1.05 | -0.025em | 48 | 58.7 | 85.4 | 96 | Homepage `<h1>` second line "Product Designer." **Homepage only.** |
| `quiet-h1` | 600 | `clamp(2rem, 5vw, 3.5rem)` | 1.07 | -0.02em | 32 | 36.7 | 53.4 | 56 | PageHero `<h1>` (case studies, /about, 404). Homepage tile titles (`<h3>`). |
| `quiet-h2` | 600 | `clamp(1.75rem, 4vw, 3rem)` | 1.08 | -0.02em | 28 | 29.4 | 42.7 | 48 | Case-study chapter `<h2>`, footer heading, stat numerals, mobile-menu links |
| `quiet-h3` | 600 | `clamp(1.5rem, 3vw, 2rem)` | 1.125 | -0.015em | 24 | 24 | 32 | 32 | Homepage section head `<h2>` (testimonials), sub-section `<h3>` (Exhibit plate heads: not built — Flux tabled), Insight line |
| `quiet-h4` | 600 | `1.3125rem` (21) | 1.19 | -0.01em | 21 | 21 | 21 | 21 | PointList / DetailList item titles, pager titles |
| `quiet-lede` | 400 | `clamp(1.3125rem, 2.4vw, 1.75rem)` | 1.3 | -0.01em | 21 | 21 | 25.6 | 28 | Intro "Currently at Cisco Systems.", PageHero lede, /about lede |
| `quiet-numeral` *(Iteration 2, approved 2026-11-24; built in foundation-i2; a11y re-measure pending)* | 600 | `clamp(6rem, 15vw, 13.5rem)` | 1 | -0.04em | 96 | 110 | 160 | 216 | **NumberHook value only** ("11" on Benefits). Always `tabular-nums`. Never a heading and never words. The Hiring timeline hook uses `quiet-h1` for its lines. **Logged § 10 gate exception (1 call site), approved by Tommy 2026-11-24.** Check the wide-set tabular "11" on SF and Inter; adjust tracking only, never size |

## Recipes (compositions, not tokens)

| Role | Recipe | Why not a token |
|---|---|---|
| **Eyebrow** (tile company, optional chapter label, PageHero eyebrow) | `text-quiet-body font-semibold` + `ink-secondary`, sentence case. **Iteration 2:** tile and SectionHeading eyebrows take color `study-accent` (neutral fallback = ink-secondary). The PageHero eyebrow stays ink-secondary (colors skill § study accents) | Body + weight. A token would duplicate `quiet-body`. |
| **Stat numeral** | `text-quiet-h2 tabular-nums` + `ink`. **Iteration 2:** color `study-vivid` (ink outside a study scope) | Same metrics as h2; a third display-ish size would blur the scale |
| **Hook context** (NumberHook "of 96") | `text-quiet-h2` + `ink`, inline after the numeral | Reuses h2; the numeral carries the size jump |

## When NOT to use type tokens here

- **Don't use `quiet-display` off the homepage intro.** One per site.
- **Don't use `quiet-numeral` outside a NumberHook**, for a heading, or for more than 2 glyphs. Once per case study at most.
- **Don't add a visible "Selected work" heading.** It's an `sr-only` `<h2>`; one 96px + two 56px semibold headings (two tiles; Flux tabled) is already heavy.
- **Don't make the eyebrow uppercase, tracked, smaller than 17px, or a separate token** (`quiet-h6`/`quiet-eyebrow`). It's the body-600-secondary recipe, sentence case.
- **Don't use `quiet-h4` (24px) for tile titles** — the brand guide's original H4 tile rule was overruled; tiles use `quiet-h1` style.
- **Don't put `quiet-h4` and `quiet-lede` next to each other.** Both are 21px at small; they're told apart by weight and color and must not share a region (lede = hero only, h4 = list items only).
- **Don't use italic or a colored span for emphasis in a heading.** No italic-gold words, no blue words.
- **Don't force line breaks with `<br />`.** Use `text-balance` on headings ≥ h3 style.
- **Don't use numerals or ornaments in headings** ("01 — Goals").
- **Don't use a 500 or 700 weight**, or `font-bold`.
- **Don't use Tailwind defaults (`text-5xl`) or arbitrary sizes.**

## Pairing notes (light — pick by context)

- Intro: name line (`quiet-body-lg` 600, see `interface.md`) → `quiet-display` → `quiet-lede` in ink-secondary.
- PageHero: eyebrow → `quiet-h1` → `quiet-lede` (ink-secondary).
- Homepage tile: eyebrow → `quiet-h1` (as `<h3>`) → `quiet-body-lg` summary.
- Case-study chapter: optional eyebrow → `quiet-h2` → `quiet-body-lg` intro (ink-secondary). See `editorial.md`.
- Homepage "quiet" section head (testimonials) → `quiet-h3` as `<h2>`.
- Footer: `quiet-h2` heading → `quiet-body-lg` email link.
- Stat: numeral (h2 recipe) → `quiet-body` label.

## Quick reference — common slots

- "Product Designer." → `quiet-display`
- Case study / about / 404 title → `quiet-h1`
- Homepage tile title → `quiet-h1` (`<h3>`)
- Case-study chapter heading → `quiet-h2`
- Footer heading → `quiet-h2`
- Mobile-menu links → `quiet-h2`
- Testimonials section heading → `quiet-h3` (`<h2>`)
- Exhibit plate head (SectionHeading `as="h3"`) → `quiet-h3` (not built — Flux tabled)
- Insight sentence → `quiet-h3` (a `<p>`, not a heading)
- PointList / DetailList item title, pager title → `quiet-h4`
- Intro line 3, PageHero lede → `quiet-lede`
