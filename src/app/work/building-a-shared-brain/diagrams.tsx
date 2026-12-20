import type { ReactNode } from "react";
import {
  ArrowSketch,
  BatchesSketch,
  BuildFromReferenceSketch,
  CompareSketch,
  HeadsSketch,
  MetadataTreeSketch,
  OversizedFrameSketch,
  PersonSketch,
} from "./sketches";
import { Reveal } from "@/components/ui/reveal";

// Small diagram text uses ink (not ink-secondary): 7:1+ on the canvas-alt plate.
const caption = "mx-auto mt-4 max-w-quiet-prose text-center text-quiet-body-sm text-quiet-ink";
const plate = "mx-auto my-12 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-4 quiet-md:p-12";

/** Step label inside a diagram: always <p><strong>, never a heading. */
function Label({ children, small }: { children: ReactNode; small?: boolean }) {
  return (
    <p className={`mt-3 ${small ? "text-quiet-body-sm quiet-md:text-quiet-body" : "text-quiet-body"}`}>
      <strong className="font-semibold">{children}</strong>
    </p>
  );
}

/** Wireframe block: dashed ink outline, existing words only. */
const wire = "rounded-quiet-md border-2 border-dashed border-quiet-ink px-2 py-1.5 text-quiet-body-sm text-quiet-ink";

export function TeamDiagram() {
  const layers = ["onboarding", "documentation", "development", "architecture"] as const;

  return (
    <figure aria-labelledby="team-caption" className="mx-auto my-0 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-4 quiet-md:p-6">
      <div className="mx-auto grid max-w-quiet-content items-center gap-4 text-center quiet-md:grid-cols-[1fr_auto_1fr] quiet-md:gap-10">
        <div>
          <HeadsSketch className="mx-auto w-48 max-w-full quiet-md:w-56" />
          <Label>Four other designers</Label>
        </div>
        <div className="mx-auto text-center">
          <ArrowSketch kind="both-horizontal" className="mx-auto hidden h-12 w-28 quiet-md:block" />
          <ArrowSketch kind="both-vertical" className="mx-auto h-10 w-7 quiet-md:hidden" />
          <p className="text-quiet-body-sm text-quiet-ink">build together</p>
        </div>
        <div>
          <ul role="list" className="mx-auto flex w-56 max-w-full flex-col gap-1.5 text-start">
            {layers.map((layer) => (
              <li
                key={layer}
                className="rounded-quiet-md bg-quiet-canvas px-3 py-1.5 text-quiet-body-sm text-quiet-ink"
              >
                {layer}
              </li>
            ))}
          </ul>
          <Label>One collaborative prototype</Label>
        </div>
      </div>
      <figcaption id="team-caption" className={caption}>
        One collaborative prototype, always up to date.
      </figcaption>
    </figure>
  );
}

export function IncidentDiagram() {
  return (
    <Reveal as="figure" aria-labelledby="incident-caption" className={plate}>
      <ol role="list" className="grid items-end gap-8 quiet-md:grid-cols-[1fr_1fr_1.5fr] quiet-md:gap-10">
        <li className="relative min-w-0 text-center">
          <div className="relative">
            <OversizedFrameSketch className="mx-auto w-36 max-w-full" />
            <ArrowSketch kind="across" className="absolute -end-9 top-1/2 hidden w-10 -translate-y-1/2 quiet-md:block" />
          </div>
          <Label>Oversized Figma frame</Label>
          <p className="sr-only">leads to</p>
          <ArrowSketch kind="down" className="mx-auto mt-3 h-8 w-6 quiet-md:hidden" />
        </li>
        <li className="relative min-w-0 text-center">
          <div className="relative">
            <MetadataTreeSketch className="mx-auto w-36 max-w-full" />
            <ArrowSketch kind="across" className="absolute -end-9 top-1/2 hidden w-10 -translate-y-1/2 quiet-md:block" />
          </div>
          <Label>Sparse metadata</Label>
          <p className="sr-only">leads to</p>
          <ArrowSketch kind="down" className="mx-auto mt-3 h-8 w-6 quiet-md:hidden" />
        </li>
        <li className="min-w-0 text-center">
          <div className="mx-auto flex w-full max-w-64 flex-col gap-2 rounded-quiet-md border-2 border-dashed border-quiet-ink bg-quiet-canvas p-2 text-start">
            <p className={`${wire} py-5`}>hero</p>
            <p className={wire}>statistic card</p>
            <div>
              <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                <span className="h-8 rounded-quiet-md border-2 border-dashed border-quiet-ink" />
                <span className="h-8 rounded-quiet-md border-2 border-dashed border-quiet-ink" />
                <span className="h-8 rounded-quiet-md border-2 border-dashed border-quiet-ink" />
              </div>
              <p className="mt-1 text-quiet-body-sm text-quiet-ink">content cards</p>
            </div>
          </div>
          <Label>Invented interface</Label>
        </li>
      </ol>
      <figcaption id="incident-caption" className={caption}>
        Failure sequence. An oversized frame produced sparse metadata, which produced an invented interface.
      </figcaption>
    </Reveal>
  );
}

