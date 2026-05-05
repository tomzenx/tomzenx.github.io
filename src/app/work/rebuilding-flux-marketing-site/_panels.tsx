/**
 * Brand showcase for the Flux case study System section.
 * Editorial framing in the portfolio's voice (gold + Playfair + cream-on-dark);
 * specimens carry Flux's actual design tokens.
 */

import { Reveal } from "@/components/ui/reveal";

const FONT_DISPLAY = "var(--font-manrope, 'Manrope', sans-serif)";
const FONT_MONO = "var(--font-geist-mono, 'Geist Mono', ui-monospace, monospace)";

const FLUX = {
  bg1: "#04131a",
  bg2: "#061b24",
  picton: "#24ace7",
  slime: "#67ff5a",
  tangerine: "#e78224",
  magenta: "#d90368",
  violet: "#8f00ff",
  neutral: "#99a1af",
};

/* ─── Plate framing — nested under the section H2 ─────────────── */

function PlateHeader({
  num,
  eyebrow,
  heading,
  lede,
}: {
  num: string;
  eyebrow: string;
  heading: React.ReactNode;
  lede: string;
}) {
  return (
    <div className="mb-10 max-[600px]:mb-8">
      <Reveal className="mb-4 flex items-baseline gap-3 text-[10px] uppercase tracking-[3px] text-text-faint">
        <span className="text-gold-label">{num}</span>
        <span className="h-px w-6 bg-gold/30" />
        <span>{eyebrow}</span>
      </Reveal>
      <Reveal
        as="h3"
        delay={0.08}
        className="mb-3 font-serif text-[clamp(22px,2.2vw,30px)] font-normal italic leading-[1.2] tracking-[-0.5px] text-cream"
      >
        {heading}
      </Reveal>
      <Reveal
        as="p"
        delay={0.15}
        className="max-w-[520px] text-[14px] leading-[1.7] text-text-muted"
      >
        {lede}
      </Reveal>
    </div>
  );
}

function PlateRule() {
  return (
    <div className="my-14 flex items-center gap-4 max-[600px]:my-10">
      <div className="h-px flex-1 bg-cream/8" />
      <span className="text-[10px] uppercase tracking-[3px] text-text-faint">·</span>
      <div className="h-px flex-1 bg-cream/8" />
    </div>
  );
}

/* ─── Public showcase ─────────────────────────────────────────── */

export function BrandShowcase() {
  return (
    <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
      <Reveal direction="scale" delay={0.05}>
        <div
          className="rounded-lg p-14 max-[900px]:p-9 max-[600px]:p-6"
          style={{
            background: "rgba(255,255,255,0.035)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
          }}
        >
          <ColorPlate />
          <PlateRule />
          <TypePlate />
          <PlateRule />
          <ComponentsPlate />
        </div>
      </Reveal>
    </div>
  );
}

/* ─── Plate I — Color ─────────────────────────────────────────── */

