import { Reveal } from "@/components/ui/reveal";
import {
  ArrowSketch,
  Label,
  caption,
  plate,
  wire,
} from "@/components/case-study/sketch-kit";

// Process figures for the hiring study. Words come from the page copy; the
// only new text is labels and captions. Drawings are decorative.

export function ScatteredToOneDiagram() {
  const sources = [
    "SharePoint sites",
    "Email threads",
    "Tribal knowledge",
  ] as const;
  const roles = ["Recruiters", "Hiring managers", "Interviewers"] as const;

  return (
    <Reveal as="figure" aria-labelledby="scattered-caption" className={plate}>
      <div className="mx-auto grid max-w-3xl items-center gap-4 text-center quiet-md:grid-cols-[1fr_auto_1fr] quiet-md:gap-8">
        <div>
          <ul
            role="list"
            className="mx-auto flex max-w-64 flex-col gap-2 text-start"
          >
            {sources.map((source) => (
              <li
                key={source}
                className={`${wire} bg-quiet-canvas text-quiet-body`}
              >
                {source}
              </li>
            ))}
          </ul>
          <Label>Scattered</Label>
        </div>
        <div>
          <ArrowSketch
            kind="across"
            className="mx-auto hidden h-10 w-20 quiet-md:block"
          />
          <ArrowSketch
            kind="down"
            className="mx-auto h-8 w-6 quiet-md:hidden"
          />
          <p className="sr-only">gathered into</p>
        </div>
        <div>
          <div className="mx-auto max-w-64 rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas p-3 text-start">
            <p className="text-quiet-body">
              <strong className="font-semibold">Role-based destination</strong>
            </p>
            <ul role="list" className="mt-2 flex flex-col gap-1.5">
              {roles.map((role) => (
                <li
                  key={role}
                  className="rounded-quiet-md bg-quiet-canvas-alt px-3 py-1.5 text-quiet-body-sm text-quiet-ink"
                >
                  {role}
                </li>
              ))}
            </ul>
          </div>
          <Label>One source of truth</Label>
        </div>
      </div>
      <figcaption id="scattered-caption" className={caption}>
        Information scattered across sources, gathered into one role-based
        destination.
      </figcaption>
    </Reveal>
  );
}

export function ParallelTracksDiagram() {
  const tracks = [
    { name: "Design", note: "ran from kickoff to launch", tail: false },
    { name: "Content", note: "was still arriving at launch", tail: true },
    { name: "Development", note: "ran from kickoff to launch", tail: false },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="tracks-caption" className={plate}>
      <div className="mx-auto max-w-3xl">
        <div className="relative">
          <div
            aria-hidden="true"
            className="relative mb-2 flex justify-between text-quiet-body-sm font-semibold text-quiet-ink"
          >
            <span>Kickoff</span>
            <span className="absolute start-1/2 -translate-x-1/2 text-center">
              Platform migration
            </span>
            <span>Launch</span>
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-0 start-1/2 top-7 border-s-2 border-dashed border-quiet-ink"
          />
          <ul role="list" className="flex flex-col gap-3">
            {tracks.map((track) => (
              <li key={track.name} className="min-w-0">
                <p className="text-quiet-body">
                  <strong className="font-semibold">{track.name}</strong>
                  <span className="sr-only"> {track.note}</span>
                </p>
                <div aria-hidden="true" className="mt-1 flex h-8">
                  <span
                    className={`h-full rounded-s-quiet-md border-2 border-quiet-ink bg-quiet-canvas ${track.tail ? "w-[70%]" : "w-full rounded-e-quiet-md"}`}
                  />
                  {track.tail && (
                    <span className="h-full flex-1 rounded-e-quiet-md border-2 border-s-0 border-dashed border-quiet-ink" />
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="sr-only">
            The platform changed from Adobe Experience Manager to ServiceNow
            mid-project.
          </p>
        </div>
        <p className="mt-4 text-end text-quiet-body-sm text-quiet-ink">
          Dashed: content still arriving at launch
        </p>
      </div>
      <figcaption id="tracks-caption" className={caption}>
        Design, content, and development moved simultaneously, with the platform
        changing mid-project.
      </figcaption>
    </Reveal>
  );
}

const card = "rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas p-2";
const bar = "h-1.5 rounded-full bg-quiet-ink";

function Card({ missing }: { missing?: boolean }) {
  return (
    <span className={`block ${card}`}>
      <span className={`block ${bar} w-2/3`} />
      <span className={`mt-1.5 block ${bar} w-full opacity-40`} />
      {missing ? (
        <span className="mt-1.5 block h-3 rounded-quiet-md border-2 border-dashed border-quiet-link" />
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
              <div
                aria-hidden="true"
                className={`mx-auto grid w-full max-w-56 gap-1.5 rounded-quiet-md border-2 border-dashed border-quiet-ink p-2 ${state.count === 10 ? "grid-cols-5" : state.count === 2 ? "grid-cols-2" : "grid-cols-1"}`}
              >
                {Array.from({ length: state.count }, (_, i) => (
                  <Card key={i} missing={state.missing} />
                ))}
              </div>
            </div>
            <Label small>{state.label}</Label>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-quiet-body font-semibold">
        Content guidelines and character counts for every component.
      </p>
      <figcaption id="states-caption" className={caption}>
        One template, designed to look intentional with two items, ten, or a
        missing field.
      </figcaption>
    </Reveal>
  );
}