export function ReferenceDiagram() {
  const steps = [
    { title: "Inspect metadata", Drawing: () => <MetadataTreeSketch lens className="mx-auto w-36 max-w-full" /> },
    { title: "Retrieve full context", Drawing: () => <BatchesSketch className="mx-auto w-36 max-w-full" /> },
    { title: "Build from references", Drawing: () => <BuildFromReferenceSketch className="mx-auto w-36 max-w-full" /> },
    { title: "Compare structure", Drawing: () => <CompareSketch className="mx-auto w-36 max-w-full" /> },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="reference-caption" className={plate}>
      <ol role="list" className="grid grid-cols-2 gap-x-6 gap-y-8 quiet-lg:grid-cols-4 quiet-lg:gap-x-10">
        {steps.map(({ title, Drawing }, index) => (
          <li key={title} className="min-w-0 text-center">
            <p aria-hidden="true" className="mb-1 text-quiet-body-sm font-semibold text-quiet-ink">{index + 1}</p>
            <div className="relative">
              <Drawing />
              {index < steps.length - 1 && (
                <ArrowSketch
                  kind="across"
                  className={`absolute -end-7 top-1/2 w-8 -translate-y-1/2 quiet-lg:-end-9 quiet-lg:w-10 ${index === 1 ? "hidden quiet-lg:block" : ""}`}
                />
              )}
            </div>
            <Label small>{title}</Label>
            {index < steps.length - 1 && <p className="sr-only">then</p>}
          </li>
        ))}
      </ol>
      <p className="mt-8 text-center text-quiet-body font-semibold">
        A green build confirms code builds, not that the design matches.
      </p>
      <figcaption id="reference-caption" className={caption}>
        Reference check. Inspect, retrieve, build, then compare.
      </figcaption>
    </Reveal>
  );
}

const chip = "rounded-quiet-md bg-quiet-canvas px-3 py-2 text-quiet-body-sm text-quiet-ink";

