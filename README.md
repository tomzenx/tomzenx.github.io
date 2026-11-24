# Portfolio

Tommy Truong's personal portfolio — case studies, work highlights, and about.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and shadcn/ui.

## Develop

```bash
npm install
npm run dev
```

Opens on http://localhost:3000.

## Structure

- `src/app/` — routes. Homepage at `/`, case studies at `/work/<slug>`, plus `sitemap.ts`, `robots.ts`, `manifest.ts`, `not-found.tsx`.
- `src/components/home/` — homepage sections (intro, work-index, case-study-tile, testimonials)
- `src/components/layout/` — nav, mobile-menu, footer
- `src/components/case-study/` — Quiet case-study primitives (point-list, detail-list, stat-list, insight, case-study-pager), plus the frozen legacy `cards` and `next-case-study` kept only for the unlisted Flux page
- `src/components/ui/` — shared primitives (reveal, text-link, page-hero, meta-block, section-heading, prose, figure, before-after)
- `src/lib/data.ts` — contact, projects, disciplines, testimonials (typed)
- `public/assets/` — case-study imagery, resume (`logos/` is unused since the client-logo section was retired)

Design system: the `portfolio-quiet-design-system-{colors,type,components}` skills in `.claude/skills/` and [DESIGN.md](./DESIGN.md). See [CLAUDE.md](./CLAUDE.md) for project rules and the frozen legacy routes.

## Deploy

Deployed on Vercel. `main` auto-deploys to production.
