# Portfolio "Quiet" colors — text axis (+ icons)

All text colors — headings, body, captions, eyebrows, meta labels, attributions, links, link hover, inverse text — and **all icons and glyphs**. Icons are merged into this axis because Quiet has no `icon-*` aliases: every icon uses `currentColor` and inherits a text alias (DS template § 3, the gate in action).

## Tokens

| Alias (CSS var → utility) | Primitive | Value | Role |
|---|---|---|---|
| `--color-quiet-ink` → `text-quiet-ink` | `--quiet-p-gray-950` | `#1d1d1f` | Headings, body, prose, nav text (all of it), stat numerals, testimonial quotes, attribution names. The default. |
| `--color-quiet-ink-secondary` → `text-quiet-ink-secondary` | `--quiet-p-gray-600` | **`#636366`** *(approved 2026-11-22)* | Captions, eyebrows outside a study scope (and the PageHero eyebrow), meta labels (`<dt>`), attributions (role), ledes, SectionHeading intros, breadcrumb current page + separators, © line, list markers, `quiet` link rest state. |
| `--color-quiet-ink-inverse` → `text-quiet-ink-inverse` | `--quiet-p-white` | `#ffffff` | **Only on `quiet-accent`** — i.e. the skip link label. |
| `--color-quiet-link` → `text-quiet-link`, `decoration-quiet-link` | `--quiet-p-blue-600` | `#0066cc` | Every link that isn't nav/quiet: prose inline links, standalone links (tile CTA, footer email, "View all work", 404), breadcrumb ancestors, pager titles, mobile-menu "Contact". |
| `--color-quiet-link-hover` → `hover:text-quiet-link-hover` | `--quiet-p-blue-700` | `#0055b3` | Hover/active **state** of the same blue. Not a second accent. |
| *(visited)* | = `quiet-link` | `#0066cc` | Visited looks the same as unvisited (approved 2026-11-22). |
| *(Iteration 2, approved 2026-11-24)* `--color-quiet-study-accent` → `text-quiet-study-accent` | scope var | Hiring `#005b7f` · Benefits `#38731d` · neutral fallback `#636366` | SectionHeading eyebrows; NumberHook eyebrows; homepage tile eyebrows (Tommy 2026-11-24). **Never a link, and never a NumberHook line** (timeline lines A and B are `ink`, Tommy 2026-11-24). See [`study-accent.md`](./study-accent.md) |
| *(Iteration 2, approved 2026-11-24)* `--color-quiet-study-vivid` → `text-quiet-study-vivid` | scope var | Hiring `#0386b5` · Benefits `#4c8b2b` · neutral fallback `#1d1d1f` | **Text ≥24px only, no bold exception, never inside the tint band:** NumberHook numeral, StatList values in a study |

## Rules

