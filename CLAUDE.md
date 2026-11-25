## Project Docs

Vault docs and rolling session log for this project live in `dashi/`:

- **HANDOFF:** `dashi/personal/projects/portfolio/HANDOFF.md`
- **Project docs root:** `dashi/personal/projects/portfolio/`

See `~/Desktop/dashi/CLAUDE.md` for vault-wide conventions (workflow, verification, memory, handoffs). Do not duplicate vault paths here — bridge back to `dashi/` instead.

---

@AGENTS.md

# Portfolio — Project Guide

## Stack
Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Framer Motion, shadcn/ui, `next/font` (Inter as the fallback inside the Apple system stack; Playfair Display loaded only for the frozen legacy routes below).

## Brand & Visual Identity
The site uses the **Quiet** design system: light only, one action blue plus one identity accent per case study, system type, full-color screenshots on a neutral canvas. **Don't restate token values here.** The sources of truth are:

- **DS skills (load before any UI work):** `.claude/skills/portfolio-quiet-design-system-colors` (surfaces, text, borders, contrast), `.claude/skills/portfolio-quiet-design-system-type` (the 10 `text-quiet-*` levels and recipes, plus the logged `quiet-numeral` exception for NumberHook), `.claude/skills/portfolio-quiet-design-system-components` (the component inventory, radius grammar, layout tokens, motion).
- **`DESIGN.md`** (project root): the portable token and component spec for non-Claude agents.
- **Code:** `src/app/globals.css` (the `quiet-*` tokens), `src/lib/motion.ts` (Framer Motion values), `src/components/ui/*` and `src/components/case-study/*` (shared primitives).

Rules that apply everywhere:
- Bind only to `quiet-*` tokens (`bg-quiet-canvas`, `text-quiet-ink`, `text-quiet-h2`, `max-w-quiet-prose`, `quiet-md:`/`quiet-lg:`/`quiet-xl:` breakpoints, and so on). No raw hex, no arbitrary values (except sub-pixel icon geometry such as the 1.5px menu bars), no default Tailwind breakpoints on Quiet surfaces.
- Every Quiet page shell's `<main id="main-content">` gets `flex-1` so the footer sits at the bottom on short pages.
- Never edit `src/app/globals.css`, `src/lib/*`, or the shared primitives from a page; flag it instead.
- **Study accents and product moments** follow design-decisions § 1.10 / § 1.8.1 and the DS skills (`colors/study-accent.md`, `components/motion.md`). Components bind `quiet-study-*` and a `data-study` scope (tile `<article>`, case-study `<main>`) swaps the family. No one-off accent hexes in components, and links/focus never take an accent.

### Frozen legacy routes
Two routes keep the pre-Quiet look (gold / cream / dark, Playfair headlines) and are **not** part of Quiet:
- `/work/rebuilding-flux-marketing-site`: **Flux is tabled** (2026-11-23). It's live but unlisted (not in `projects`, the homepage, the pager, or `sitemap.xml`) and `noindex, nofollow`. Nothing links to it.
- `/presentation-design`: unlinked, `noindex, nofollow` (via its own `layout.tsx`).

They inherit the Quiet Nav, Footer, Reveal, and BeforeAfter automatically. Their files are **frozen**: `rebuilding-flux-marketing-site/page.tsx` and `_panels.tsx`, `presentation-design/page.tsx`, `src/components/case-study/cards.tsx`, and `src/components/case-study/next-case-study.tsx`. Don't edit or delete them. The legacy tokens in the first `@theme` block of `globals.css` (`gold`, `cream`, `dark*`, `text-*`, `font-serif`, the `--font-size-*` / `--tracking-*` pairs), the Playfair load, and Inter 500 exist **only for these files**. Never use them on a Quiet surface. Delete them along with the last frozen consumer. `Project.num` and `Project.category` in `data.ts` stay for the same reason (`next-case-study.tsx` reads them).

### Motion
See the components skill, `motion.md`. In short: one `Reveal` (opacity + 16px rise, no blur, ease-out, fires once any part of the block is 15% into the viewport (a margin, never a fraction of the block), stagger capped at 0.16s), one reveal per block, nothing in the first viewport reveals. Hover is limited to the tile image's 1.02 scale (`motion-safe` only) and link color. No parallax, no custom cursor, no spring hovers. Under reduced motion Reveal keeps the same element tree, sets the transition to 0, and shows content on mount (it branches on props, never on the element, so hydration stays clean). Values come from `src/lib/motion.ts` only.
- **Product moments** (InsetToBleed, NumberHook, PinnedFigure) are CSS scroll-driven animations in server components, all inside the one `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference` gate in `globals.css`. The base style is the final frame (reduced motion and engines without scroll timelines; JS on/off doesn't matter, it's CSS). Never drive them from script, never branch the rendered tree on `useReducedMotion`.
- **Cards:** hover transforms on card media need `pointer-events-none` on the media wrapper, or the image swallows the card's stretched link.

### Navigation
See the components skill, `chrome.md`. In short: a fixed 52px nav, translucent chrome with the blur on an `aria-hidden` child layer (never on `<header>`/`<nav>`), all links ink. Items: Work (`/#work`), About (`/about`), Resume (PDF, new tab), Contact (`mailto:`). Logo → `/`. The current page gets `aria-current="page"`. Below `quiet-md` (735px) a menu button opens a full-screen overlay (`role="dialog"`, `inert` background, Escape and focus return). Contact links and the resume come from `contact` in `src/lib/data.ts`. **No `aria-modal`** when the menu toggle lives outside the panel: isolate the page with `inert` and keep the toggle in the Tab cycle (iOS VoiceOver otherwise can't reach the close control).

### Routes
- Case studies live under `/work/<slug>`. Legacy `.html` and top-level slugs redirect permanently (`next.config.ts`).
- Listed studies come from `projects` in `src/lib/data.ts` (Hiring → Benefits). They drive the homepage tiles, `CaseStudyPager`, and `sitemap.xml`. With two studies the pager shows only "Next ›" plus "View all work ›" (`/#work`).
- **Metadata:** every route sets its own `alternates.canonical`, a full `openGraph`, and `twitter` with image alt. Next replaces these per page rather than merging (the /about page silently inherited the home canonical).

### Iconography
See the components skill. v1 uses no icon set. CTAs are text links with a "›" chevron (inline-block, not underlined, `aria-hidden`). The menu button draws its own bars. The one Lucide icon is `ChevronsLeftRight` in the BeforeAfter handle (20px, stroke 1.5). Card icons are retired.

### Accessibility
- The skip link is the first Tab stop. The focus ring is 2px `quiet-focus` blue with a 3px offset, site-wide.
- Content lives in server HTML. Tabs and accordions keep every panel in the DOM. Reveals have a `<noscript>` fallback.
- `prefers-reduced-motion`: the `globals.css` sweep plus Reveal's zero-duration transition.
- Contrast targets and pairs: the colors skill.

## Tone & Voice
Refer to the vault-level CLAUDE.md — confident, warm, concrete, designer's eye. No emojis, no jargon, no hedging.
