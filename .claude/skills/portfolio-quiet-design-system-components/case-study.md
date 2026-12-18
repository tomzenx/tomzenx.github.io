# Portfolio "Quiet" components — case study

Long-form pages: the two listed case studies (Hiring, Benefits; **Flux tabled 2026-11-23** — its legacy page stays frozen, unlisted, `noindex`), plus /about and 404 (which reuse PageHero, Prose, Figure, PointList). **PageHero, MetaBlock, SectionHeading, Prose, Figure, PointList, DetailList, StatList, Insight, BeforeAfter, Exhibit (not built — Flux tabled), CaseStudyPager.** Outline and prose type rules live in [portfolio-quiet-design-system-type/editorial.md](../portfolio-quiet-design-system-type/editorial.md).

Case-study pages stay mostly on canvas. Canvas-alt appears as Figure plates; the one full band per page, on the Highlight moment (project-spec § 4.3), is `study-tint`. Don't alternate chapters.

## Page frame

### PageHero (= CaseStudyHero)

- First block of every non-home page. **No Reveal on any part.**
- **Props:** `breadcrumb?: { label, href }[]` (current page appended), `eyebrow?`, `title` (`<h1>`), `lede?`, `meta?: MetaItem[]`, `image?: { src, alt, caption? }`.
- **Anatomy:** `<header class="px-quiet-gutter pt-quiet-page-top pb-quiet-section">` (page header inside `<main>`, not the banner) →
  1. `<nav aria-label="Breadcrumb">` in `max-w-quiet-wide`, start-aligned, `mb-12`; `<ol>` body-sm; ancestors link blue, `/` separators `aria-hidden` secondary, current page `aria-current="page"` secondary.
  2. Centered `max-w-quiet-headline`: eyebrow → `<h1 class="mt-2 text-balance">` (h1 style) → `<p class="mt-4">` (lede, secondary).
  3. `<MetaBlock layout="row">` in `mt-12 max-w-quiet-content`.
  4. `<Figure width="wide" priority>` in `mt-16`.

### MetaBlock

- Label/value facts (Role, Year, Process, Users, Scope, Platforms). `items: { label, value }[]` (≤6), `layout: "row" | "stack"`.
- `<dl>`; each item `<div>` → `<dt>` (body-sm, secondary) + `<dd class="mt-1">` (body, ink).
- `row`: `grid gap-x-8 gap-y-6 quiet-md:grid-cols-3 text-center` (6 items = 2×3). `stack`: one column, `gap-4`, start (inside DetailList).
- Hero Year/Role/Process **and** Overview Users/Scope/Platforms merge into one 6-item MetaBlock in PageHero.

### SectionHeading

- **Props:** `id` (required slug), `title`, `as?: "h2" | "h3"` (h2 → h2 style; h3 → h3 style), `eyebrow?`, `intro?`, `align?: "start" | "center"` (default start).
- `<Reveal as="div" class="mx-auto max-w-quiet-prose">` → `<hgroup>`: optional eyebrow `<p>` **before** the heading → heading `text-balance` → intro `<p class="mt-4">` (body-lg, secondary). Next block starts `mt-12`.
- No numerals, no rules, no italic words. Hover `#` anchors deferred.

### CaseStudyPager

- **Props:** `currentSlug`. Two studies (Hiring ↔ Benefits; Flux tabled), so the pager shows **one** link, "Next ›" to the other study — no "Previous", which would point to the same page (project-spec § 2.1). The two-column prev/next layout below applies only if a third study returns.
- `<nav aria-label="More case studies" class="mx-auto max-w-quiet-content border-t px-quiet-gutter py-quiet-section">` (hairline top) → `grid gap-8 quiet-md:grid-cols-2`. Each link is one `<a>` (`min-h-11`): "Previous"/"Next" label (body-sm, secondary, ‹ / › `aria-hidden` inline-block) + title (h4 style, link blue). Next is end-aligned at ≥735px. Below: centered TextLink `standalone` "View all work" → `/#work`.
- Hover underlines the title (instant). **No image, no Reveal.**

## Content blocks

### Prose

