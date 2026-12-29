import { Reveal } from "@/components/ui/reveal";
import { Label, PersonSketch, caption, plate } from "@/components/case-study/sketch-kit";
import { Window } from "./role-views";

// Process figures for the hiring study. Words come from the page copy; the
// only new text is labels and captions. Drawings are decorative. Dashed means
// "incomplete or missing" and nothing else.

const card = "rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas p-2";
const bar = "h-1.5 rounded-full bg-quiet-ink";

function Card({ missing }: { missing?: boolean }) {
  return (
    <span className={`block ${card}`}>
      <span className={`block ${bar} w-2/3`} />
      <span className={`mt-1.5 block ${bar} w-full opacity-40`} />
      {missing ? (
        <span className="mt-1.5 block h-3 rounded-quiet-md border-2 border-dashed border-quiet-ink" />
      ) : (
        <span className={`mt-1.5 block ${bar} w-1/2 opacity-40`} />
      )}
    </span>
  );
}

export function IncompleteStatesDiagram() {
  const states = [
    { id: "two", label: "Two items", count: 2, missing: false },
    { id: "ten", label: "Ten items", count: 10, missing: false },
    { id: "missing", label: "A missing field", count: 1, missing: true },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="states-caption" className={plate}>
      <ul
        role="list"
        className="mx-auto grid max-w-3xl gap-8 text-center quiet-md:grid-cols-3 quiet-md:gap-6"
      >
        {states.map((state) => (
          <li key={state.id} className="flex min-w-0 flex-col">
            <div className="flex flex-1 items-center">
              <div className="mx-auto w-full max-w-56">
                <Window bare>
                  <div
                    className={`grid gap-1.5 ${state.count === 10 ? "grid-cols-2 quiet-md:grid-cols-5" : state.count === 2 ? "grid-cols-2" : "grid-cols-1"}`}
                  >
                    {Array.from({ length: state.count }, (_, i) => (
                      <Card key={i} missing={state.missing} />
                    ))}
                  </div>
                </Window>
              </div>
            </div>
            <Label small>{state.label}</Label>
          </li>
        ))}
      </ul>
      <figcaption id="states-caption" className={caption}>
        One template, designed to work with two items, ten, or a missing field. Dashed
        outlines mark a missing field. Each component came with content guidelines and character counts.
      </figcaption>
    </Reveal>
  );
}

// ── Tangled sources (first figure) ─────────────────────────────────────────
// The three roles sit together in a circle; the five sources surround it and
// every node is wired to every other, so the mesh itself shows the confusion.
// Labels are HTML, the lines are decorative. Positions are percentages of the
// stage, set per breakpoint through CSS vars.

const tangleRoles = ["Recruiters", "Hiring managers", "Interviewers"] as const;
const tangleSources = [
  { label: "SharePoint sites for leaders and recruiters", m: [24, 6], d: [22, 10] },
  { label: "Separate SharePoint sites for hiring managers", m: [76, 6], d: [78, 10] },
  { label: "Email threads", m: [24, 94], d: [13, 50] },
  { label: "Document repositories", m: [76, 94], d: [87, 50] },
  { label: "Sites around the internet", m: [62, 22], d: [50, 91] },
] as const;
const CENTER = [50, 50] as const;

type Pt = readonly [number, number];
const points = (bp: "m" | "d"): Pt[] => [...tangleSources.map((s) => s[bp] as Pt), CENTER];

function links(n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j]);
  return out;
}

// A gentle bow on every line so the mesh looks hand-drawn, not ruled.
function linkPath(a: Pt, b: Pt, k: number) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const bow = (((k * 7) % 5) - 2) * 5 || 8;
  return `M${a[0]} ${a[1]} Q${mx + bow} ${my - bow} ${b[0]} ${b[1]}`;
}

function Mesh({ bp, className }: { bp: "m" | "d"; className: string }) {
  const pts = points(bp);
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={`${className} absolute inset-0 h-full w-full overflow-visible text-quiet-ink`}
    >
      {links(pts.length).map(([i, j], k) => (
        <path key={`${i}-${j}`} d={linkPath(pts[i], pts[j], k)} vectorEffect="non-scaling-stroke" opacity="0.6" />
      ))}
    </svg>
  );
}

export function TangledSourcesDiagram() {
  return (
    <figure
      aria-labelledby="tangle-caption"
      className="mx-auto my-12 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-4 quiet-md:p-12"
    >
      <div className="relative mx-auto h-[42rem] max-w-4xl quiet-md:h-[30rem]">
        <Mesh bp="m" className="quiet-md:hidden" />
        <Mesh bp="d" className="hidden quiet-md:block" />
        <ul role="list">
          {tangleSources.map((source) => (
            <li
              key={source.label}
              style={
                {
                  "--mx": `${source.m[0]}%`,
                  "--my": `${source.m[1]}%`,
                  "--dx": `${source.d[0]}%`,
                  "--dy": `${source.d[1]}%`,
                } as React.CSSProperties
              }
              className="absolute left-[var(--mx)] top-[var(--my)] z-10 w-36 -translate-x-1/2 -translate-y-1/2 rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas px-3 py-1.5 text-start text-quiet-body-sm text-quiet-ink quiet-md:left-[var(--dx)] quiet-md:top-[var(--dy)] quiet-md:w-56"
            >
              {source.label}
            </li>
          ))}
        </ul>
        <div className="absolute left-1/2 top-1/2 z-10 flex size-64 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-quiet-ink bg-quiet-canvas quiet-md:size-[19rem]">
          <ul role="list" className="flex">
            {tangleRoles.map((role) => (
              <li key={role} className="flex w-[4.6rem] flex-col items-center text-center quiet-md:w-[5.5rem]">
                <span aria-hidden="true" className="text-quiet-h3 leading-none text-quiet-ink">
                  ?
                </span>
                <PersonSketch className="h-12 w-10 text-quiet-ink quiet-md:h-14 quiet-md:w-11" />
                <p className="mt-1 text-xs quiet-md:text-quiet-body-sm">
                  <strong className="font-semibold">{role}</strong>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption id="tangle-caption" className={caption}>
        Recruiters, hiring managers, and interviewers each had to piece hiring information together
        from scattered sites, threads, and documents, any of which could be outdated, wrong, or
        conflicting.
      </figcaption>
    </figure>
  );
}
