## Project Docs

Vault docs and rolling session log for this project live in `dashi/`:

- **HANDOFF:** `dashi/personal/projects/portfolio/HANDOFF.md`
- **Project docs root:** `dashi/personal/projects/portfolio/`

See `~/Desktop/dashi/CLAUDE.md` for vault-wide conventions (workflow, verification, memory, handoffs). Do not duplicate vault paths here — bridge back to `dashi/` instead.

---

@AGENTS.md

# Portfolio — Project Guide

## Stack
Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Framer Motion, shadcn/ui, `next/font` (Playfair Display + Inter).

## Brand & Visual Identity

### Colors
| Token | Hex | Usage |
|---|---|---|
| `gold` | `#c8a96e` | Primary accent — CTAs, em text on dark, section labels, underline sweeps |
| `gold-muted` | `#8b7355` | Em text on cream sections |
| `gold-label` | `#b5a48a` | Chapter labels on cream backgrounds |
| `cream` | `#fdfbf7` | Light section backgrounds, heading text on dark |
| `dark-hero` | `#111111` | Hero sections (homepage + case study heroes) |
| `dark` | `#1a1a1a` | Standard dark sections |
| `dark-footer` | `#0d0d0d` | Footer background |

### Typography
- **Headlines:** Playfair Display (serif) — bold, sometimes italic for gold-accented words
- **Body:** Inter (sans) — 15px, line-height 1.85
- **Labels/eyebrows:** Inter — 10-11px, uppercase, tracking 3-4px
- **Hero headline:** `clamp(52px, 7.5vw, 100px)`, tracking -3px
- **Section headings:** `clamp(36px, 4.5vw, 60px)`, tracking -2px

### Section Backgrounds — Alternation Pattern
The homepage uses **dark/cream alternation** to create chapter rhythm:
```
Hero        → dark-hero (#111)
Work        → cream (#fdfbf7)
Clients     → dark-hero (#111)
About       → cream (#fdfbf7)
Testimonials→ dark (#1a1a1a)
Footer      → dark-footer (#0d0d0d)
```

Case study pages stay **all dark** — immersive, cinematic feel. Strictly alternate `bg-dark` (#1a1a1a) and `bg-dark-hero` (#111) between every section, no exceptions. Cards use `bg-[rgba(255,255,255,0.04)]` — never `bg-white`.

**Homepage rule:** Alternate dark/cream between every section.
**Case study rule:** Alternate `dark`/`dark-hero` between every section. Gold accent on emphasis text — no off-palette colors.

### Container Widths
| Context | Width | Usage |
|---|---|---|
| `max-w-[1200px]` | Full | Homepage sections, case study hero |
| `max-w-[1100px]` | Wide | Case study multi-column content (problem, goals, cards) |
| `max-w-[720px]` | Narrow | Case study prose (overview, highlight, reflection) |

### Motion
- **Scroll reveals:** Framer Motion `whileInView` with blur-in (`Reveal` component)
- **Hero entrance:** Word-by-word blur deblur, staggered 0.4s-1.5s
- **Hover interactions:** Spring physics (stiffness 200, damping 20)
- **Custom cursor:** Gold dot + lagging ring, 0.12 lerp, hidden on touch
- **Parallax:** `useScroll` + `useTransform` on images, subtle vertical shift
- **Reduced motion:** `useReducedMotion()` — all animations skip entirely

### Navigation
- Fixed nav, scrolled state adds dark blurred background
- Logo ("Tommy Truong") links to `/` on all pages
- Nav links use absolute paths (`/#work`, `/#about`, `/#contact`) so they work from any page. `#contact` lands on the footer (which declares `id="contact"`).
- Resume opens in new tab
- Mobile: hamburger at `< 900px`, full-screen overlay with `role="dialog"`, focus trap, and Escape-to-close

### Routes
- Case studies live under `/work/<slug>` (e.g. `/work/onboarding-a-new-hiring-platform`). Legacy top-level slugs redirect permanently.
- Each case study ends with a `NextCaseStudy` section that advances to the next project and a secondary "View all work" link.

### Iconography
Case study cards use Lucide-style SVG icons (20-24px, stroke 1.5, `currentColor`). Goals, constraints, solution, platform, and impact cards each get a relevant icon to aid scannability.

### Accessibility
- Skip link, ARIA labels, focus-visible gold outline (2px, 3px offset)
- `prefers-reduced-motion`: all animations disabled (globals.css sweep + per-component `useReducedMotion()`)
- Body text on cream uses `text-text-body (#666666)` (~5.6:1 on `#fdfbf7`) for AA compliance. Gold on cream is reserved for eyebrow labels, italic emphasis, and decorative accents — never body text.
- Custom cursor disabled on touch devices

## Tone & Voice
Refer to the vault-level CLAUDE.md — confident, warm, concrete, designer's eye. No emojis, no jargon, no hedging.