- **Hierarchy is ink ↔ ink-secondary plus size and weight.** There is no tertiary gray (it would fail AA on canvas-alt or be indistinguishable).
- **Inline links in prose are always underlined** (`underline decoration-1 underline-offset-4`). Link vs ink is 3.02:1; link vs ink-secondary is 1.08:1. Never mark a link with color alone, and never put a bare blue link inside `ink-secondary` text.
- **Nav text is ink only.** *(Amendment, design-decisions § 5 #14.)* Logo, Work, About, Resume, Contact — all `quiet-ink`, including Contact (the sketch's blue Contact is 3.47:1 on worst-case chrome). No `ink-secondary` on chrome (3.73:1).
- **The mobile-menu overlay is opaque canvas**, so Contact *may* use `quiet-link` there (5.57:1). Work / About / Resume stay ink.
- **`ink-inverse` only sits on `accent`.** No white text on images, on canvas-alt, or anywhere else.
- **Small secondary text on canvas-alt** (14px plate captions; testimonial attributions now sit on white `canvas` cards at 5.99:1, project-spec § 4.3) depends on `#636366` (5.50:1), approved 2026-11-22.

## Icons (merged section)

Icons have no aliases. They take `currentColor` from a text alias:

| Icon / glyph | Color | Notes |
|---|---|---|
| Link chevron "›" (standalone links) | inherits the link → `quiet-link` / `quiet-link-hover` | `<span aria-hidden class="inline-block ps-1">›</span>` — `inline-block` keeps the underline off the chevron |
| Pager "‹" / "›" | inherits its label → `quiet-ink-secondary` | `aria-hidden`, inline-block |
| Mobile-menu bars | `quiet-ink` as a **fill** (`bg-quiet-ink`) | 22×1.5px, morph to X |
| BeforeAfter handle `ChevronsLeftRight` (Lucide) | `quiet-ink` | 20px, stroke 1.5, `aria-hidden`, on opaque canvas handle |
| PointList icons | **Off** (approved 2026-11-22) | If restored: Lucide 24px, stroke 1.5, `quiet-ink-secondary` (5.50:1 on canvas-alt, above 3:1 non-text), `aria-hidden` |

No icon uses a hue other than ink, ink-secondary, or link. No icon on a filled accent in v1 (the DS template's `icon-inverse` role has no slot).

## When NOT to use text tokens here

- **Don't color nav links blue or gray.** Ink only (amendment). This includes "Contact" and `aria-current` state (show current with a persistent underline, not color).
- **Don't use color as the only link cue in running text.** Underline inline links. `standalone` links are allowed un-underlined at rest only because they stand alone (tile CTA, footer email), not inside sentences.
- **Don't use `quiet-link` for emphasis, headings, eyebrows, or decorative spans.** Blue means "actionable". The legacy italic-gold emphasis word has no Quiet equivalent — restructure the sentence or use 600 weight in ink.
- **Don't use a visited purple** (approved 2026-11-22: visited = same blue).
- **Don't use `ink-inverse` (`#ffffff`) off the accent fill.**
- **Don't use `ink-secondary` for body paragraphs in Prose.** Prose is ink. Secondary is for supporting copy: captions, ledes, intros, meta, attributions, PointList bodies.
- **Don't use a third gray, opacity on ink (`text-quiet-ink/70`), or a literal hex.**
- **Don't use `quiet-link` for `quiet`-variant footer links.** Those rest in `ink-secondary` and hover to `ink` + underline.
- **Don't carry legacy text tokens into the Exhibit** (not built — Flux tabled; applies if it returns) (`text-text-faint` `#555` fails at 2.52:1 on `#04131a`). Re-point to `--exhibit-fg` / `--exhibit-fg-muted` (see `surface.md`).

## Quick reference — common slots

- H1–H4, display, body, Prose paragraphs → `ink`
- Intro "Currently at Cisco Systems.", PageHero lede, SectionHeading intro → `ink-secondary`
- Eyebrow (chapter label inside a study, homepage tile company) → `study-accent` (falls back to `ink-secondary` outside a scope); PageHero eyebrow → `ink-secondary`
- Figure caption, meta `<dt>`, PointList body/meta, StatList note → `ink-secondary`
- Meta `<dd>`, StatList label → `ink`; StatList value → `ink` (`study-vivid` inside a study scope)
- Testimonial quote → `ink`; name → `ink`; role → `ink-secondary`
- Nav logo + all nav links → `ink`
- Mobile-menu Work/About/Resume → `ink`; Contact → `link`
- Prose inline link → `link` + underline, hover `link-hover`
- Tile CTA "View case study ›", footer email, "View all work", 404 "Back to home ›" → `link`, hover underline + `link-hover`
- Footer Resume / LinkedIn (`quiet` variant) → `ink-secondary`, hover `ink` + underline
- Breadcrumb ancestors → `link`; separators `/` and current page → `ink-secondary`
- Pager "Previous"/"Next" label → `ink-secondary`; pager title → `link`
- © line → `ink-secondary`
- Skip link label → `ink-inverse` on `accent`
- Prose list markers → `ink-secondary`
- BeforeAfter labels (above the frame) → `ink-secondary`
