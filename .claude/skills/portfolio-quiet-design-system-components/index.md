# Portfolio "Quiet" components — index

The homepage: **Intro, WorkIndex + CaseStudyTile, Testimonial (+ grid).** Band order and surfaces are fixed (see [portfolio-quiet-design-system-colors/surface.md](../portfolio-quiet-design-system-colors/surface.md) → Band order).

## Intro

- **Anatomy:** `<section class="px-quiet-gutter pt-quiet-page-top pb-quiet-section text-center">` on canvas → `<div class="mx-auto max-w-quiet-content">` →
  ```html
  <h1>
    <span class="block">Tommy Truong</span>          <!-- intro-name recipe (body-lg 600) -->
    <span class="sr-only">, </span>
    <span class="mt-3 block">Product Designer.</span> <!-- display style -->
  </h1>
  <p class="mt-4">Currently at Cisco Systems.</p>   <!-- lede style, secondary ink -->
  ```
- **Copy is exact** (brief). Don't paraphrase or add a line.
- **Props:** `cta?: { href, label }` — **default off.** The sketch's "More about me ›" is **off** (approved 2026-11-22; it duplicates nav About).
- **No Reveal** (first viewport, LCP). No word reveal, grain, orbs, tenure eyebrow, gold buttons, scroll indicator.

## WorkIndex + CaseStudyTile

