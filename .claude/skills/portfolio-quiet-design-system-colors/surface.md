# Portfolio "Quiet" colors — surface axis

Backgrounds and fills: the page canvas, alternate bands, image plates, the testimonials band and its cards, the nav blur layer, the mobile-menu overlay, and the skip-link fill. About 95% of every page is `canvas` or `canvas-alt`. Color comes from the screenshots, not from surfaces.

## Tokens

| Alias (CSS var → utility) | Primitive | Value | Role |
|---|---|---|---|
| `--color-quiet-canvas` → `bg-quiet-canvas` | `--quiet-p-white` | `#ffffff` | Page background. Default for every section. Homepage tile 2 (Benefits) band. Testimonial cards (on the canvas-alt testimonials band). Mobile-menu overlay (opaque). BeforeAfter divider fill and handle. |
| `--color-quiet-canvas-alt` → `bg-quiet-canvas-alt` | `--quiet-p-gray-50` | `#f5f5f7` | Alternate band (homepage tile 1 Hiring, and the Testimonials band), Figure `plate` behind white screenshots. Inside a case study the Highlight band is `study-tint`, not canvas-alt (below). |
| `--color-quiet-chrome` (via `@utility quiet-chrome` only) | `--quiet-p-white-80` | `rgb(255 255 255 / 0.8)` | Nav blur layer. **Only** on the `aria-hidden` child layer inside the fixed `<header>`. |
| `--color-quiet-accent` → `bg-quiet-accent` | `--quiet-p-blue-600` | `#0066cc` | **Only use in v1: the skip link fill.** There is no Button. |
| `--color-quiet-ink` → `bg-quiet-ink` | `--quiet-p-gray-950` | `#1d1d1f` | Fill only for the three mobile-menu bars (they're glyphs drawn as fills). Not a surface. |
| *(Iteration 2, approved 2026-11-24)* `--color-quiet-study-tint` → `bg-quiet-study-tint` | scope var `--quiet-study-tint` | Hiring `#e8f3fa` · Benefits `#edf5e7` · neutral fallback `#f5f5f7` | **The Highlight band of a case study only** (one per page). It replaces `canvas-alt` there. See [`study-accent.md`](./study-accent.md) |

> **Iteration 2:** on case studies the Highlight band moves from `canvas-alt` to `study-tint`. `canvas-alt` remains for Figure plates and the homepage bands. **Tint never touches canvas-alt** (1.03:1), so no plates go inside the tint band.

### Utility-internal primitives (never bind in components)

| Primitive | Value | Where |
|---|---|---|
| `--quiet-p-white-92` | `rgb(255 255 255 / 0.92)` | `quiet-chrome` fallback background inside `@supports not (backdrop-filter: blur(1px))` |
| `--quiet-p-black-6` | `rgb(0 0 0 / 0.06)` | `quiet-chrome` bottom edge (see `border.md`) |

### The chrome utility (one surface, one place)

```css
@utility quiet-chrome {
  background-color: var(--color-quiet-chrome);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  backdrop-filter: saturate(180%) blur(24px);
  border-bottom: 1px solid var(--quiet-p-black-6);
  @supports not (backdrop-filter: blur(1px)) {
    background-color: var(--quiet-p-white-92);
  }
}
```

Values are the sketch's (design-decisions § 5 #12, #13): 24px blur + 180% saturate, always-on 6% black edge, **no scroll listener** — chrome looks the same at rest and scrolled.

## Band order (homepage, fixed)

Intro `canvas` → Hiring tile `canvas-alt` → Benefits tile `canvas` → Testimonials **`canvas-alt` band with `canvas` (white) cards** → Footer `canvas` + hairline top.

*(project-spec § 4.3, 2026-11-23 — Flux tabled.)* With Flux tabled there are two tiles, and the last tile (Benefits) is `canvas`. The sketch's original testimonials treatment (`canvas-alt` band, white cards) returns, so no two same-surface bands touch. This supersedes the design-decisions § 4 / § 5 #26 flip (canvas band, canvas-alt cards), which existed only because a third, `canvas-alt` Flux tile sat directly above testimonials. **Rule: no two adjacent bands share a surface.** Re-run this order whenever a section is added or cut.

## When NOT to use surface tokens here

- **Don't put `backdrop-filter` (or `quiet-chrome`) on `<nav>` or `<header>`.** Child layer only. A filter on either creates a containing block that traps the fixed mobile overlay.
- **Don't use `quiet-chrome` anywhere except the nav blur layer.** The mobile-menu overlay is opaque `canvas`, no blur. The BeforeAfter handle is opaque `canvas`, not glass (glass over dark screenshots drops the icon's contrast).
- **Don't use `quiet-accent` as a section, card, tag, or button fill.** v1 has no Button; the skip link is its only use. If P3 makes the footer CTA a pill, `Button` and `quiet-accent-hover` return through the § 10 gate — don't pre-build them.
- **Don't tint, wash, or put opacity on the blue** (`bg-quiet-accent/10` etc.). Nothing is tinted. *(Iteration 2's study tint is a solid token on one band per case study, not opacity on an accent. The homepage stays untinted.)*
- **Don't add dark sections or alternate chapters dark/light.** Light only. The legacy `dark`/`dark-hero` alternation is retired.
- **Don't alternate case-study chapters mechanically** between `canvas` and `canvas-alt`. Case studies stay mostly `canvas`; `canvas-alt` appears as Figure plates; the one full band per page (the Highlight moment, project-spec § 4.3) is `study-tint`.
- **Don't put two same-surface bands next to each other** (two `canvas` or two `canvas-alt`). The boundary disappears. A hairline is decorative (1.51:1) and doesn't substitute for alternation.
- **Don't use gradients, glows, grain, orbs, shadows, or color washes over images.** The legacy 78%/86% flat wash on tiles is retired.
- **Don't invent a surface** (e.g. `bg-black/5` card, `bg-[rgba(255,255,255,0.04)]` legacy card). Use `canvas-alt`.