- `<div class="mx-auto max-w-quiet-prose [&>*+*]:mt-4">` body style, ink. Lists `list-disc ps-5 [&>li+li]:mt-2`, secondary markers. `<strong>` = 600. Links = TextLink `inline`. No italic. **No Reveal on paragraphs.**
- Legacy `Callout`s → a Prose `<ul>`; `danger` → `<strong>`.

### Figure (+ caption)

- **Props:** `src`, `alt` (required; `""` only with `decorative`), `caption?`, `width: "prose" | "content" | "wide"` (default wide), `ratio: "16/9" | "4/5"` (default **16/9**; 4/5 = /about portrait only), `plate?`, `priority?`.
- `<Reveal as="figure" class="mx-auto my-16 max-w-quiet-{width}">` → wrapper `overflow-hidden rounded-quiet-md` (+ `quiet-md:rounded-quiet-lg` unless `prose`). `plate` → wrapper becomes `p-6 quiet-md:p-12 rounded-quiet-lg` on canvas-alt so a white screenshot's edge reads. `<figcaption class="mt-3 max-w-quiet-prose">` (body-sm, secondary).
- `priority` (hero) → `preload`, no Reveal. No text over images, washes, or shadows.

### PointList

- Short sets of titled points: goals, constraints, approach, reflections, /about disciplines. (Flux process stages/pillars: tabled.)
- **Props:** `items: { eyebrow?, title, lede?, body?, meta? }[]`, `layout: "grid" | "stack"`, `ordered?` (`<ol>`, **no visible numerals**), `headingLevel?: "h3" | "h4"`.
- `<Reveal as="ul|ol" role="list" class="mx-auto max-w-quiet-content">`.
  - `grid`: `grid gap-x-8 gap-y-12 quiet-lg:grid-cols-3` (one column below 1069px).
  - `stack`: `max-w-quiet-prose`, items `border-t pt-6` (hairline), `gap-8`.
  - Item: eyebrow (PointList-eyebrow recipe) → title (h4 style) → lede (`mt-2`, body 600) → body (`mt-2`, body, secondary) → meta (`mt-4`, body-sm, secondary).
- **Icons off** (approved 2026-11-22). If ever restored: Lucide 24px, stroke 1.5, secondary ink, `aria-hidden`.

### DetailList

- Items of labeled parts: Situation / Decision / Outcome, Challenge / Response, **Before / After**.
- **Props:** `items: { title?, parts: { label, body }[] }[]`, `layout: "stack" | "grid"`, `partsLayout: "stack" | "columns"`.
- `<Reveal as="ul" role="list">`; each `<li>`: optional `<h3>` (h4 style) → `<dl>`: `<dt>` (part-label recipe) + `<dd class="mt-1">` (body).
  - `stack`: `max-w-quiet-prose`, `border-t pt-8` (hairline), `gap-12`. `grid`: `max-w-quiet-content quiet-lg:grid-cols-3 gap-8`. `columns`: `quiet-md:grid-cols-2 gap-8`; no "→".
- ImpactCard → `grid` with explicit "Before"/"After" labels — **no strikethrough**.

### StatList

- Real numbers only. `items: { value, label, note? }[]` (2–4).
- `<Reveal as="ul" role="list" class="mx-auto grid max-w-quiet-content grid-cols-2 gap-x-8 gap-y-10">` + `quiet-lg:grid-cols-3|4`. Item: value (stat-numeral recipe) → `<p class="mt-1">` label (body) → optional `<p class="mt-2">` note (body-sm, secondary). No boxes, rules, or top lines.
- **Iteration 2:** the value color is `text-quiet-study-vivid` (ink outside a study scope).

### NumberHook (Iteration 2, approved 2026-11-24; DD § 3.24)

- **One per case study, at most.** A full-viewport statement built from **approved facts only**. It goes between the Key decisions and Highlight `<section>`s, on canvas. Server component. CSS scroll-driven (no JS).
- **`count`** (Benefits): `value` (real text in SSR, e.g. "11"), `from?` (0), `context` ("of 96"), `eyebrow?`, `caption`, `grid?: { total, filled }` (dev assert `filled === value`).
  - The numeral is `quiet-numeral` + `study-vivid`. The context ("of 96") is `quiet-h2` ink, set off by `ps-3` after the numeral. The aria-hidden odometer overlays the real text, and its digits are CSS `content`, never DOM text.
  - The 12 × 8 dot grid is `aria-hidden`: hairline dots, with the filled ones in `study-accent`.