export function TeamRosterDiagram() {
  const groups = [
    { id: "prepare", name: "Prepare", note: "in parallel", roles: [["Component Scout"], ["Image Manager"], ["Brand Guardian"]] },
    { id: "build", name: "Build", note: "from the assembled spec", roles: [["Engineer"]] },
    {
      id: "review",
      name: "Review",
      note: "report only",
      roles: [["Designer"], ["Brand Guardian", true], ["Component Scout", true], ["Reviewer"]],
    },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="roster-caption" className={plate}>
      <div className="mx-auto max-w-3xl text-center">
        <PersonSketch className="mx-auto h-14 w-12" />
        <Label>People: direction and approval</Label>
        <ArrowSketch kind="both-vertical" className="mx-auto my-2 h-8 w-6" />
        <p className="sr-only">talk the task through with</p>
        <div className="mx-auto w-fit max-w-full rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas px-6 py-3">
          <p className="text-quiet-body font-semibold">Dexter, the orchestrator</p>
          <p className="mt-1 text-quiet-body-sm text-quiet-ink">Plans with you, asks questions, grades the criteria</p>
        </div>
        <ArrowSketch kind="down" className="mx-auto my-2 h-8 w-6" />
        <ol role="list" className="grid gap-4 text-start quiet-md:grid-cols-3 quiet-md:gap-0">
          {groups.map((group, index) => (
            <li key={group.name} className="relative min-w-0 quiet-md:px-6">
              {index < groups.length - 1 && (
                <ArrowSketch kind="across" className="absolute -end-3 top-3 hidden h-5 w-6 quiet-md:block" />
              )}
              <p id={`roster-${group.id}`} className="text-quiet-body">
                <strong className="font-semibold">{group.name}</strong>
              </p>
              <p className="mb-2 text-quiet-body-sm text-quiet-ink">{group.note}</p>
              <ul role="list" aria-labelledby={`roster-${group.id}`} className="flex flex-col gap-1.5">
                {group.roles.map(([role, again]) => (
                  <li key={role} className={chip}>
                    {role}
                    {again && <span className="sr-only"> (checks again)</span>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="mt-3 hidden quiet-md:grid quiet-md:grid-cols-3">
          <div className="relative col-span-2 col-start-2 mx-[25%] h-8 rounded-b-quiet-md border-x-2 border-b-2 border-quiet-ink">
            <ArrowSketch kind="down" className="absolute -start-[7px] -top-5 h-6 w-4 -translate-x-px rotate-180" />
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3 text-quiet-body-sm text-quiet-ink quiet-md:mt-2">
          <ArrowSketch kind="across" className="h-5 w-10 rotate-180 quiet-md:hidden" />
          <p>Blocking findings return to Build until the work passes.</p>
        </div>
      </div>
      <figcaption id="roster-caption" className={caption}>
        Dexter plans the task with you, hands work to six specialists, and grades the result. Review sends blocking findings back to Build.
      </figcaption>
    </Reveal>
  );
}

export function EnforcementDiagram() {
  const rows = [
    { found: "A hand-set color", fix: "A semantic color token", by: "Brand Guardian" },
    { found: "A literal font size", fix: "A text style", by: "Brand Guardian" },
    { found: "Arbitrary spacing", fix: "A step on the 4px grid", by: "Brand Guardian" },
    { found: "A component built by hand", fix: "The published component", by: "Component Scout" },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="enforce-caption" className={plate}>
      <ul role="list" className="mx-auto flex max-w-3xl flex-col gap-4 quiet-md:gap-3">
        {rows.map((row) => (
          <li key={row.found} className="grid items-center gap-2 rounded-quiet-lg bg-quiet-canvas p-3 text-center quiet-md:grid-cols-[1fr_auto_1fr_auto] quiet-md:gap-4 quiet-md:bg-transparent quiet-md:p-0 quiet-md:text-start">
            <p className={`${wire} text-quiet-body`}>{row.found}</p>
            <ArrowSketch kind="across" className="mx-auto hidden h-6 w-10 quiet-md:block" />
            <ArrowSketch kind="down" className="mx-auto h-6 w-5 quiet-md:hidden" />
            <p className="rounded-quiet-md bg-quiet-canvas px-3 py-1.5 text-quiet-body text-quiet-ink"><span className="sr-only">Replaced by </span>{row.fix}</p>
            <p className="text-quiet-body-sm font-semibold text-quiet-ink"><span className="sr-only">Checked by </span>{row.by}</p>
          </li>
        ))}
      </ul>
      <figcaption id="enforce-caption" className={caption}>
        Each flagged value, what the agents require instead, and which agent checks it.
      </figcaption>
    </Reveal>
  );
}

export function ComponentDocDiagram() {
  const sections = [
    "Overview",
    "Props and variants",
    "Named layers: slots, exports, text",
    "Variant states, each linked to the design",
    "Usage guidance: do and don’t",
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="doc-caption" className={plate}>
      <div className="mx-auto grid max-w-3xl items-center gap-4 quiet-md:grid-cols-[1.4fr_auto_1fr] quiet-md:gap-8">
        <div className="rounded-quiet-md border-2 border-dashed border-quiet-ink bg-quiet-canvas p-4 text-start">
          <p className="text-quiet-body">
            <strong className="font-semibold">component-name.md</strong>
          </p>
          <ul role="list" className="mt-3 flex flex-col gap-2">
            {sections.map((section) => (
              <li key={section} className="border-t border-quiet-ink pt-2 text-quiet-body-sm text-quiet-ink">
                {section}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-center">
          <ArrowSketch kind="across" className="mx-auto hidden h-10 w-20 quiet-md:block" />
          <ArrowSketch kind="down" className="mx-auto h-8 w-6 quiet-md:hidden" />
          <p className="text-quiet-body-sm text-quiet-ink">Engineer reads it</p>
        </div>
        <div className="rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas p-4 text-start">
          <p className="text-quiet-body">
            <strong className="font-semibold">Published component</strong>
          </p>
          <div className="mt-3 flex flex-col gap-2" aria-hidden="true">
            <p className={wire}>slot</p>
            <p className={wire}>text</p>
            <p className={wire}>export</p>
          </div>
          <p className="mt-2 text-quiet-body-sm text-quiet-ink">Named layers match the file.</p>
        </div>
      </div>
      <figcaption id="doc-caption" className={caption}>
        One markdown file per component. The Engineer reads it, then uses the published component.
      </figcaption>
    </Reveal>
  );
}
