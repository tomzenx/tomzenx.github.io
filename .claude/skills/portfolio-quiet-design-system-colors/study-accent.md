# Portfolio "Quiet" colors — study accents (Iteration 2)

> **Status: approved by Tommy 2026-11-24 (final). Built in foundation-i2; a11y re-measure pending.** Brand-specialist approved with changes (B2–B5 applied here). Tommy's calls: the six hexes and the rule "one action color (`#0066cc`) + one identity accent per case study" are **approved**; homepage tile eyebrows are **accent** (B1 declined); Hiring hook line B is **ink** (B6 accepted). Source of truth: `design-decisions.md` § 1.10. If this file and DD disagree, DD wins.

Each listed case study owns **one identity accent family**. Components read **one semantic token** per role. A `data-study` scope swaps the family underneath. Outside a scope, the semantic tokens fall back to today's neutral values, so nothing outside a study changes. **`#0066cc` stays the only *action* color** (links, focus, skip link), inside and outside scopes.

## Color = role

| Role | Token | Where |
|---|---|---|
| **Action** | `quiet-link`, `quiet-link-hover`, `quiet-focus`, `quiet-accent` = `#0066cc` / `#0055b3` | Every link (all TextLink variants), breadcrumb, pager, focus ring, skip link. **Never re-pointed by a scope.** |
| **Identity** | `quiet-study-accent`, `quiet-study-vivid`, `quiet-study-tint` | Non-interactive emphasis, only inside `[data-study]` |

## Tokens

**Primitives** (`:root`, by study family):

| Primitive | Hiring (Cisco blue) | Benefits (warm green) | Role |
|---|---|---|---|
| `--quiet-accent-<study>-fg` | `#005b7f` | `#38731d` | Accent **text at any size** + filled hook dots. ≥4.5:1 on canvas, canvas-alt, and its own tint |
| `--quiet-accent-<study>-vivid` | `#0386b5` | `#4c8b2b` | **Text ≥24px only (no bold exception: Quiet tops out at 600) and non-text graphics.** ≥3:1 on all three surfaces. **Never inside the tint band** |
| `--quiet-accent-<study>-tint` | `#e8f3fa` | `#edf5e7` | The study's **one** tinted band (Highlight) |

**Hue sources (recorded, per process step 1):** Hiring = the client's brand primary (Cisco `#049fd9`, darkened; the exact hex is never used). Benefits = the work's **imagery** (outdoor well-being photography in the collage), because its UI is the same Cisco blue and would collide with Hiring.

**Scope variables → aliases:**

| Scope variable (`:root` default → scoped) | Alias (`@theme inline`) → utility | Neutral default (outside a scope) |
|---|---|---|
| `--quiet-study-accent` | `--color-quiet-study-accent` → `text-quiet-study-accent`, `bg-quiet-study-accent` | `--quiet-p-gray-600` (= ink-secondary) |
| `--quiet-study-vivid` | `--color-quiet-study-vivid` → `text-quiet-study-vivid`, `bg-quiet-study-vivid` | `--quiet-p-gray-950` (= ink) |
| `--quiet-study-tint` | `--color-quiet-study-tint` → `bg-quiet-study-tint` | `--quiet-p-gray-50` (= canvas-alt) |

```css
[data-study="hiring"]   { --quiet-study-accent: var(--quiet-accent-hiring-fg);   --quiet-study-vivid: var(--quiet-accent-hiring-vivid);   --quiet-study-tint: var(--quiet-accent-hiring-tint); }
[data-study="benefits"] { --quiet-study-accent: var(--quiet-accent-benefits-fg); --quiet-study-vivid: var(--quiet-accent-benefits-vivid); --quiet-study-tint: var(--quiet-accent-benefits-tint); }
```

**Tailwind v4 gotcha:** `@theme inline` writes `var(--quiet-study-accent)` straight into the utility, so a scope must override **`--quiet-study-*`**. Overriding `--color-quiet-study-*` inside a scope silently does nothing.

**Scope placement:** `data-study` on the homepage tile `<article>` (from `Project.study`; approved by Tommy 2026-11-24) and on the case study's `<main id="main-content">`. Never on `<body>`, `<header>`, `<nav>`, or `<footer>`. Never nested.

## Usage: which slots take the accent

| Slot | Token | Accent? |
|---|---|---|
| Homepage tile eyebrow ("Cisco") | `study-accent` | **Yes** (Tommy 2026-11-24) |
| SectionHeading eyebrow (in a study) | `study-accent` | **Yes** |
| Highlight band | `study-tint` (replaces canvas-alt) | **Yes** |
| NumberHook numeral / timeline rule fill | `study-vivid` | **Yes** |
| NumberHook eyebrows, filled dots | `study-accent` | **Yes** |
| NumberHook timeline lines A and B | `ink` | **No** (line B: Tommy 2026-11-24. A sentence in color reads as an ornament, same as the Insight) |
| StatList value (in a study) | `study-vivid` | **Yes** (rule; unused today) |
| PageHero eyebrow | `ink-secondary` | **No** (it's the company, and it's breadcrumb-adjacent) |
| Insight, Prose, headings, titles, captions | ink / ink-secondary | **No** |
| Links, breadcrumb, pager, "View all work", focus ring | `#0066cc` | **No, never** |
| Nav, Footer, Intro, Testimonials, /about, 404 | n/a | **No** (outside every scope) |

