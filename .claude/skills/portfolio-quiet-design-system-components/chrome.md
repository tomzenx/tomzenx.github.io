# Portfolio "Quiet" components — chrome

The global frame and the link primitive: **Nav, MobileMenu, Footer (+ SkipLink), TextLink.** Every page gets these. None of them reveals.

## Nav

- **Purpose:** fixed global chrome — name, 4 links, mobile toggle.
- **Anatomy:**
  ```html
  <header class="fixed inset-x-0 top-0 z-50 h-quiet-nav">
    <div aria-hidden class="quiet-chrome absolute inset-0 -z-10"></div>   <!-- the blur lives HERE -->
    <nav aria-label="Primary" class="mx-auto flex h-full max-w-quiet-wide items-center justify-between px-quiet-gutter">
      <a href="/">Tommy Truong</a>                                          <!-- nav-logo recipe -->
      <ul role="list" class="hidden quiet-md:flex gap-8">…4 TextLink nav…</ul>
    </nav>
    <MobileMenu />                                                          <!-- sibling of <nav> -->
  </header>
  ```
- **Links** (labels from the sketch; P3 may change them): Work → `/#work`, About → `/about`, Resume → PDF (new tab), Contact → `mailto:`. **All four in ink** (TextLink `nav`), body-sm style.
- **States:** hover underlines (instant). `aria-current="page"` → persistent underline. Focus = global ring. No scroll listener, no `scrolled` state, no entrance animation — chrome is identical at rest and scrolled.
- **Offsets:** first block on every page uses `pt-quiet-page-top`; `#work` uses `scroll-mt-quiet-nav`.

| Property | Binds to |
|---|---|
| Blur layer | chrome surface via the `quiet-chrome` utility → [colors/surface.md](../portfolio-quiet-design-system-colors/surface.md) |
| Bottom edge | built into `quiet-chrome` → [colors/border.md](../portfolio-quiet-design-system-colors/border.md) |
| Logo | nav-logo recipe → [type/interface.md](../portfolio-quiet-design-system-type/interface.md); ink → [colors/text.md](../portfolio-quiet-design-system-colors/text.md) |
| Links | body-sm → [type/interface.md](../portfolio-quiet-design-system-type/interface.md); ink → [colors/text.md](../portfolio-quiet-design-system-colors/text.md) |

## MobileMenu

- **Toggle:** `<button class="quiet-md:hidden size-11" aria-label="Menu" aria-expanded aria-controls="mobile-menu">` — three 22×1.5px bars (ink fill) morphing to an X over `duration-320 ease-quiet-standard`.
- **Overlay:** `<div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" class="fixed inset-x-0 top-quiet-nav bottom-0 px-8 pt-10">` on the **opaque canvas** surface, no blur. Links stack `gap-6`, h2 style, `min-h-11`. Work/About/Resume ink; **Contact may use link blue here** (opaque canvas).
- **Behavior:** focus → first link on open; Tab/Shift+Tab trapped; Esc closes and returns focus to the toggle; link click closes; body scroll locks; closes when viewport crosses ≥735px (`matchMedia`); `inert` on `#main-content` and footer while open.
- **Motion:** overlay fades 0 → 1, 320ms `ease-quiet-standard`, no item stagger; instant under reduced motion. Renders only when open; initial state closed on server and client.
- **QA regression:** open at 390×844 → overlay height = 792px. If it's ~40px, something put a filter/transform on an ancestor.

## Footer (+ SkipLink)

- **Anatomy:** `<footer id="contact" class="border-t px-quiet-gutter pt-quiet-section pb-10 text-center">` on canvas with a hairline top →
  - `<h2>` in h2 style (copy is **P3**; "Let's work together." is placeholder)
  - email as TextLink `standalone` in body-lg style, `mt-4`
  - `<ul role="list" class="mt-6 flex justify-center gap-8">` — Resume, LinkedIn as TextLink `quiet`, body-sm, `min-h-11`
  - `<p class="mt-20">© 2026 Tommy Truong</p>` — caption style, secondary ink
- **No reveal. No CTA button.** It follows the **canvas-alt** testimonials band (project-spec § 4.3); the surface change carries the boundary and the hairline top is decorative.
- **SkipLink** (5 lines in `layout.tsx`, not a component): `fixed -top-24 left-4 z-60 rounded-quiet-full px-4 py-2 font-semibold focus:top-4`, accent fill + inverse ink label, caption style.

## TextLink

Every text link on the site. Props: `href`, `variant: "inline" | "standalone" | "quiet" | "nav"`, `chevron?` (standalone only), `external?` (auto for off-site `http(s)` and `.pdf`), `className?` (type size only), `children`.

| Variant | Rest | Hover | Where |
|---|---|---|---|
| `inline` | link blue, **underlined** (`underline decoration-1 underline-offset-4`) | link-hover | Inside Prose only |
| `standalone` | link blue, no underline | underline + link-hover | Tile CTA, footer email, "View all work", 404 "Back to home ›" |
| `quiet` | secondary ink | ink + underline | Footer Resume/LinkedIn only. **Never in running text.** |
| `nav` | ink | underline | Nav, breadcrumb current-section links |

- **Chevron:** `<span aria-hidden class="inline-block ps-1">›</span>` — `inline-block` keeps the underline off it.
- **External:** `target="_blank" rel="noopener noreferrer"` + `<span class="sr-only"> (opens in new tab)</span>`. `mailto:`, PDFs, off-site → `<a>`; internal → `next/link`.
- **States:** `transition-colors duration-150`; underline is instant. Visited = unvisited (approved 2026-11-22).

## When NOT to use components here

- **Don't put `backdrop-filter` / `quiet-chrome` / `filter` / `transform` on `<header>` or `<nav>`.** Child layer only. Don't nest MobileMenu inside any filtered element.
- **Don't color any nav link blue** (amendment § 5 #14 — the sketch's blue Contact fails at 3.47:1 on worst-case chrome).
- **Don't add a scroll listener, a scrolled/dark state, or a nav entrance animation.**
- **Don't blur the mobile overlay.** Opaque canvas.
- **Don't add a "Say Hello" pill, gold button, or any filled CTA** to nav or footer.
- **Don't use `standalone` or `quiet` inside a sentence.** Running text = `inline` (underlined).
- **Don't uppercase or track link labels.** Don't add arrow glyphs other than "›" / "‹".
- **Don't reveal the Nav, MobileMenu links, or Footer.**

## Quick reference — common slots

- Any link in a paragraph → TextLink `inline`
- "View case study ›" → TextLink `standalone` + `chevron`
- Footer email → TextLink `standalone`, body-lg
- Footer Resume / LinkedIn → TextLink `quiet`, body-sm, `min-h-11`
- Nav links → TextLink `nav`, body-sm, ink
- Resume PDF → `external` (auto)