- **WorkIndex:** `<section id="work" aria-labelledby="work-heading" class="scroll-mt-quiet-nav">` + `<h2 id="work-heading" class="sr-only">Selected work</h2>` + 2 tiles in order **Hiring → Benefits** (*amendment § 5 #27*, not the sketch's Flux-first; **Flux tabled 2026-11-23** — no Flux tile, project-spec § 2.1), surfaces canvas-alt, canvas (project-spec § 4.3).
- **Tile props:** `eyebrow`, `title`, `summary`, `meta?`, `href`, `image: { src, alt }` (1920×1080), `surface: "canvas" | "canvas-alt"`, `priority?` (tile 1).
- **Anatomy:** `<Reveal as="article" class="group relative px-quiet-gutter pt-quiet-section pb-10 quiet-md:pb-16 text-center">` with the tile's surface →
  - text group `mx-auto max-w-quiet-headline`: eyebrow (recipe) → `<h3 class="mt-2 text-balance">` (h1 style) → `<p class="mt-3">` summary (body-lg) → optional `<p class="mt-2">` meta (body-sm, secondary) → TextLink `standalone` + chevron, `mt-5`, body-lg, "View case study" + `<span class="sr-only">: {title}</span>`, with **`after:absolute after:inset-0`** — the whole tile is **one link**.
  - image `mx-auto mt-12 max-w-quiet-wide overflow-hidden rounded-quiet-md quiet-md:rounded-quiet-lg` → `next/image` **16:9**, `sizes="(min-width: 1148px) 1100px, 100vw"`, real `alt`.
- **States:** hover anywhere → CTA underlines (`group-hover:underline`) + image `motion-safe:group-hover:scale-102` (`transition-transform duration-600 ease-quiet-out`). Focus-visible → ring on the CTA; `group-focus-within` underlines it. Reduced motion: no scale.
- **Tile 1:** `priority` → `preload`, **no Reveal** (above the fold, LCP). Tile 2 reveals as a whole `<article>`.
- **Iteration 2 (approved by Tommy 2026-11-24, DD § 3.8 amendment):**
  - New prop **`study: "hiring" | "benefits"`** → `data-study` on the `<article>` (the study-accent scope). The eyebrow takes `text-quiet-study-accent` (Hiring `#005b7f` on canvas-alt 6.88, Benefits `#38731d` on canvas 5.77). Tommy chose accent eyebrows over brand B1's neutral option. The CTA stays link blue and the title stays ink.
  - **No Reveal on either tile.** `priority` affects the image only.
  - The image wrapper becomes **`<InsetToBleed bleed="small">`** (moment M1, [motion.md](./motion.md) → Product moments). At ≤734px it breaks out of the gutter and ends edge-to-edge with square corners. At ≥735px it ends on the 1100 frame, radius 18. The radius lives in the clip, not in `rounded-*`. The hover `scale-102` stays on the `<img>`.
- **Data contract** (`lib/data.ts`): `eyebrow`, `summary` added; `titleAccent`, `cta` removed; `num`, `category` kept only for the frozen `next-case-study.tsx` (never read on Quiet surfaces). Copy from data only.

| Property | Binds to |
|---|---|
| Band surface | canvas / canvas-alt → [colors/surface.md](../portfolio-quiet-design-system-colors/surface.md) |
| Eyebrow | eyebrow recipe → [type/marketing.md](../portfolio-quiet-design-system-type/marketing.md); color `study-accent` → [colors/study-accent.md](../portfolio-quiet-design-system-colors/study-accent.md) (Iteration 2) |
| Title | h1 style → [type/marketing.md](../portfolio-quiet-design-system-type/marketing.md) |
| Summary, CTA | body-lg → [type/interface.md](../portfolio-quiet-design-system-type/interface.md); CTA link blue → [colors/text.md](../portfolio-quiet-design-system-colors/text.md) |

## Testimonial (+ grid)

- **Section:** `<section aria-labelledby class="px-quiet-gutter py-quiet-section">` on **canvas-alt** → `<h2 class="text-center">` (h3 style; "In their words" is placeholder) → `<ul role="list" class="mx-auto mt-12 grid max-w-quiet-wide gap-6 quiet-lg:grid-cols-3">`.
- **Item:** `<li><Reveal as="figure" delay={i*0.08} class="flex h-full flex-col rounded-quiet-lg p-8">` on **canvas** (white) → `<blockquote class="flex-1">“…”</blockquote>` (body, ink) → `<figcaption class="mt-8 flex items-center gap-3">` with optional 40px avatar (`rounded-quiet-full`, `alt=""`) + attribution recipe pair.
- **Props:** `quote: string` (fragments joined, `strong` dropped), `name`, `role`, `avatar?`. Which voices ship is P2.
- **Not interactive** — no hover. Reveal staggers ≤3.
- *(project-spec § 4.3, 2026-11-23 — Flux tabled; supersedes DD § 4 / § 5 #26 flip:)* the sketch's **canvas-alt band with white cards** is back. The flip to canvas band + canvas-alt cards only existed to keep testimonials from merging with a canvas-alt Flux tile; with two tiles the band above is Benefits on canvas.

## When NOT to use components here

- **Don't Reveal the Intro or tile 1.**
- **Don't put two links in a tile** (the sketch's `aria-hidden` duplicate image link is gone) or **two reveals in a tile.** One stretched link, one reveal, and the stretched link lives **inside** the revealed element (a transformed ancestor re-scopes `absolute` children).
- **Don't crop tile images off 16:9**, wash them, overlay text, or add shadows.
- **Don't scale tile images past 1.02** or animate them without `motion-safe:`.
- **Don't add a visible "Selected work" heading**, a client-logo wall (Clients section is retired), a grid of tiles, or a featured/hero tile treatment.
- **Don't put two adjacent bands on the same surface** (Intro canvas → Hiring canvas-alt → Benefits canvas → Testimonials canvas-alt → Footer canvas). If a tile is added or cut, re-run the order in [colors/surface.md](../portfolio-quiet-design-system-colors/surface.md) → Band order before choosing the testimonials surface.
- **Don't add serif quote marks, gold hover rules, or hover lifts to testimonial cards.**
- **Don't invent or paraphrase the intro copy.**

## Quick reference — common slots

- Homepage first block → Intro (no Reveal)
- Each case study on the homepage → CaseStudyTile (band, text above 16:9 image)
- Quotes → Testimonial grid (3 columns at ≥1069px)
- Homepage `#work` anchor → WorkIndex section
