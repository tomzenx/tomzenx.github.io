# Website Improvement Plan

Prepared from a three-track audit: **code & architecture**, **performance / SEO / a11y**, and **content / UX / brand**. Findings were de-duplicated, cross-verified against the source, and sequenced by impact-to-effort.

## Scope

- Repo: `tomzenx/portfolio` (Next.js 16, Tailwind v4, Framer Motion)
- Ref commit: `e701d34` (branch: `claude/website-improvement-plan-aw9xN`)
- Docs read: `CLAUDE.md`, `AGENTS.md`, `README.md`
- Source read: all of `src/`, `public/` listing, `package.json`, `next.config.ts`

## What's working

Before the critique — things that are already good and should be preserved as this plan executes:

- **Brand system is implemented cleanly.** Homepage dark/cream alternation and case-study dark/dark-hero alternation match `CLAUDE.md` exactly. Palette, container widths (1200/1100/720), typography scale, and eyebrow treatment are consistent across pages.
- **Motion foundation is solid.** `Reveal`, `ParallaxImage`, `CustomCursor`, `InfiniteSlider`, and the hero word-by-word entrance all respect `useReducedMotion()`.
- **Accessibility baseline is in place.** Skip link (`layout.tsx:36`), focus-visible gold ring (`globals.css:120–123`), `aria-label`/`aria-expanded`/`aria-controls` on the mobile hamburger, `prefers-reduced-motion` honored in most places.
- **WebP variants already generated** for 33+ assets. The missing piece is making sure they're served rather than the raw JPG/PNG twins sitting next to them.

---

## P0 — Fix before anything else

High-leverage, mostly short. These are concrete correctness issues or IA gaps that actively cost the portfolio today.

### P0-1 — Orphaned case study: `presentation-design`
- **File:** `src/app/presentation-design/page.tsx` (237 lines, fully designed)
- **Symptom:** Page renders, but it is **not present** in `src/lib/data.ts` `projects[]` (which only lists the two Cisco case studies), and nothing on the homepage links to it. It's only reachable by typing the URL.
- **Why it matters:** The "Investor Materials" discipline (`data.ts:69`) is claimed but unproven on screen. This page is the proof.
- **Decision required:**
  - (a) **Promote it.** Add a `projects[2]` entry with thumbnail, category ("Presentation Design · Founders & Exec teams"), role, and description. Generate a cover image from the best chapter.
  - (b) **Demote it.** Delete `src/app/presentation-design/` and soften the `Investor Materials` discipline copy so the site doesn't over-promise.
- **Recommendation:** (a). The page is already done and strong. Don't waste it.

### P0-2 — Missing `/#contact` anchor (spec drift vs. `CLAUDE.md`)
- **Files:** `src/components/layout/nav.tsx:28–33`, `src/components/layout/footer.tsx:5`
- **Symptom:** `CLAUDE.md` documents `/#contact` as a supported nav target. The footer has `id="contact"`, but the nav only renders **Work / About / Resume / Say Hello** — no Contact link. Visitors on case study pages have no one-click way to reach the contact block other than scrolling to footer.
- **Fix:** Add `{ label: "Contact", href: "/#contact" }` to `navLinks` between About and Resume. (Or, if email-only is intentional, update `CLAUDE.md` to remove the `/#contact` promise.)

### P0-3 — No exit from case study pages
- **Files:** `src/app/onboarding-a-new-hiring-platform/page.tsx`, `src/app/consolidating-ciscos-benefits-experience/page.tsx`
- **Symptom:** Reflection section is immediately followed by the footer. There is no "Back to work," no prev/next, no next case study card. With only 2–3 case studies, missing this is especially costly — a reader who finishes CS#1 has nothing pulling them to CS#2.
- **Fix:** Add a shared "Next case study" section (reusing the Work card style) as the final section before the footer. Section should alternate correctly with its neighbor per the dark/dark-hero rule.

