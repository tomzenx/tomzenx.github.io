import {
  ArrowSketch,
  FrameSketch,
  HeadsSketch,
  NotebookSketch,
  PapersSketch,
} from "./sketches";
import { Reveal } from "@/components/ui/reveal";

const caption = "mx-auto mt-3 max-w-quiet-prose text-quiet-body-sm text-quiet-ink-secondary";
const label = "text-quiet-body font-semibold";
const detail = "mt-1 text-quiet-body-sm text-quiet-ink-secondary";

export function TeamDiagram() {
  return (
    <figure aria-labelledby="team-caption" className="mx-auto my-0 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-4 quiet-md:p-6">
      <div className="mx-auto grid max-w-quiet-content items-center gap-6 text-center quiet-md:grid-cols-3 quiet-md:gap-10">
        <div>
          <HeadsSketch className="mx-auto w-56 max-w-full" />
          <p className={`${label} mt-2`}>Four other designers</p>
          <p className={detail}>Use the system daily</p>
        </div>
        <ArrowSketch kind="both-horizontal" className="mx-auto hidden h-12 w-28 quiet-md:block" />
        <ArrowSketch kind="both-vertical" className="mx-auto h-12 w-8 quiet-md:hidden" />
        <div>
          <PapersSketch kind="build" className="mx-auto w-40 max-w-full" />
          <p className={`${label} mt-2`}>One shared prototype</p>
        </div>
      </div>
      <figcaption id="team-caption" className={caption}>
        One shared prototype, used daily.
      </figcaption>
    </figure>
  );
}

export function IncidentDiagram() {
  const steps = [
    {
      title: "Oversized Figma frame",
      Drawing: FrameSketch,
    },
    {
      title: "Sparse metadata",
      Drawing: NotebookSketch,
    },
    {
      title: "Invented interface",
      Drawing: PapersSketch,
    },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="incident-caption" className="mx-auto my-12 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-6 quiet-md:p-12">
      <ol className="grid gap-6 text-center quiet-md:grid-cols-3 quiet-md:gap-8">
        {steps.map(({ title, Drawing }, index) => (
          <li key={title} className="relative min-w-0">
            <Drawing className="mx-auto w-36 max-w-full" />
            <h3 className="mt-3 text-quiet-h4">{title}</h3>
            {index < steps.length - 1 && (
              <>
                <ArrowSketch kind="across" className="absolute -end-6 top-12 hidden w-12 quiet-md:block" />
                <ArrowSketch kind="down" className="mx-auto mt-4 h-8 w-6 quiet-md:hidden" />
              </>
            )}
          </li>
        ))}
      </ol>
      <figcaption id="incident-caption" className={caption}>
        Failure sequence.
      </figcaption>
    </Reveal>
  );
}

export function ReferenceDiagram() {
  const steps = [
    { title: "Inspect metadata", Drawing: FrameSketch },
    { title: "Retrieve full context", Drawing: NotebookSketch },
    { title: "Build from references", Drawing: PapersSketch },
    { title: "Compare structure", Drawing: NotebookSketch },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="reference-caption" className="mx-auto my-12 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-6 quiet-md:p-12">
      <ol className="grid gap-6 quiet-md:grid-cols-2 quiet-lg:grid-cols-4 quiet-lg:gap-8">
        {steps.map(({ title, Drawing }, index) => (
          <li key={title} className="relative min-w-0 text-center">
            <Drawing className="mx-auto w-36 max-w-full" />
            <h3 className="mt-3 text-quiet-h4">{title}</h3>
            {index < steps.length - 1 && (
              <>
                <ArrowSketch kind="across" className="absolute -end-6 top-12 hidden w-12 quiet-lg:block" />
                <ArrowSketch kind="down" className="mx-auto mt-4 h-8 w-6 quiet-lg:hidden" />
              </>
            )}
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
  return (
    <Reveal as="figure" aria-labelledby="workflow-caption" className="mx-auto my-12 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-6 quiet-md:p-12">
      <div className="mx-auto max-w-quiet-content text-center">
        <HeadsSketch className="mx-auto w-48 max-w-full" />
        <p className={label}>Human direction and approval</p>
        <ArrowSketch kind="down" className="mx-auto my-3 h-8 w-6" />
        <ol className="grid gap-2 text-center quiet-md:grid-cols-4 quiet-md:gap-6">
          {(["Prepare", "Build", "Review", "Improve"] as const).map((stage, index) => (
            <li key={stage} className="relative min-w-0">
              <PapersSketch kind={index === 1 ? "build" : index === 2 ? "review" : "prep"} className="mx-auto w-28 max-w-full" />
              <p className={`${label} mt-2`}>{stage}</p>
              {index < 3 && (
                <>
                  <ArrowSketch kind="across" className="absolute -end-5 top-8 hidden w-10 quiet-md:block" />
                  <ArrowSketch kind="down" className="mx-auto mt-2 h-6 w-5 quiet-md:hidden" />
                </>
              )}
            </li>
          ))}
        </ol>
        <ArrowSketch kind="correction" className="mx-auto mt-4 hidden h-12 w-full quiet-md:block" />
        <p className={`${detail} mt-3`}>Return to Build after review.</p>
      </div>
      <figcaption id="workflow-caption" className={caption}>
        People approve; agents coordinate.
      </figcaption>
    </Reveal>
  );
}
