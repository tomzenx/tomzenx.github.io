# Portfolio "Quiet" type — editorial axis

**Scoped to case-study and /about long-form surfaces, not general h2 vocabulary.** This axis adds no tokens. It defines how marketing and interface styles compose on a reading page: the outline, prose, chapter breaks, captions, and measure. On the homepage, use `marketing.md` + `interface.md` directly.

## Outline (case study)

| Element | Style | Notes |
|---|---|---|
| `<h1>` (PageHero) | `quiet-h1` | One per page. Sentence case, `text-balance`. |
| `<h2>` chapter (SectionHeading) | `quiet-h2` | `id` required (slug). Optional eyebrow **before** the heading when the h2 doesn't name the topic (e.g. eyebrow "Impact" over "What it moved."). |
| `<h3>` sub-section (SectionHeading `as="h3"`; Exhibit plate heads — not built, Flux tabled) | `quiet-h3` | |
| `<h3>`/`<h4>` list item titles (PointList, DetailList) | `quiet-h4` | `headingLevel` follows the outline, style stays h4 |
| Insight | `quiet-h3` on a `<p>` | Not a heading, not a blockquote — not in the outline |

No skipped levels. The homepage outline is different (`h1` intro → `h2` sr-only "Selected work", testimonials, footer → `h3` tiles); don't transplant it here.

## Prose rules

- **Style:** `quiet-body`, ink, `[&>*+*]:mt-4`. No `ink-secondary` paragraphs.
- **Measure:** ≤ `quiet-prose` (692px ≈ 70ch at 17px). SectionHeading and captions share the prose measure.
- **Emphasis:** `<strong>` = 600. **No italic** — not for emphasis, not for quotes, not for outcomes.
- **Lists:** `list-disc ps-5`, markers ink-secondary, `[&>li+li]:mt-2`. Legacy `Callout` blocks become a Prose `<ul>`; the legacy `danger` callout becomes `<strong>` (emphasis by weight, not color).
- **Links:** TextLink `inline` — always underlined (see [portfolio-quiet-design-system-colors/text.md](../portfolio-quiet-design-system-colors/text.md)).
- **Numbers:** real ones only (voice rule). Never invent a stat to fill a StatList.
- **No reveal on paragraphs** (see [portfolio-quiet-design-system-components/motion.md](../portfolio-quiet-design-system-components/motion.md)).

## Chapter break: Insight

One sentence of judgement in `quiet-h3`, ink, `text-balance`, centered in `quiet-headline` (820). It replaces the retired parallax image breaks. **The sentence must be lifted from existing case-study copy** — if none fits, use a static wide Figure instead and flag the gap. Don't write filler.

## Captions

`quiet-body-sm`, ink-secondary, prose measure, `mt-3` under the figure. One sentence: what the reader sees and why. Source from existing copy; flag where none exists.

## Alignment

Headers are centered (PageHero). Long-form content is start-aligned (Prose, SectionHeading, lists). Prose (692) and grids (980) have different left edges — that's intended breakout, but don't place a start-aligned SectionHeading directly above a 980 grid **without its intro paragraph**, or the offset reads as a mistake.

## When NOT to use these rules

- **Don't use `quiet-h2` for homepage section heads.** Those are `quiet-h3` style on `<h2>` (testimonials).
- **Don't number chapters or add rules/ornaments** ("01 — Goals", flanking gold rules, `SectionLabel`).
- **Don't italicize** outcomes, pull quotes, or emphasis words.
- **Don't use strikethrough for "before" values** — use explicit "Before" / "After" part labels (DetailList); `line-through` isn't announced.
- **Don't exceed the prose measure** for running text, and don't run prose at body-lg.
- **Don't apply editorial rules to the Exhibit's internals** (not built — Flux tabled; applies if it returns). Specimens keep Flux type (Manrope / Geist Mono); only the framing (SectionHeading h3 above, caption below) is Quiet.

## Quick reference — case-study page top to bottom

1. Breadcrumb `quiet-body-sm` → eyebrow (recipe) → `quiet-h1` → `quiet-lede` ink-secondary
2. MetaBlock: `quiet-body-sm` labels / `quiet-body` values
3. Chapter: eyebrow? → `quiet-h2` → `quiet-body-lg` intro ink-secondary → Prose `quiet-body`
4. Lists: `quiet-h4` titles, `quiet-body` bodies (ink-secondary in PointList), `quiet-body-sm` meta
5. Insight `quiet-h3` between chapters
6. Figure caption `quiet-body-sm` ink-secondary
7. Pager: `quiet-body-sm` label → `quiet-h4` title (link)