### P0-4 — Oversized image payloads served as-is
- **Public assets totals: 22 MB**
- **Top offenders:**
  | File | Size | Notes |
  |---|---|---|
  | `public/assets/cs-global-benefits/benefits_parallax_bg.jpg` | 5.1 MB | WebP twin is 760 KB — 7× smaller |
  | `public/assets/hero-picture.jpg` | 3.4 MB | WebP twin is 1.4 MB |
  | `public/assets/cs-hiring-overview/sharepoint-screen-capture.png` | 1.6 MB | WebP twin is 224 KB |
  | `public/assets/cs-hiring-overview/servicenow-screen-capture.png` | 1.5 MB | WebP twin is 224 KB |
  | `public/assets/tommy-resume.pdf` | 2.3 MB | Could be ~400–600 KB with Ghostscript/Preview linearization |
- **Actions:**
  1. **Audit every `<Image src=…>` and raw `<img>` in `src/`.** Where `.jpg`/`.png` is still referenced and a `.webp` twin exists, switch the src. `next/image` will still generate optimized variants from the WebP source.
  2. **Delete the shipped JPG/PNG twins** once nothing references them (save ~15 MB from the repo and the CDN).
  3. **Re-export `benefits_parallax_bg`** at 2560px max width, WebP, quality 80. Even the current WebP is heavier than needed for a background.
  4. **Compress `tommy-resume.pdf`** (or link out to a hosted version). Consider a preview page that frames the PDF rather than blindly opening it.
  5. **Add `sizes` to `work.tsx:19–24`** so responsive variants actually get chosen.

### P0-5 — Dead code / unused dependencies
- **`src/components/ui/button.tsx`** — Defined, wraps `@base-ui/react/button`, **imported from nowhere**. Delete the file.
- **`@base-ui/react`** (`package.json`) — Once button.tsx is gone, this becomes dead. Remove from `dependencies`.
- **`shadcn`** (`package.json`) — It's a CLI scaffolder, not a runtime import. Move to `devDependencies` (or remove outright — `components.json` is used once during setup, not at runtime).
- **`tw-animate-css`** (`package.json` + `globals.css:2`) — Imported, but all keyframes used on this site (`grain`, `float`, `ticker`, `scrollDown`, `fadeUp`, `fadeDown`, `slideUp`) are **defined locally** in `globals.css:73–110`. Remove the `@import` and the package. (Confirm with `npm run build` after removal.)
- **Keep `react-use-measure`** — it is used by `InfiniteSlider`.

### P0-6 — Missing basic SEO surface
- **`src/app/layout.tsx:19–23`** only sets `title` and `description`.
- **Add at layout level:**
  - `metadataBase: new URL("https://…")` (the production domain)
  - `openGraph` with `title`, `description`, `url`, `siteName`, `images` (one good 1200×630)
  - `twitter: { card: "summary_large_image", creator: "@…" }`
  - `icons` (favicon already exists; wire it up explicitly)
  - `robots: { index: true, follow: true }`
- **Add per-page `export const metadata`** to all three case studies with a unique title, one-sentence description, and OG image that matches the case study hero.
- **Add at app root:**
  - `src/app/robots.ts` (or `public/robots.txt`)
  - `src/app/sitemap.ts` listing `/`, `/onboarding-a-new-hiring-platform`, `/consolidating-ciscos-benefits-experience`, `/presentation-design`
  - `src/app/manifest.ts` for PWA/icon installability
- **Add JSON-LD `Person` + `CreativeWork` schema** on the homepage and each case study respectively. This is the cheapest credibility lever available for search.

---

## P1 — Next sprint

Higher-effort or lower-urgency, still important.

### P1-1 — Extract the case-study card system
Both Cisco case studies (727 and 760 lines) define the same inline components — `StatCard`, `Callout`, `SectionLabel`, `GoalCard`, `ConstraintCard`, `PlatformRow`, `DecisionStory`, `ImpactCard`, `ReflectionItem`. Pull them into `src/components/sections/case-study-cards.tsx` and have both pages import. Any card tweak currently requires two edits and risks drift; this is the single biggest maintainability lever.

