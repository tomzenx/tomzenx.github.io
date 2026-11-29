---
name: portfolio-quiet-design-system-colors
description: Use when generating, editing, or auditing any Portfolio "Quiet" UI (Tommy Truong's portfolio — homepage, case studies, /about, 404, nav, footer) to pick the correct color token. Enforces the three-axis split (surface / border / text, with icons merged into text because icons inherit text colors via currentColor) plus the Iteration 2 study-accent rule (one identity accent per case study via a `data-study` scope; approved 2026-11-24), the single-action-color rule (#0066cc for every link, focus ring, and skip link; #0055b3 is a hover shade, not a second accent), the `quiet-` code-token prefix, ink-only text on the translucent nav, always-underlined inline links, and the light-only canvas. Read the relevant axis file before applying any color.
---

# Portfolio "Quiet" design system — colors

Quiet is white space, black and gray type, **one blue** for action, one quiet identity accent per case study, and full-color product screenshots. The palette is tiny (11 site-wide aliases over the primitives in `design-decisions.md` § 1.9, plus 3 scoped `quiet-study-*` aliases in § 1.10), but the usage rules are strict, because the work is supposed to stay the main color on the page. **Don't pick a color from vibe.** Read the axis file, then bind the matching `quiet-*` alias.

## Axes

| Axis | Use when | File |
|---|---|---|
| Surface | Picking a background or fill: page canvas, alternate band (incl. the homepage testimonials band), image plate, testimonial card, nav blur layer, skip-link fill, mobile-menu overlay | [`surface.md`](./surface.md) |
| Border | Picking a divider, hairline, focus ring, chrome bottom edge, or outline | [`border.md`](./border.md) |
| Text (+ icons) | Picking a color for text — headings, body, captions, eyebrows, meta labels, links, link hover, inverse text — **and for any icon or glyph** (chevrons, menu bars, the BeforeAfter handle icon), since icons use `currentColor` and inherit the text aliases | [`text.md`](./text.md) |
| Study accent *(Iteration 2, approved 2026-11-24)* | Anything inside a case study or on its homepage tile that should carry the study's identity: chapter eyebrows, tile eyebrows, the Highlight band, NumberHook numerals, eyebrows, and graphics (never its sentences, which are ink), StatList values. Also **adding a 3rd study's accent** | [`study-accent.md`](./study-accent.md) |

A slot usually touches more than one axis. The skip link, for example, takes its fill from `surface.md`, its label from `text.md`, and its focus ring from `border.md`. Bind each property independently.

## Hard rules (apply across every axis)

1. **One action color: `#0066cc`.** It appears as `quiet-link`, `quiet-accent`, and `quiet-focus` (same primitive, three roles). `#0055b3` (`quiet-link-hover`) is a **hover/active shade of the same blue, not a second accent.** No secondary, success, warning, error, or info color exists. Adding one needs Tommy's approval and the simplification gate (`design-system-template.md` § 10). **Iteration 2 amendment (approved by Tommy 2026-11-24): "one action color (`#0066cc`) + one identity accent per case study."** Inside a `data-study` scope (the case study's `<main>` and its homepage tile `<article>`), one *identity* accent per case study is allowed for non-interactive emphasis only, through `quiet-study-*` aliases ([`study-accent.md`](./study-accent.md)). It never colors a link, the focus ring, or chrome.
2. **Bind through `quiet-*` aliases only.** Every Quiet color utility is `*-quiet-<role>` (`bg-quiet-canvas`, `text-quiet-ink`, `border-quiet-hairline`). Never a literal hex (`text-[#1d1d1f]`), never `bg-[rgba(…)]`, never a `--quiet-p-*` primitive in a component, never a legacy token (`gold*`, `cream*`, `dark*`, `text-primary`, `text-muted`, …). The `quiet-` prefix exists because legacy already owns the generic names during the side-by-side migration.
3. **Light only.** `color-scheme: light`. No `prefers-color-scheme: dark` styles, no dark sections, no dark/light chapter alternation. Redesigned pages have **no** dark mass: the Flux Exhibit (client specimens, not Quiet tokens) is not built — Flux tabled 2026-11-23 (see `surface.md` → Exhibit exception).
4. **Nav text is `quiet-ink` only.** *(Amendment, design-decisions § 5 #14 — overrules the sketch's blue "Contact".)* Worst-case chrome (80% white over black ≈ `#ccc`) drops `quiet-link` to 3.47:1 and `quiet-ink-secondary` to 3.73:1 — both fail. Ink holds at 10.48:1. No blue and no gray text in the nav.
5. **Inline links are always underlined.** `quiet-link` vs surrounding `quiet-ink` is 3.02:1 — it clears the 3:1 link-distinction rule by 0.02 — and vs `quiet-ink-secondary` it's 1.08:1. Color alone never marks a link in running text.
6. **`backdrop-filter` goes on a child layer, never on `<nav>` (or its wrapping `<header>`).** `quiet-chrome` is only applied through the `quiet-chrome` utility on an `aria-hidden` `<div class="quiet-chrome absolute inset-0 -z-10">` inside the fixed `<header>`, as a sibling of `<nav>`. `backdrop-filter`, `filter`, `transform`, `perspective`, `will-change: transform`, or `contain: layout|paint` on `<header>`/`<nav>` creates a containing block that traps the fixed mobile overlay (the 40px collapse bug).
7. **No decoration in color.** No gradients, glows, washes, tints of the blue, opacity on the blue, grain, or shadows. Depth comes from `canvas` vs `canvas-alt` and white space. *(Iteration 2: the only tint allowed is the study tint on a case study's single Highlight band, `bg-quiet-study-tint`. It's a solid token, never opacity on an accent.)*
8. **Focus ring is an outline, not a box-shadow.** `outline: 2px solid quiet-focus; outline-offset: 3px`, global, never overridden. The offset keeps the ring on canvas (never against ink, which would be 3.02:1). Outline survives `forced-colors: active`.

## Tommy decisions (approved 2026-11-22; build against these)

| Item | Approved value | Note |
|---|---|---|
| `quiet-ink-secondary` (`--quiet-p-gray-600`) | **`#636366`** — 5.99:1 canvas / 5.50:1 canvas-alt | Approved 2026-11-22. The `#6e6e73` fallback (5.07 / 4.66) is retired. |
| Visited links | **Same as unvisited (`#0066cc`)** — deliberate exception to the DS template's "visited required" rule | Approved 2026-11-22. A visited purple would add a second action color. |

## Contrast reference (WCAG 2.x sRGB, recomputed 2026-11-20)

| Pair | Ratio | Result |
|---|---|---|
| ink on canvas / canvas-alt | 16.83 / 15.46 | AAA |
| ink-secondary `#636366` on canvas / canvas-alt | 5.99 / 5.50 | AA |
| link on canvas / canvas-alt | 5.57 / 5.11 | AA |
| link-hover on canvas / canvas-alt | 7.12 / 6.54 | AA |
| ink-inverse on accent | 5.57 | AA |
| link vs surrounding ink | 3.02 | Underline required |
| ink / link / ink-secondary on chrome, worst case | 10.48 / 3.47 / 3.73 | Ink only |
| focus ring on canvas / canvas-alt / Flux `#04131a` (Exhibit not built — Flux tabled) | 5.57 / 5.11 / 3.39 | ≥3:1 non-text |
| *(Iteration 2)* focus ring on Hiring tint `#e8f3fa` / Benefits tint `#edf5e7` | 4.94 / 4.99 | ≥3:1 non-text. All study-accent pairings: [`study-accent.md`](./study-accent.md) |

The brand guide's canvas-alt ratios match this table (recomputed 2026-11-28; its earlier values were about 1% low from a luminance error, not rounding). No pass/fail changes. The a11y agent's measurement is final.

## Source of truth

- Token values + `@theme` block: [`design-decisions.md`](../../../../../../dashi/personal/projects/portfolio/docs/design-decisions.md) § 1.1, § 1.2, § 1.9 — **wins** over the brand guide wherever § 5 reconciled them
- Brand values, voice, imagery: [`brand-guide.md`](../../../../../../dashi/personal/projects/portfolio/docs/brand-guide.md)
- Architecture (naming, modes, the § 10 gate): [`design-system-template.md`](../../../../../../dashi/personal/projects/portfolio/docs/design-system-template.md)
- Code (once built): `src/app/globals.css` — primitives in `:root` (`--quiet-p-*`), aliases in `@theme inline` (`--color-quiet-*`). No Figma file; this DS is code-first.
- Staged at `dashi/personal/projects/portfolio/docs/ds/` until the redesign branch exists; moves to `<workshop-repo>/.claude/skills/` then (update the relative links above when it moves).

If this skill conflicts with `design-decisions.md`, that file wins. Update this skill to match.

## What this skill does NOT cover

- **Type styles** (family, size, weight, tracking) → sibling `portfolio-quiet-design-system-type`
- **Components** (which surface a tile or testimonial uses, anatomy, states) → sibling `portfolio-quiet-design-system-components`
- **Spacing, containers, radius, breakpoints, motion** → [portfolio-quiet-design-system-components/skill.md](../portfolio-quiet-design-system-components/skill.md) (layout tokens + radius grammar) and `motion.md`
- **Dark mode** — out of scope by design (DS template § 2). Revisit only if Tommy asks; that's a new phase.
- **Status colors** (success/warning/error/info), disabled, tertiary text, shadows — deliberately N/A; the site has no forms or status UI.
- **The Flux Exhibit's internal palette** — client specimens scoped as `--exhibit-*` locals inside the Exhibit only. Not built — Flux tabled.