- **`timeline`** (Hiring): `start {eyebrow, line}` · `middle {label}` · `end {eyebrow, line}` as an `<ol>`. Lines are `quiet-h1`, and **both line A and line B are ink** (`text-quiet-ink`; Tommy 2026-11-24, brand B6). The eyebrows are `study-accent`. The rule fill uses `study-vivid` and scales on X from the left. No digits, no clock.
- **Pinned** 50svh at `min-height: 35em` (560px at the default 16px; em so a larger user font size skips the pin, WCAG 1.4.4). All motion finishes by `contain 75%`, and the last 25% is a hold. Static (reduced motion and engines without scroll timelines; JS on/off doesn't matter, it's CSS) = a normal `py-quiet-section` block in the end state.
- **Never:** above the fold, wrapped in Reveal, inside the tint band, more than one per page, counting past the approved value.

### PinnedFigure (Iteration 2, approved 2026-11-24; DD § 3.25)

- **Purpose:** a screenshot holds the screen and moves to show the detail the chapter just described. Allowed once per case study; it counts against the ≤2 image-moment budget, and BeforeAfter counts too.
- **Props:** `src`, `alt` (required), `caption?`, `width`, `height` (intrinsic), `effect: { type: "pan" } | { type: "zoom", scale ≤ 1.25, origin: [x%, y%] }`, `plate?`, `className?`.
- 16:9 frame (`aspect-video`). Image corners live in InsetToBleed's clip (`--q-inset-r`): unplated 18px at ≥735, 12px below; **plated 12px (`radius-quiet-md`) at every width**, inside the 18px plate. Frame and caption share one `.quiet-pin-frame` wrapper, so the caption starts at the frame's (or plate's) left edge.
  - **Pan:** the media's base transform is the end (`translateY(-(1 - (9/16)/(h/w)) × 100%)`).
  - **Zoom:** `scale(n)` at `transform-origin` = the detail.
- **Margins:** default `my-16` (the figure rhythm). The last child of a chapter takes `className="mb-0"` from the page (DD § 3.25), so the pin doesn't add a 64px gap to the runway budget.
- **Pins only at ≥1069 × 700** (gate in em: `66.8125em × 43.75em`), for 50svh. The frame is capped to fit the viewport. Below that: the static end frame inside `InsetToBleed bleed="none"`. Static (reduced motion and engines without scroll timelines; JS on/off doesn't matter, it's CSS): the end frame.
- **Never:** above the fold, wrapped in Reveal, inside the tint band, with a decorative image, or with focusables inside.

### InsetToBleed (Iteration 2, approved 2026-11-24; DD § 3.23; lives in `ui/`)

- A wrapper that opens an image from an inset to its frame (`clip-path: inset()` scrub, `entry 10% → cover 55%`). `bleed?: "small" | "none"`. **No focusables inside** (the clip would cut the ring). Used by CaseStudyTile and by PinnedFigure below its pin threshold.

### Insight

- One sentence of judgement as a chapter break; replaces retired `ParallaxImage`.
- `<Reveal as="p" class="mx-auto max-w-quiet-headline px-quiet-gutter py-quiet-section text-balance">` (h3 style, ink). A paragraph — not a heading, not a blockquote.
- **Copy must be lifted from existing case-study copy.** If none fits, use a static wide Figure on a canvas-alt band and flag the gap.

### BeforeAfter

- **Props:** `beforeSrc`, `afterSrc`, `beforeLabel`, `afterLabel`, `alt`, `caption?`.
- `<Reveal as="figure" class="mx-auto my-16 max-w-quiet-wide">` →
  - Label row **above** the frame: `mb-3 flex justify-between` body-sm secondary. Always visible, never on the image.
  - Frame: `relative aspect-video overflow-hidden rounded-quiet-md quiet-md:rounded-quiet-lg touch-pan-y cursor-col-resize` (16:9).
  - Divider `w-0.5` canvas fill + 1px ink outline. Handle `size-11` circle, `rounded-quiet-full`, opaque canvas, 1px ink ring, `ChevronsLeftRight` 20px stroke 1.5 ink `aria-hidden`. Not glass.
  - `<figcaption>` per Figure.
- **A11y:** `role="slider"`, `tabIndex=0`, Arrows ±2%, PageUp/Down ±10%, Home/End, `aria-label="{alt}: comparison slider"`, `aria-valuetext="{n}% {beforeLabel}"`, `touch-action: pan-y`. No tween on drag/keys. No `preload`/`priority` (below the fold).

### Exhibit (Flux BrandShowcase frame) — not built, Flux tabled

> **Not built — Flux tabled 2026-11-23** (project-spec § 4.1, § 6 row 10). No builder implements Exhibit and no redesigned page has a dark mass. The frozen legacy Flux page keeps its own `_panels.tsx`. Spec kept below for if Flux is un-tabled.

- Would be the one intentional dark mass on the site — a client's live brand system shown as a specimen.
- **Props:** `surface` (client hex, e.g. `#04131a`), `caption`, `fontClassName?` (Manrope / Geist Mono scoped here), `children`.
- `<Reveal as="figure" class="mx-auto my-16 max-w-quiet-wide">` → `<div class="rounded-quiet-lg p-6 quiet-md:p-10 quiet-lg:p-14" style={{ background: surface }}>` → children → `<figcaption>` **on canvas, below the panel**.
- Inside: specimens keep Flux values; legacy tokens re-point to `--exhibit-*` locals (see [portfolio-quiet-design-system-colors/surface.md](../portfolio-quiet-design-system-colors/surface.md) → Exhibit exception). Labels sentence case, no tracking.
- `PlateHeader` → SectionHeading `as="h3"` **outside** the panel. `PlateRule` retires; white space separates plates. WIP `MdSpecSheet` line-number rail is `aria-hidden`. Which content ships is **P1**.

## When NOT to use components here

- **Don't Reveal PageHero, Prose paragraphs, or the pager.**
- **Don't crop case-study images off 16:9** (4:5 is the /about portrait only). Don't overlay text, labels, washes, or shadows on images.
- **Don't reintroduce retired shapes:** `StatCard` boxes, `Callout`, `IconCard`/`GoalCard`/`ConstraintCard`, `SectionLabel`, `ParallaxImage`, `NextCaseStudy` image card, gold rules, italic outcomes, strikethrough before-values, numbered pipeline arrows.
- **Don't use parallax anywhere** — *amendment § 5 #24 overrules the brand guide's "≤8% parallax allowed"*. Insight or a static Figure replaces it. *(Iteration 2: a PinnedFigure pan inside a pinned frame isn't parallax, and it's the only allowed scrubbed image motion besides InsetToBleed.)*
- **Don't put BeforeAfter labels on the image** or toggle their opacity. Don't make the handle glass.
- **Don't build Exhibit in this phase** (Flux tabled). If it returns: **don't let Exhibit colors or fonts leak** outside the panel, put its caption inside the dark panel, or place two dark specimens back to back without prose between.
- **Don't invent stats, captions, or Insight sentences.** Flag gaps.
- **Don't put a start-aligned SectionHeading over a 980 grid without its intro.**
- **Don't put the Exhibit on a canvas-alt band** (if un-tabled).

## Quick reference — common slots

- Page top → PageHero (breadcrumb, h1, lede, MetaBlock, wide 16:9 hero Figure)
- Chapter start → SectionHeading (`id` required)
- Running copy / bullet list → Prose
- Screenshot → Figure (wide 16:9; `plate` for white screenshots)
- Goals / constraints / reflections / disciplines → PointList
- Decision stories / platform rows / impact before-after → DetailList
- Real numbers → StatList
- One fact, full screen, before the Highlight → NumberHook (Iteration 2; ≤1 per page)
- A screenshot that needs to *show* a chapter's point in a long text run → PinnedFigure (Iteration 2; ≤1 per page)
- Highlight band → `bg-quiet-study-tint` inside the page's `data-study` scope (Iteration 2)
- Former parallax break → Insight (lifted sentence) or static Figure
- Old vs new screen → BeforeAfter
- Flux brand specimens → Exhibit (not built — Flux tabled)
- End of case study → CaseStudyPager