## Exhibit exception (Flux case study only) — not built, Flux tabled

> **Not built — Flux tabled 2026-11-23 (project-spec § 4.1, § 4.3).** No Exhibit ships and no redesigned page has a dark surface. The frozen legacy Flux page (live, unlisted, `noindex`) keeps its own `_panels.tsx` values and is out of the token-grep scope. The spec below is kept for if Flux is un-tabled.

The Flux `Exhibit` renders Flux's own palette (`#04131a` surface, etc.) as client specimens. Those values are scoped as `--exhibit-*` locals inside the Exhibit (`_panels.tsx`) and passed via the Exhibit's `surface` prop. They are **not** Quiet tokens and never leak out. Inside the exhibit, text re-points to `--exhibit-fg: #ffffff` (18.86:1) and `--exhibit-fg-muted: #99a1af` (7.25:1); legacy `#555` faint text (2.52:1) must be replaced. Keep the Exhibit on a `canvas` band, never two dark specimens back to back without prose between them.

## Quick reference — common slots

- Page / default section → `canvas`
- Homepage tile bands → `canvas-alt`, `canvas` (Hiring → Benefits; Flux tabled)
- Testimonials band → `canvas-alt`; testimonial card → `canvas` (white)
- Footer → `canvas` + hairline top (follows the `canvas-alt` testimonials band)
- Figure `plate` (white screenshot) → `canvas-alt`
- Nav blur layer → `quiet-chrome` utility on a child `<div>`
- Mobile-menu overlay → `canvas` (opaque)
- Skip link → `accent`
- Menu-button bars → `ink` fill
- BeforeAfter divider / handle → `canvas` fill (with ink outline, see `border.md`)
- Avatar placeholder / image placeholder → `canvas-alt`
