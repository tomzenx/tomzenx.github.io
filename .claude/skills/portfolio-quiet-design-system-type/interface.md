# Portfolio "Quiet" type — interface axis

The body family: default body, large body (summaries, CTAs, intros), small body (nav, captions, meta, attribution), and caption (the © line and skip link). Plus the UI recipes that compose them.

## Weights in use

- **400** — every token's default
- **600** (`font-semibold`) — nav logo, intro name line, attribution name, part labels, eyebrows (see `marketing.md`), `<strong>` in prose, skip link

## Tokens

| Token (utility) | Weight | Size | LH | Tracking | 390 | 1068 | 1440 | Typical elements |
|---|---|---|---|---|---|---|---|---|
| `quiet-body-lg` | 400 | `clamp(1.1875rem, 2vw, 1.5rem)` | 1.35 | 0 | 19 | 21.4 | 24 | Tile summary, tile CTA, footer email, SectionHeading intro, intro name line (600) |
| `quiet-body` | 400 | `1.0625rem` (17) | 1.47 | -0.022em | 17 | 17 | 17 | Default body, Prose, testimonial quote, MetaBlock value, StatList label, nav logo (600), eyebrows (600) |
| `quiet-body-sm` | 400 | `0.875rem` (14) | 1.43 | -0.016em | 14 | 14 | 14 | Nav links, figure captions, meta labels, attribution, breadcrumb, footer links, BeforeAfter labels, pager labels, StatList notes |
| `quiet-caption` | 400 | `0.75rem` (12) | 1.33 | -0.01em | 12 | 12 | 12 | © line, skip link. **Site minimum.** |

`body` on `<body>`: `font-quiet bg-quiet-canvas text-quiet-ink` with `font-synthesis: none`.

## Recipes (compositions, not tokens)

| Role | Recipe |
|---|---|
| **Nav logo** "Tommy Truong" | `text-quiet-body font-semibold` + ink |
| **Intro name line** | `text-quiet-body-lg font-semibold` + ink (inside the `<h1>`) |
| **Attribution name / role** | `text-quiet-body-sm font-semibold` + ink / `text-quiet-body-sm` + ink-secondary |
| **Part label** (DetailList "Before", "Decision"…) | `text-quiet-body-sm font-semibold` + ink-secondary |
| **PointList eyebrow** | `text-quiet-body-sm font-semibold` + ink-secondary |
| **Meta label / value** | `<dt>` `text-quiet-body-sm` + ink-secondary / `<dd>` `text-quiet-body` + ink |
| **Link text** | Inherits its context size (no button/link token). Tile CTA = `quiet-body-lg`; nav = `quiet-body-sm`; prose = `quiet-body` |

## When NOT to use type tokens here

- **Don't go below 12px.** `quiet-caption` is the floor; no 10–11px labels.
- **Don't use `quiet-caption` for figure captions.** Captions are `quiet-body-sm` (14). Caption is the © line and skip link only.
- **Don't create a `quiet-button` / link-size token.** Links take the size of their context (the brand guide's Button token was dropped, § 5 #9).
- **Don't use legacy `text-[15px] leading-[1.85]` paragraphs.** Prose is `quiet-body` (17/1.47).
- **Don't uppercase or letter-space nav links, labels, or meta.** Sentence case, token tracking only.
- **Don't use the brand guide's 21px Body Large (+0.011em) or H5 for testimonial names.** Quotes are `quiet-body`; names are the 14/600 recipe.
- **Don't bold with 700 or use `font-medium`.** 600 only.

## Pairing notes (light)

- Tile: `quiet-h1` title → `quiet-body-lg` summary → optional `quiet-body-sm` meta (ink-secondary) → `quiet-body-lg` CTA link.
- Testimonial: `quiet-body` quote → attribution recipe pair.
- MetaBlock: `quiet-body-sm` label over `quiet-body` value.
- Footer: `quiet-body-lg` email → `quiet-body-sm` Resume/LinkedIn → `quiet-caption` ©.
- Nav: `quiet-body` 600 logo + `quiet-body-sm` links.

## Quick reference — common slots

- Paragraph / Prose / testimonial quote → `quiet-body`
- Tile summary, tile CTA, footer email, SectionHeading intro → `quiet-body-lg`
- Nav link, breadcrumb, caption, meta label, attribution, footer links, BeforeAfter labels → `quiet-body-sm`
- © line, skip link → `quiet-caption`