function ColorPlate() {
  const accents: Array<{ name: string; hex: string; rgb: string }> = [
    { name: "Picton Blue", hex: "#24ACE7", rgb: "36,172,231" },
    { name: "Slime", hex: "#67FF5A", rgb: "103,255,90" },
    { name: "Tangerine", hex: "#E78224", rgb: "231,130,36" },
    { name: "Dogwood Rose", hex: "#D90368", rgb: "217,3,104" },
    { name: "Violet", hex: "#8F00FF", rgb: "143,0,255" },
  ];

  return (
    <section>
      <PlateHeader
        num="i."
        eyebrow="Color"
        heading={
          <>
            A palette tuned to <span className="text-gold">code-first</span>.
          </>
        }
        lede="One accent per section, never within. Five hues that rotate across the surface to keep each chapter visually distinct."
      />

      {/* Featured accent row */}
      <Reveal delay={0.18}>
        <div className="grid grid-cols-5 gap-3 max-[900px]:grid-cols-3 max-[600px]:grid-cols-2">
          {accents.map((a) => (
            <div key={a.name} className="flex flex-col">
              <div
                className="aspect-[4/3] w-full rounded-md"
                style={{
                  background: a.hex,
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                }}
              />
              <div
                className="mt-3 text-cream"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 600,
                  fontSize: 13,
                  letterSpacing: "-0.01em",
                  lineHeight: 1.2,
                }}
              >
                {a.name}
              </div>
              <div
                className="mt-0.5 text-text-muted"
                style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: 0 }}
              >
                {a.hex}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Secondary: surfaces + tints — bottom-aligned so tints sit flush */}
      <Reveal delay={0.25}>
        <div className="mt-10 grid grid-cols-12 items-end gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-8">
          {/* Surfaces */}
          <div className="col-span-5 max-[900px]:col-span-1">
            <div className="mb-3 text-[10px] uppercase tracking-[3px] text-text-faint">
              Surfaces
            </div>
            <div className="flex flex-col gap-2">
              <SurfaceTile name="Deep Space" hex="#04131A" role="primary background" color={FLUX.bg1} />
              <SurfaceTile name="Navy Blue" hex="#061B24" role="secondary background" color={FLUX.bg2} />
            </div>
          </div>

          {/* Tints */}
          <div className="col-span-7 flex flex-col max-[900px]:col-span-1">
            <div className="mb-3 text-[10px] uppercase tracking-[3px] text-text-faint">
              Tint Fills · 5 stops
            </div>
            <div className="grid grid-cols-5 gap-2">
              {accents.map((a) => (
                <div key={a.name} className="flex flex-col gap-1">
                  <div
                    className="text-[9px] uppercase tracking-[1.5px] text-text-muted"
                    style={{ fontFamily: FONT_MONO }}
                  >
                    {a.name.split(" ")[0]}
                  </div>
                  <div className="overflow-hidden rounded-[3px]">
                    <div className="grid grid-rows-5 gap-px">
                      {[0.06, 0.12, 0.2, 0.32, 0.55].map((alpha) => (
                        <div
                          key={alpha}
                          className="h-3"
                          style={{ background: `rgba(${a.rgb},${alpha})` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function SurfaceTile({
  name,
  hex,
  role,
  color,
}: {
  name: string;
  hex: string;
  role: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-md px-4 py-3" style={{ background: "rgba(255,255,255,0.025)" }}>
      <div
        className="h-10 w-10 shrink-0 rounded-[5px]"
        style={{ background: color, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
      />
      <div className="flex-1">
        <div
          className="text-cream"
          style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 13, lineHeight: 1.2, letterSpacing: "-0.01em" }}
        >
          {name}
        </div>
        <div className="mt-0.5 flex items-baseline gap-2">
          <span className="text-text-muted" style={{ fontFamily: FONT_MONO, fontSize: 10 }}>
            {hex}
          </span>
          <span className="text-text-faint" style={{ fontSize: 9 }}>·</span>
          <span className="text-text-muted" style={{ fontSize: 10, fontStyle: "italic" }}>
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Plate II — Type ─────────────────────────────────────────── */

function TypePlate() {
  return (
    <section>
      <PlateHeader
        num="ii."
        eyebrow="Type"
        heading={
          <>
            <span className="text-gold">Manrope</span> for marketing,{" "}
            <span className="text-gold">Geist Mono</span> for everything else.
          </>
        }
        lede="Two voices, one system. Manrope carries display surfaces; Geist Mono carries body, technical UI, and labels."
      />

      {/* Display sample — own line */}
      <Reveal delay={0.18}>
        <div className="mb-3 flex items-baseline justify-between gap-6 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-2">
          <div
            className="text-cream"
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: "clamp(36px,5vw,72px)",
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
            }}
          >
            Conquer the chaos.
          </div>
          <div className="shrink-0 text-right text-[10px] uppercase tracking-[3px] text-text-faint max-[600px]:text-left">
            Manrope ExtraBold · 64/74
          </div>
        </div>
      </Reveal>

      {/* Sub-display in Picton — own line */}
      <Reveal delay={0.22}>
        <div className="mb-12 flex items-baseline justify-between gap-6 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-2">
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 600,
              fontSize: "clamp(20px,2.6vw,38px)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: FLUX.picton,
            }}
          >
            Lead with code-first clarity.
          </div>
          <div className="shrink-0 text-right text-[10px] uppercase tracking-[3px] text-text-faint max-[600px]:text-left">
            Manrope SemiBold · 56/60
          </div>
        </div>
      </Reveal>

      {/* Body sample — own line */}
      <Reveal delay={0.28}>
        <div className="grid grid-cols-12 gap-6 max-[900px]:grid-cols-1">
          <div className="col-span-9 max-[900px]:col-span-1">
            <p
              className="text-text-light"
              style={{
                fontFamily: FONT_MONO,
                fontWeight: 400,
                fontSize: 15,
                lineHeight: 1.7,
                maxWidth: 640,
              }}
            >
              Flux analyzes commits, pull requests, and repository activity to give you an
              objective view of actual work — not reported work.
            </p>
            <p
              className="mt-2 text-text-muted"
              style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.6 }}
            >
              No tickets. No tagging. No overhead.
            </p>
          </div>
          <div className="col-span-3 max-[900px]:col-span-1">
            <div className="text-[10px] uppercase tracking-[3px] text-text-faint">
              Body
              <br />
              Geist Mono · 16/26
            </div>
          </div>
        </div>
      </Reveal>

      {/* Compact ladder */}
      <Reveal delay={0.34}>
        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-3 max-[600px]:grid-cols-1">
          {[
            { label: "H2", samp: "Ground-truth intelligence.", size: "clamp(16px,1.9vw,28px)", weight: 600, family: FONT_DISPLAY, meta: "40 / 46" },
            { label: "H3", samp: "AI-accelerated engineering.", size: "clamp(14px,1.6vw,22px)", weight: 600, family: FONT_DISPLAY, meta: "32 / 38" },
            { label: "H4", samp: "Velocity and momentum.", size: "clamp(13px,1.3vw,18px)", weight: 500, family: FONT_DISPLAY, meta: "24 / 32" },
            { label: "Caption", samp: "Built for engineering leaders of GitHub Cloud organizations with 50+ engineers.", size: "12px", weight: 400, family: FONT_MONO, meta: "13 / 18" },
          ].map((row) => (
            <div key={row.label} className="contents">
              <div className="col-span-2 self-center text-[10px] uppercase tracking-[3px] text-gold-label max-[600px]:col-span-1">
                {row.label}
              </div>
              <div className="col-span-8 self-center max-[600px]:col-span-1">
                <span
                  className="text-cream"
                  style={{
                    fontFamily: row.family,
                    fontWeight: row.weight,
                    fontSize: row.size,
                    letterSpacing: "-0.015em",
                    lineHeight: 1.2,
                  }}
                >
                  {row.samp}
                </span>
              </div>
              <div className="col-span-2 self-center text-right text-[10px] tracking-[1px] text-text-faint max-[600px]:col-span-1 max-[600px]:text-left" style={{ fontFamily: FONT_MONO }}>
                {row.meta}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ─── Plate III — Components ──────────────────────────────────── */

function ComponentsPlate() {
  return (
    <section>
      <PlateHeader
        num="iii."
        eyebrow="Components"
        heading={
          <>
            Primitives composed into the <span className="text-gold">surface</span>.
          </>
        }
        lede="Every CTA inherits its section accent — the rule, made physical. Buttons, tags, cards, and chrome built from the same five-color rotation."
      />

      {/* Buttons — featured, fewer */}
      <Reveal delay={0.18}>
        <div className="grid grid-cols-12 gap-6 max-[900px]:grid-cols-1">
          <div className="col-span-2 self-center text-[10px] uppercase tracking-[3px] text-gold-label max-[900px]:col-span-1">
            Buttons
          </div>
          <div className="col-span-10 flex flex-wrap items-center gap-3 max-[900px]:col-span-1">
            <FluxButton color={FLUX.slime} fg={FLUX.bg1}>Explore Sandbox →</FluxButton>
            <FluxButton color={FLUX.picton} fg={FLUX.bg1}>Schedule Demo</FluxButton>
            <FluxButton color={FLUX.tangerine} fg={FLUX.bg1}>Read the Guide</FluxButton>
            <FluxButton color={FLUX.picton} ghost>Learn More</FluxButton>
            <FluxButton color={FLUX.slime} ghost compact>Schedule Demo</FluxButton>
          </div>
        </div>
      </Reveal>

      <div className="my-10 h-px w-full bg-cream/5" />

      {/* Tags */}
      <Reveal delay={0.22}>
        <div className="grid grid-cols-12 gap-6 max-[900px]:grid-cols-1">
          <div className="col-span-2 self-center text-[10px] uppercase tracking-[3px] text-gold-label max-[900px]:col-span-1">
            Tags
          </div>
          <div className="col-span-10 flex flex-wrap items-center gap-2 max-[900px]:col-span-1">
            <Pill color={FLUX.picton}>Leadership</Pill>
            <Pill color={FLUX.violet} text="#c388ff">Product</Pill>
            <Pill color={FLUX.slime}>Engineering</Pill>
            <Pill color={FLUX.tangerine}>Field Notes</Pill>
            <Pill color={FLUX.magenta} text="#ff5fa7">Cobalt</Pill>
            <Pill color={FLUX.neutral} text="rgba(255,255,255,0.7)">Coming Soon</Pill>
          </div>
        </div>
      </Reveal>

      <div className="my-10 h-px w-full bg-cream/5" />

      {/* Cards — 3-up */}
      <Reveal delay={0.26}>
        <div className="grid grid-cols-12 gap-6 max-[900px]:grid-cols-1">
          <div className="col-span-2 max-[900px]:col-span-1">
            <div className="text-[10px] uppercase tracking-[3px] text-gold-label">Cards</div>
            <div className="mt-2 text-[11px] leading-snug text-text-muted">
              Eyebrow + accent hairline; CTA inherits accent.
            </div>
          </div>
          <div className="col-span-10 grid grid-cols-3 gap-4 max-[900px]:col-span-1 max-[900px]:grid-cols-1">
            <FluxCard
              accent={FLUX.tangerine}
              eyebrow="QUESTION"
              num="04"
              title="How is AI changing my engineering velocity?"
              body="Quantifies AI-assisted PR throughput against historical baselines."
              divider="flux.answer()"
              link="View answer →"
            />
            <FluxCard
              accent={FLUX.picton}
              eyebrow="CUSTOMER STORY"
              title="Cobalt across 225 repos."
              body="Garon inherited a sprawling org with no estate-wide visibility — Flux gave him ground truth in days."
              link="Read the full story →"
            />
            <FluxCard
              accent={FLUX.magenta}
              eyebrow="FAQ · 03"
              title="Is Flux slowing my developers down?"
              body="No GitHub login. Zero-config sandbox pre-populated with real open-source data."
              link="More questions →"
            />
          </div>
        </div>
      </Reveal>

      <div className="my-10 h-px w-full bg-cream/5" />

      {/* Chrome — chart, stat, nav */}
      <Reveal delay={0.3}>
        <div className="grid grid-cols-12 gap-6 max-[900px]:grid-cols-1">
          <div className="col-span-2 max-[900px]:col-span-1">
            <div className="text-[10px] uppercase tracking-[3px] text-gold-label">Chrome</div>
            <div className="mt-2 text-[11px] leading-snug text-text-muted">
              Chart series, stat treatment, navigation.
            </div>
          </div>
          <div className="col-span-10 grid grid-cols-[1.3fr_1fr_1fr] gap-4 max-[900px]:col-span-1 max-[900px]:grid-cols-1">
            <MiniChart />
            <StatCard />
            <NavChrome />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ─── Atoms ───────────────────────────────────────────────────── */

function FluxButton({
  children,
  color,
  fg,
  ghost,
  compact,
}: {
  children: React.ReactNode;
  color: string;
  fg?: string;
  ghost?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-2"
      style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: 600,
        fontSize: compact ? 12 : 14,
        padding: compact ? "8px 14px" : "12px 20px",
        borderRadius: compact ? 6 : 12,
        border: ghost ? `1px solid ${color}` : "1px solid transparent",
        background: ghost ? "transparent" : color,
        color: ghost ? color : fg ?? "#fff",
      }}
    >
      {children}
    </span>
  );
}

function Pill({
  children,
  color,
  text,
}: {
  children: React.ReactNode;
  color: string;
  text?: string;
}) {
  const rgba = (alpha: number) => {
    const c = color.replace("#", "");
    const r = parseInt(c.slice(0, 2), 16);
    const g = parseInt(c.slice(2, 4), 16);
    const b = parseInt(c.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };
  return (
    <span
      className="inline-flex items-center rounded-full border uppercase"
      style={{
        fontFamily: FONT_MONO,
        fontWeight: 500,
        fontSize: 11,
        padding: "5px 12px",
        letterSpacing: "0.15em",
        background: rgba(0.14),
        borderColor: rgba(0.42),
        color: text ?? color,
      }}
    >
      {children}
    </span>
  );
}

function FluxCard({
  accent,
  eyebrow,
  num,
  title,
  body,
  divider,
  link,
}: {
  accent: string;
  eyebrow: string;
  num?: string;
  title: string;
  body: string;
  divider?: string;
  link: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-md p-5"
      style={{
        background: "rgba(255,255,255,0.04)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-px" style={{ background: accent }} />
      <div
        className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[3px]"
        style={{ fontFamily: FONT_MONO, color: accent }}
      >
        <span>{eyebrow}</span>
        {num && <span style={{ color: "rgba(255,255,255,0.35)" }}>{num}</span>}
      </div>
      <div
        className="mb-2 text-cream leading-snug"
        style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 14, letterSpacing: "-0.01em" }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 11,
          color: "rgba(255,255,255,0.7)",
          lineHeight: 1.6,
        }}
      >
        {body}
      </div>
      {divider && (
        <div
          className="mt-3 border-t border-dashed pt-2 text-[9px] uppercase tracking-[1px]"
          style={{ borderColor: "rgba(255,255,255,0.08)", fontFamily: FONT_MONO, color: "rgba(255,255,255,0.35)" }}
        >
          <span style={{ color: accent }}>{divider}</span>
        </div>
      )}
      <div
        className="mt-2 text-[12px]"
        style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, color: accent }}
      >
        {link}
      </div>
    </div>
  );
}

function MiniChart() {
  const cols = [
    [1, 1.3, 2.5, 5],
    [1, 1.5, 2.4, 5.5],
    [0.8, 1.6, 2, 6.2],
    [0.6, 1.4, 2.4, 6.6],
    [0.5, 1.2, 2, 7.5],
    [0.5, 1, 1.8, 8],
  ];
  const series = [FLUX.magenta, FLUX.tangerine, FLUX.slime, FLUX.picton];
  return (
    <div
      className="rounded-md p-4"
      style={{ background: "rgba(255,255,255,0.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
    >
      <div
        className="mb-2 text-cream"
        style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 12 }}
      >
        Actual Work Breakdown
      </div>
      <div className="flex h-16 items-end gap-1.5">
        {cols.map((col, i) => (
          <div key={i} className="flex flex-1 flex-col overflow-hidden rounded-t-[3px]">
            {col.map((flex, j) => (
              <div key={j} style={{ flex, background: series[j] }} />
            ))}
          </div>
        ))}
      </div>
      <div
        className="mt-2 flex flex-wrap gap-2 text-[9px]"
        style={{ fontFamily: FONT_MONO, color: "rgba(255,255,255,0.5)" }}
      >
        {[
          { c: FLUX.picton, l: "Feature" },
          { c: FLUX.slime, l: "Maint." },
          { c: FLUX.tangerine, l: "Debt" },
          { c: FLUX.magenta, l: "Risk" },
        ].map((it) => (
          <span key={it.l} className="inline-flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: it.c }} />
            {it.l}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatCard() {
  return (
    <div
      className="rounded-md p-4"
      style={{ background: "rgba(255,255,255,0.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
    >
      <div
        className="mb-2 text-[10px] uppercase tracking-[3px]"
        style={{ fontFamily: FONT_MONO, color: "rgba(255,255,255,0.5)" }}
      >
        Stat treatment
      </div>
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 800,
          fontSize: 44,
          color: FLUX.tangerine,
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        225
      </div>
      <div
        className="mt-2"
        style={{ fontFamily: FONT_MONO, fontSize: 11, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}
      >
        GitHub repos analyzed without a single config.
      </div>
    </div>
  );
}

function NavChrome() {
  return (
    <div
      className="flex flex-col gap-2 rounded-md p-4"
      style={{ background: "rgba(255,255,255,0.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
    >
      <div
        className="flex items-center gap-2"
        style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 13, letterSpacing: "0.18em" }}
      >
        <span style={{ color: FLUX.picton }}>●</span> FLUX
      </div>
      <div
        className="flex flex-wrap items-center gap-2 text-[10px]"
        style={{ fontFamily: FONT_MONO, color: "rgba(255,255,255,0.5)" }}
      >
        <span style={{ color: "rgba(255,255,255,0.92)", borderBottom: `1px solid ${FLUX.picton}`, paddingBottom: 2 }}>
          /why-code-first
        </span>
        <span>/product</span>
        <span>/blog</span>
      </div>
      <div className="mt-1 flex gap-2">
        <FluxButton color={FLUX.picton} ghost compact>Demo</FluxButton>
        <FluxButton color={FLUX.slime} fg={FLUX.bg1} compact>Sandbox</FluxButton>
      </div>
    </div>
  );
}