### P1-2 — Route case studies under `/work/[slug]`
Top-level slug routes (`/consolidating-ciscos-benefits-experience`) don't scale, and URL length already hurts shareability. Move to `src/app/work/[slug]/page.tsx` with slug-indexed data, **but keep the old paths as redirects** in `next.config.ts` so no existing links (emails, LinkedIn, the current resume PDF) 404.

### P1-3 — Tighten `useReducedMotion` coverage
Audit remaining motion surfaces for reduced-motion compliance:
- `nav.tsx:48–62` — logo + link entrance animations are unconditional; wrap with `useReducedMotion()`.
- `clients.tsx:69–75` — `AnimatePresence` on logo swaps ignores reduced motion even though the **interval** respects it. Use `reducedMotion` to skip the opacity transition as well, or snap-swap without animation.

### P1-4 — Color contrast: verify every gold/cream pair
`CLAUDE.md` claims WCAG AA, and the perf agent flagged several pairs that don't hit 4.5:1. Do a careful pass:
- **Gold `#c8a96e` on Cream `#fdfbf7`** — ~2.17:1. **Fails** for text under 18pt/14pt-bold. Check where gold text sits on cream: `hero.tsx` CTAs when they appear over cream? About section CTA styling (`about.tsx:82–87`)?
- **`gold-label #b5a48a` on cream** — likely also fails, by design — but verify it's only used for eyebrow labels at uppercase tracking (decorative), not for body text. If it's on body text anywhere, darken to `gold-muted #8b7355` (~4.4:1) or darker.
- Produce a one-page token compliance table in `CLAUDE.md` so future changes self-check. Update CLAUDE.md honestly: some pairs are decorative-only and fine; don't blanket-claim WCAG AA.

### P1-5 — Mobile nav accessibility
- `src/components/layout/nav.tsx:120–157` — overlay div is missing `role="dialog" aria-modal="true" aria-label="Navigation menu"`.
- No focus trap — keyboard users tabbing past the last menu link land on invisible background elements.
- Add an **Escape** handler to close the menu.

### P1-6 — Before/after slider keyboard parity
- `src/components/ui/before-after.tsx` handles arrow keys (good), but verify Home/End jump to 0/100, aria-valuenow updates on drag, and touch and keyboard produce identical results. Add a visible focus style on the handle.

### P1-7 — Clients section: add context, not just logos
Currently a rotating 4×5 grid of 20 logos. For a senior designer this reads as a vanity wall. Options (pick one):
- Inline role/duration per logo (hover on desktop, inline on mobile) — keeps current visual density.
- Collapse to ~8 flagship clients and add one line each: *"Alice — Founding Designer, 2022–24"*.
- Leave as-is **but rename the section** from "Clients" to "Worked with" and add a short sub-line framing what these engagements have in common ("fractional design leadership at 0→1 startups").

### P1-8 — Copy polish
- `data.ts:86` — *"almost any asset"* — remove "almost"; violates the "no hedging" rule in CLAUDE.md.
- Hero subhead `hero.tsx:121–123` — 23 words, trim to ~18 for rhythm.
- Testimonial attribution: avatar `grayscale-[20%]` + 11 px role text fades into dark background. Remove grayscale filter or bump role to 12 px.

### P1-9 — `next.config.ts` and font strategy
- Explicitly set `display: "swap"` on both `Playfair_Display` and `Inter` in `layout.tsx:6–17` (Next defaults to swap, but being explicit prevents regression).
- Consider `preload: true` on Inter (body) and `preload: false` on Playfair if Playfair is only above-the-fold on the homepage.
- In `next.config.ts`, add `images.formats: ["image/avif", "image/webp"]` so the pipeline serves AVIF where supported.

### P1-10 — Heed the AGENTS.md warning on Next.js 16
`AGENTS.md` says: *"This is NOT the Next.js you know — read `node_modules/next/dist/docs/` before writing code."* Anyone executing P0/P1 should do that pass first, especially for App Router / metadata / image API changes.

---

## P2 — Polish & hygiene

