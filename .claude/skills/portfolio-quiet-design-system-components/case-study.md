# Portfolio "Quiet" components — case study

Long-form pages: the two listed case studies (Hiring, Benefits; **Flux tabled 2026-11-23** — its legacy page stays frozen, unlisted, `noindex`), plus /about and 404 (which reuse PageHero, Prose, Figure, PointList). **PageHero, MetaBlock, SectionHeading, Prose, Figure, PointList, DetailList, StatList, Insight, BeforeAfter, Exhibit (not built — Flux tabled), CaseStudyPager.** Outline and prose type rules live in [portfolio-quiet-design-system-type/editorial.md](../portfolio-quiet-design-system-type/editorial.md).

Case-study pages stay mostly on canvas. Canvas-alt appears as Figure plates and one full band per page, on the Highlight moment (project-spec § 4.3). Don't alternate chapters.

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
- **Icons off in v1** (pending Tommy; recommend off). If restored: Lucide 24px, stroke 1.5, secondary ink, `aria-hidden`.

### DetailList

- Items of labeled parts: Situation / Decision / Outcome, Challenge / Response, **Before / After**.
- **Props:** `items: { title?, parts: { label, body }[] }[]`, `layout: "stack" | "grid"`, `partsLayout: "stack" | "columns"`.
- `<Reveal as="ul" role="list">`; each `<li>`: optional `<h3>` (h4 style) → `<dl>`: `<dt>` (part-label recipe) + `<dd class="mt-1">` (body).
  - `stack`: `max-w-quiet-prose`, `border-t pt-8` (hairline), `gap-12`. `grid`: `max-w-quiet-content quiet-lg:grid-cols-3 gap-8`. `columns`: `quiet-md:grid-cols-2 gap-8`; no "→".
- ImpactCard → `grid` with explicit "Before"/"After" labels — **no strikethrough**.

### StatList

- Real numbers only. `items: { value, label, note? }[]` (2–4).
- `<Reveal as="ul" role="list" class="mx-auto grid max-w-quiet-content grid-cols-2 gap-x-8 gap-y-10">` + `quiet-lg:grid-cols-3|4`. Item: value (stat-numeral recipe) → `<p class="mt-1">` label (body) → optional `<p class="mt-2">` note (body-sm, secondary). No boxes, rules, or top lines.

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
- **Don't use parallax anywhere** — *amendment § 5 #24 overrules the brand guide's "≤8% parallax allowed"*. Insight or a static Figure replaces it.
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
- Former parallax break → Insight (lifted sentence) or static Figure
- Old vs new screen → BeforeAfter
- Flux brand specimens → Exhibit (not built — Flux tabled)
- End of case study → CaseStudyPager