## Contrast (WCAG 2.x, node script 2026-11-24; a11y re-measures)

| Pairing | Hiring | Benefits | Need |
|---|---|---|---|
| fg on canvas / canvas-alt / own tint | 7.49 / 6.88 / 6.65 | 5.77 / 5.30 / 5.17 | ≥4.5 |
| vivid on canvas / canvas-alt / own tint | 4.13 / 3.80 / 3.67 | 4.17 / 3.83 / 3.74 | ≥3 (large / UI) |
| ink / ink-secondary / link and focus on tint | 14.93 / 5.31 / 4.94 | 15.08 / 5.37 / 4.99 | ≥4.5 / ≥4.5 / ≥4.5 (focus ≥3) |
| filled dot (fg) vs empty dot (hairline) | 4.97 | 3.83 | ≥3 |
| tint vs canvas / vs canvas-alt | 1.127 / 1.035 | 1.116 / 1.025 | band edge / **must not touch** |
| ΔE(OKLab) fg ↔ link, vivid ↔ link | 0.124, 0.103 | 0.268, 0.283 | ≥0.10 |

**Why Hiring's blue doesn't fight `#0066cc`:**
- The link is OKLCH L 0.522 / C 0.177 / h 255.8°. Hiring `fg` is L 0.444 / C 0.093 / h 234.1°: darker, about half the chroma, and toward Cisco's cyan (`#049fd9`, h 233.7°). It reads as deep ocean blue, not link blue.
- Links never take an accent, and every link is underlined or chevroned, so color is never the only cue.
- Accent text never shares a component with a `#0066cc` link. The one exception is the homepage tile, where the whole tile is the link (kept: Tommy approved accent tile eyebrows 2026-11-24).

## Band order and surface interplay

- **Homepage:** unchanged (canvas → canvas-alt → canvas → canvas-alt → canvas). **No tinted homepage bands.** The accent is the tile eyebrow only (`data-study` on the tile `<article>`).
- **On the homepage tile:** `fg` only — never `vivid` or `tint`; title ink, CTA link.
- **Case study:** exactly **one** tinted band (Highlight). Everything else is canvas. The NumberHook sits directly before the band on canvas.
- **Tint never touches canvas-alt** (1.03:1 looks muddy). No Figure plates inside the tint band. **No `vivid` inside the tint band** (3.67 / 3.74 is the family's slimmest margin).
- Never two tinted bands, and never another study's tint on a page.

## Adding a 3rd study (process)

1. **Hue from the work:** the client's brand primary or the dominant UI color. If that collides with a listed study (hue <60° apart, usually the same client), use the dominant color of the work's imagery. **Record which source you used.** Never use the client's exact brand hex.
2. **Derive the family:** run `scripts/contrast.mjs` against these targets:
   - `fg` ≥4.5 on all three surfaces (aim ≥5.0)
   - `vivid` ≥3.0 on all three (aim ≥3.5)
   - tint: ink ≥14, ink-secondary ≥5.0, link/focus ≥4.5, tint:canvas between 1.10 and 1.16, OKLCH chroma ≤0.025
3. **Check distinctness:**
   - hue ≥60° from every listed study's `fg`
   - ΔE ≥0.10 from `#0066cc` for both `fg` and `vivid`
   - if the hue lands in 226–286° (near the link), also require `fg` L ≤0.47 and chroma ≤0.6× the link's
   - avoid high-chroma hue 20–60° (reads as an error)
4. **Wire it:** add 3 primitives, one `[data-study="<key>"]` block, and the key in `Project.study`. The page sets `data-study` on `<main>`. **Zero component edits.** If one is needed, stop and run the § 10 gate.
5. **Review:** a11y re-measures. **Brand check:** brand-specialist confirms the recorded hue source, that the client's exact brand hex isn't used, and that no accent lands on a company or client name. Then Tommy approves the hexes, and the decision goes in the DD Learnings.

## Don'ts

- Don't color a link, the focus ring, the breadcrumb, the pager, the nav, or the footer with a study accent.
- Don't use `vivid` below 24px (no bold exception), for paragraphs, or inside the tint band.
- Don't put an identity green next to checkmarks, arrows, "live/complete" badges, or Before/After result labels. It's chosen to read leaf/olive (Benefits `#38731d` is HSL ≈101°, vs ≈135–142° for status greens); that adjacency would turn it back into "success".
- Don't use a client's exact brand hex as a primitive. Don't put an accent on a company or client name outside the homepage tile eyebrow (the one approved case).
- Don't set a NumberHook line (A or B) in an accent. Lines are ink.
- Don't use a tint anywhere but the one Highlight band: no tinted cards, plates, tiles, or hooks.
- Don't use alpha or opacity versions of an accent (`bg-quiet-study-accent/10`). That's a wash.
- Don't hard-code an accent hex in a component, and don't bind a `--quiet-accent-*` primitive directly.
- Don't set `--color-quiet-study-*` in a scope. Don't nest or stack scopes.
- Don't give the tabled Flux page or `/presentation-design` a scope.