- **P2-1** — Replace inline arbitrary Tailwind values (`py-[22px]`, `text-[13px]`, `gap-[5px]`) with named tokens in `globals.css` where they recur.
- **P2-2** — `nav.tsx:37` uses `z-100` (not a default Tailwind class). Change to `z-[100]` or define a token.
- **P2-3** — External links in `nav.tsx:68,131` and `about.tsx:91` — use `rel="noopener noreferrer"` (currently only `noopener`).
- **P2-4** — `testimonials.tsx:38` uses `dangerouslySetInnerHTML` to render `<strong>` inside quotes. Data is static today, but convert to a small parser or pre-split tuple (`[before, strong, after]`) so the pattern isn't modeled as safe.
- **P2-5** — Off-palette reds in case study callouts (`text-[#e06060]`, `border-[rgba(200,80,80,0.3)]`). Either formalize a `--color-danger` token in `CLAUDE.md` and `globals.css`, or swap to cream/gold-muted.
- **P2-6** — `CustomCursor` uses `MutationObserver` to re-bind hover listeners on every DOM mutation. For this site's scale it's fine, but consider event delegation from `document.body` to avoid the observer entirely.
- **P2-7** — Add a `not-found.tsx` at `src/app/not-found.tsx` for a branded 404.
- **P2-8** — Add explicit typing to `projects` and `disciplines` in `data.ts` (mirror the pattern already used for `clients`).
- **P2-9** — `src/app/page.tsx` is only 23 lines — confirm it's a server component where possible (it currently is — keep it that way; only sections that need state/motion should be `"use client"`).

---

## Out of scope / future roadmap

Not recommended for this pass, but worth naming so they don't become silent debt.

- **Writing / essays / talks section.** For a designer this deep into founder work, a sparse `/notes` index (3–5 short posts) would compound credibility. No action now, but hold the `/notes` slug.
- **Dark-mode variant for cream sections.** System-preference respecting. Brand may not want it — decision for owner.
- **Analytics.** Plausible or Vercel Analytics is a 5-line add; not included because it's a privacy/policy call.
- **Contact form.** Current mailto is fine. If volume grows, a Resend + Vercel action form would take <1 day.
- **Case study PDF export.** Mentioned for completeness only; low ROI.

---

## Suggested execution sequence

| Order | Group | Est. effort | Why now |
|---|---|---|---|
| 1 | P0-1 (surface presentation-design) + P0-2 (Contact nav) + P0-3 (case-study exit) | ~3–4 h | IA fixes with user-visible impact; unlocks traffic to the orphaned page |
| 2 | P0-4 (image optimization) + P0-5 (dead deps) | ~2–3 h | Single largest win for LCP/TBT; repo gets ~15 MB lighter |
| 3 | P0-6 (SEO metadata + sitemap/robots + JSON-LD) | ~2 h | Sets the foundation before sharing the URL anywhere |
| 4 | P1-1 (extract case-study cards) + P1-2 (`/work/[slug]` with redirects) | ~half day | Pay down the maintenance cost before a 4th case study exists |
| 5 | P1-3…P1-6 (motion + a11y + contrast audit) | ~half day | Brings behavior in line with CLAUDE.md claims |
| 6 | P1-7…P1-10 (content + config polish) | ~2–3 h | Flavoring |
| 7 | P2 batch | ~2–3 h | Opportunistic; fold into the next change that touches each file |

**Total to ship everything through P1: ~2 focused days.** P0 alone is ~half a day and disproportionately worth it.

---

## Verification checklist (run before closing each change)

- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] Manual pass on `/`, each case study, and mobile viewport (<900 px)
- [ ] Reduced-motion toggle (OS-level) still yields a watchable site
- [ ] Lighthouse on `/` and one case study — Performance / Accessibility / SEO all ≥ 95
- [ ] No `<img>` references a raw `.jpg`/`.png` when a `.webp` twin exists
- [ ] No dead file paths after the data refactor (`git grep "consolidating-ciscos-benefits-experience"` etc.)
- [ ] `CLAUDE.md` brand + nav spec matches what's in the code
