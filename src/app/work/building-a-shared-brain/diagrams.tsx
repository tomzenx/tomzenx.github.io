import type { ReactNode } from "react";
import {
  ArrowSketch,
  BatchesSketch,
  BuildFromReferenceSketch,
  CodePageSketch,
  CompareSketch,
  GateSketch,
  HeadsSketch,
  MetadataTreeSketch,
  NotebookWriteSketch,
  OversizedFrameSketch,
  PersonSketch,
  PlanSketch,
  ReviewSketch,
  WorkflowLoopSketch,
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
        <ArrowSketch kind="both-horizontal" className="mx-auto hidden h-12 w-28 quiet-md:block" />
        <ArrowSketch kind="both-vertical" className="mx-auto h-10 w-7 quiet-md:hidden" />
        <div>
          <ul role="list" className="mx-auto flex w-56 max-w-full flex-col gap-1.5 text-start">
            {layers.map((layer, index) => (
              <li
                key={layer}
                className={`rounded-quiet-md bg-quiet-canvas px-3 py-1.5 text-quiet-body-sm text-quiet-ink ${index % 2 ? "ms-4" : "me-4"}`}
              >
                {layer}
              </li>
            ))}
          </ul>
          <Label>One shared prototype</Label>
        </div>
      </div>
      <figcaption id="team-caption" className={caption}>
        One shared prototype, used daily.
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
            <OversizedFrameSketch className="mx-auto w-28 max-w-full quiet-md:w-40" />
            <ArrowSketch kind="across" className="absolute -end-10 top-1/2 hidden w-12 -translate-y-1/2 quiet-md:block" />
          </div>
          <Label>Oversized Figma frame</Label>
          <ArrowSketch kind="down" className="mx-auto mt-3 h-8 w-6 quiet-md:hidden" />
        </li>
        <li className="relative min-w-0 text-center">
          <div className="relative">
            <MetadataTreeSketch className="mx-auto w-28 max-w-full quiet-md:w-40" />
            <ArrowSketch kind="across" className="absolute -end-10 top-1/2 hidden w-12 -translate-y-1/2 quiet-md:block" />
          </div>
          <Label>Sparse metadata</Label>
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
        Failure sequence.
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
          </li>
        ))}
      </ol>
      <p className="mt-8 text-center text-quiet-body font-semibold">
        A green build confirms code builds, not that the design matches.
      </p>
      <figcaption id="reference-caption" className={caption}>
        Reference check.
      </figcaption>
    </Reveal>
  );
}

export function AgentWorkflowDiagram() {
  const stages = [
    { stage: "Prepare", Drawing: PlanSketch },
    { stage: "Build", Drawing: CodePageSketch },
    { stage: "Review", Drawing: ReviewSketch },
    { stage: "Improve", Drawing: NotebookWriteSketch },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="workflow-caption" className={plate}>
      <div className="mx-auto max-w-2xl text-center">
        <PersonSketch className="mx-auto h-14 w-12" />
        <Label>Human direction and approval</Label>
        <ArrowSketch kind="down" className="mx-auto my-2 h-8 w-6" />
        <ol role="list" className="grid grid-cols-4">
          {stages.map(({ stage, Drawing }, index) => (
            <li key={stage} className="min-w-0 px-0.5">
              <div className="relative">
                <Drawing className="mx-auto w-[80%]" />
                {index < 3 && (
                  <ArrowSketch kind="across" className="absolute -end-[19%] top-1/2 w-[38%] -translate-y-1/2" />
                )}
                {index === 2 && (
                  <GateSketch className="absolute -end-[10%] top-1/2 w-[20%] -translate-y-1/2" />
                )}
              </div>
              <Label small>{stage}</Label>
            </li>
          ))}
        </ol>
        <WorkflowLoopSketch className="mx-auto mt-1 w-full" />
        <p className="mt-3 text-quiet-body-sm text-quiet-ink">Return to Build after review.</p>
      </div>
      <figcaption id="workflow-caption" className={caption}>
        People approve; agents coordinate.
      </figcaption>
    </Reveal>
  );
}
