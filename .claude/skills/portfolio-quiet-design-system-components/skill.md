---
name: portfolio-quiet-design-system-components
description: Use when building, editing, or auditing any Portfolio "Quiet" component (Tommy Truong's portfolio) — Nav, MobileMenu, Footer, SkipLink, TextLink, Intro, CaseStudyTile, Testimonial, PageHero, MetaBlock, SectionHeading, Prose, Figure, PointList, DetailList, StatList, Insight, BeforeAfter, Exhibit (specced, not built — Flux tabled), CaseStudyPager, or Reveal. Enforces the radius grammar (md 12px small/prose media, lg 18px large media + cards at ≥735px, full for skip link/avatars/handle), the 20-component inventory with no Button, the layout tokens (containers, section rhythm, quiet-* breakpoints), 16:9 case-study images, the backdrop-filter-on-a-child-layer rule, ink-only nav, underlined inline links, and the single Reveal (same element always, zero-duration transition under reduced motion, no parallax). Four groups — chrome, index, case-study, motion.
---

# Portfolio "Quiet" design system — components

Quiet is an editorial portfolio: a homepage index of two case studies (Hiring, Benefits), two long-form case-study pages, /about, and a 404. **Flux is tabled (2026-11-23):** no tile, no pager link, no rebuild; its legacy page stays live, unlisted, `noindex`, frozen. Its vocabulary is **20 components (19 built — Exhibit is specced but not built while Flux is tabled), no Button**. *(Iteration 2, approved by Tommy 2026-11-24: +3 motion primitives, InsetToBleed, NumberHook, PinnedFigure, for 23. All are server components, owned by foundation. See `motion.md` → Product moments and `case-study.md`.)* Every CTA is a text link with "›". This skill catalogs what exists and how it's assembled; sibling skills carry the token-level color and type rules each component binds to.

## Groups

| Group | Use when | File |
|---|---|---|
| Chrome | Building the global frame or any link: Nav, MobileMenu, Footer (+ SkipLink), TextLink | [`chrome.md`](./chrome.md) |
| Index | Building the homepage: Intro, WorkIndex + CaseStudyTile, Testimonial (+ grid) | [`index.md`](./index.md) |
| Case study | Building a case study, /about, or 404: PageHero, MetaBlock, SectionHeading, Prose, Figure, PointList, DetailList, StatList, Insight, BeforeAfter, Exhibit (not built — Flux tabled), CaseStudyPager | [`case-study.md`](./case-study.md) |
| Motion | Anything that moves: Reveal, the reveal / never-reveal table, hover behavior, reduced motion, durations and easings, and *(Iteration 2)* the CSS scroll-driven product moments (InsetToBleed, NumberHook, PinnedFigure) | [`motion.md`](./motion.md) |

Every component lives in exactly one group. PageHero is used by /about and 404 too, but it lives in case-study because that's its primary surface.

## Hard rules (apply across every group)

1. **Radius grammar.** Three radii, assigned by surface — never by taste:
   | Radius | Value | Goes on |
   |---|---|---|
   | `rounded-quiet-md` | 12px | **Every image at small (≤734px).** Images inside Prose (`Figure width="prose"`) at **all** sizes. |
   | `rounded-quiet-lg` | 18px | At ≥735px: tile images, wide/content figures, BeforeAfter frame, Exhibit panel (not built — Flux tabled). **At all sizes:** testimonial cards and Figure plates. |
   | `rounded-quiet-full` | 9999px | Skip link, avatars, BeforeAfter handle. (Reserved for the dormant P3 pill Button.) |
   - Responsive large-media pattern: `rounded-quiet-md quiet-md:rounded-quiet-lg`.
   - **Nothing else is rounded:** no rounded sections, bands, nav, tags, or links. No `rounded-xl`/`rounded-2xl`/`rounded-[20px]`. *(Amendment § 5 #10: lg is 18px, not the brand guide's 20px.)*
2. **No Button in v1.** CTAs are TextLink `standalone` + chevron. The menu toggle and BeforeAfter handle are specialized controls inside their own components. If P3 makes the footer CTA a pill, `Button` (transparent fill, 1px link border, `rounded-quiet-full`, `quiet-body`, `px-5 py-3`) returns with `quiet-accent-hover` **through the § 10 gate** — don't pre-build it.
3. **No new component types without an amendment.** If a slot doesn't fit the 20, log it in `docs/ds-gaps.md` and run the § 10 gate. Don't ship a one-off card, callout, or badge. Legacy shapes (`IconCard`, `Callout`, `StatCard`, `ParallaxImage`, …) map to Quiet components per design-decisions § 3.22 — never restyle a legacy component as a new type.
4. **Atoms before composition.** TextLink and Reveal are shared primitives pre-written before builders dispatch; builders are read-only on them. Build Figure before BeforeAfter (it reuses Figure's caption), MetaBlock before PageHero. (Exhibit and its SectionHeading plates: not built — Flux tabled.)
5. **Color and type bind through sibling skills.** This skill names the role ("canvas-alt surface", "h1 style", "secondary ink"). The token lives in `portfolio-quiet-design-system-colors/*` and `portfolio-quiet-design-system-type/*`. Don't restate color or type rules here.
6. **`backdrop-filter` goes on a child layer, never on `<nav>` or `<header>`.** Neither `<header>` nor `<nav>` (nor any ancestor of the mobile overlay) gets `backdrop-filter`, `filter`, `transform`, `perspective`, `will-change: transform`, or `contain: layout|paint`. Code review checks this.
7. **Nav text is ink only. Inline links are underlined.** (Colors skill hard rules 4–5; enforced in TextLink variants.)
8. **Case-study images are 16:9** (sources 1920×1080 / 2000×1125). The only exception is the `/about` portrait (4:5). No other crops, no washes, no text over images, no shadows, no logos.
9. **One reveal, and Reveal always renders the same element.** Under reduced motion it sets the transition to `{ duration: 0 }` — it never returns a different element or a plain `<div>`. No parallax, no word-by-word reveal, no blur-in. Details in `motion.md`.
10. **Banned outright:** serif type, grain, orbs, custom cursor (`body { cursor: none }` is deleted), word-by-word reveals, parallax, springs/bounce, scroll-hijacking, looping animation, client-logo walls, numerals/rules as section ornaments. *(Iteration 2: the CSS scroll-driven product moments in `motion.md` are **not** parallax or hijacking. They're allowed only through InsetToBleed, NumberHook, and PinnedFigure.)*
11. **Content in initial HTML.** Every component server-renders its content. Only Nav/MobileMenu, BeforeAfter, and Reveal are `"use client"`. Reveal needs the `<noscript>` override in `layout.tsx`. *(Iteration 2's three primitives are server components. They need no `<noscript>` rule because they're CSS-only.)*
12. **Global focus ring only** (2px focus outline, 3px offset). No component overrides it. **Touch targets ≥44px** (`min-h-11` / `size-11`) for the menu button, mobile-menu links, BeforeAfter handle, footer and pager links on small screens. Inline prose links are exempt (WCAG 2.5.8).
13. **Study accents (Iteration 2, approved 2026-11-24).** Components that read the study accent, and only these, bind `quiet-study-*`. The scope (`data-study`) is set by the tile `<article>` and the case-study `<main>`. Outside a scope they render neutral (= v1).

    | Component | Reads | Slot |
    |---|---|---|
    | CaseStudyTile | `study-accent` | eyebrow |
    | SectionHeading | `study-accent` | eyebrow |
    | StatList | `study-vivid` | value |
    | NumberHook | `study-vivid` (numeral, rule fill), `study-accent` (eyebrows, filled dots). Timeline lines A and B stay `ink` (Tommy 2026-11-24) | — |
    | Case-study page (Highlight `<section>`) | `study-tint` | band background |

    **Never read the accent:** TextLink (any variant), PageHero (incl. eyebrow and breadcrumb), CaseStudyPager, Nav, MobileMenu, Footer, Prose, Insight, Figure, PinnedFigure, BeforeAfter, MetaBlock, PointList, DetailList, Testimonial, Intro. The token rules are in [colors/study-accent.md](../portfolio-quiet-design-system-colors/study-accent.md).

## Layout tokens (owned here)

**Breakpoints** — mobile-first, `quiet-*` variants only, **never Tailwind's `sm/md/lg`** and never `max-[600px]`/`max-[900px]` (legacy, retired):

| Name | Range | Token | Variant |
|---|---|---|---|
| small | ≤734px | (base) | none / `max-quiet-md:` |
| medium | 735–1068px | `--breakpoint-quiet-md: 45.9375rem` | `quiet-md:` |
| large | 1069–1440px | `--breakpoint-quiet-lg: 66.8125rem` | `quiet-lg:` |
| xlarge | ≥1441px | `--breakpoint-quiet-xl: 90.0625rem` | `quiet-xl:` (expected unused) |

**Containers:**

| Token | Value | Use |
|---|---|---|
| `max-w-quiet-wide` | 1100px | Nav, footer, tile images, testimonial grid, hero/wide figures, BeforeAfter, Exhibit (not built), breadcrumb |
| `max-w-quiet-content` | 980px | Intro, MetaBlock row, PointList/DetailList/StatList grids, pager |
| `max-w-quiet-headline` | 820px | Tile text group, PageHero title + lede, Insight |
| `max-w-quiet-prose` | 692px | Prose, SectionHeading, captions, `stack` lists |

*(Amendment § 5 #18: wide is 1100, not 1200; `headline` 820 added.)*

**Spacing** — Tailwind 4px steps **limited to** `1 2 3 4 5 6 8 10 12 16 20` (4–80px). No half-steps, no arbitrary `p-[37px]`. Block gap = `12` (48px); figure margin in a case study = `16` (64px).

| Named token | Value | Use |
|---|---|---|
| `--spacing-quiet-nav` | 52px | `h-quiet-nav`, `top-quiet-nav`, `scroll-mt-quiet-nav` |
| `--spacing-quiet-gutter` | `clamp(20px, 2.5vw, 24px)` | `px-quiet-gutter` |
| `--spacing-quiet-section` | `clamp(64px, 9vw, 96px)` | `py-quiet-section` / `pt-quiet-section` on every section and tile band |
| `--spacing-quiet-page-top` | `calc(52px + clamp(72px, 10vw, 120px))` | `pt-quiet-page-top` — first block under the fixed nav (Intro, PageHero, 404) |

*(Amendments § 5 #11, #15–#17: nav 52px; section padding 64→96, not 96→160; `quiet-stack` token dropped — use step 12; gutter 20→24, not 20→48.)*

## Source of truth

- Inventory, anatomy, props, states: [`design-decisions.md`](../../../../../../dashi/personal/projects/portfolio/docs/design-decisions.md) § 3 (and § 1.3–1.8 for layout/motion tokens, § 4 for composition, § 5 for amendments) — **wins**
- Imagery, motion principles, voice: [`brand-guide.md`](../../../../../../dashi/personal/projects/portfolio/docs/brand-guide.md)
- Architecture, § 10 gate: [`design-system-template.md`](../../../../../../dashi/personal/projects/portfolio/docs/design-system-template.md)
- Legacy code (read-only, for migration mapping): `~/Desktop/workshop/personal/portfolio/src/` — see design-decisions § 3.22 for the full disposition table
- Sibling skills: `portfolio-quiet-design-system-colors`, `portfolio-quiet-design-system-type`

If this skill conflicts with `design-decisions.md`, that file wins. Update this skill to match.

## What this skill does NOT cover

- **Which color token** → `portfolio-quiet-design-system-colors`
- **Which type token** → `portfolio-quiet-design-system-type`
- **Copy** — sketch copy ("In their words", "Let's work together.", "Contact", "View case study") is placeholder until it's approved in `project-spec.md` § 5 (the sketch's Flux label is gone with the Flux tile — Flux tabled). Never invent copy.
- **Sitemap, section specs, isolation markers** — next dispatch (`project-spec.md`).
- **`/presentation-design`** — untouched until P6; it inherits Quiet Nav/Footer/Reveal and keeps legacy tokens alive.
- **Shadows / elevation** — none, by design.
- **Dark mode** — none, by design.
