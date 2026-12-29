import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import {
  ArrowSketch,
  Label,
  caption,
  plate,
} from "@/components/case-study/sketch-kit";

// Process figures for the hiring study. Words come from the page copy; the
// only new text is labels and captions. Drawings are decorative. Dashed means
// "incomplete or missing" and nothing else.

export function ScatteredToOneDiagram() {
  const sources = ["SharePoint sites", "Email threads", "Undocumented tribal knowledge"] as const;
  const roles = ["Recruiters", "Hiring managers", "Interviewers"] as const;

  return (
    <Reveal as="figure" aria-labelledby="scattered-caption" className={plate}>
      <div className="mx-auto grid max-w-3xl items-center gap-4 text-center quiet-md:grid-cols-[1fr_auto_1fr] quiet-md:gap-8">
        <div>
          <ul role="list" className="mx-auto flex max-w-64 flex-col gap-2 text-start">
            {sources.map((source) => (
              <li
                key={source}
                className="rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas px-2 py-1.5 text-quiet-body"
              >
                {source}
              </li>
            ))}
          </ul>
          <Label>Scattered sources</Label>
        </div>
        <div>
          <ArrowSketch kind="across" className="mx-auto hidden h-10 w-20 quiet-md:block" />
          <ArrowSketch kind="down" className="mx-auto h-8 w-6 quiet-md:hidden" />
          <p className="mx-auto mt-1 max-w-32 text-quiet-body-sm text-quiet-ink">
            <span className="sr-only">gathered into one hub: </span>Designed for roles, not systems
          </p>
        </div>
        <div>
          <div className="mx-auto max-w-64 rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas p-3 text-start">
            <p className="text-quiet-body">
              <strong className="font-semibold">Role-based hub</strong>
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
          <Label>One destination</Label>
        </div>
      </div>
      <figcaption id="scattered-caption" className={caption}>
        Scattered information, gathered into one role-based destination.
      </figcaption>
    </Reveal>
  );
}

export function ParallelTracksDiagram() {
  const tracks = [
    { name: "Design", note: "ran alongside the other two", dashed: false },
    { name: "Content", note: "was still being written", dashed: true },
    {
      name: "Development",
      note: "ran alongside the other two, on a platform that changed mid-project",
      dashed: false,
    },
  ] as const;

  return (
    <Reveal as="figure" aria-labelledby="tracks-caption" className={plate}>
      <div className="mx-auto max-w-3xl">
        <div
          aria-hidden="true"
          className="mb-2 flex justify-between gap-4 text-quiet-body-sm font-semibold text-quiet-ink"
        >
          <span>Kickoff</span>
          <span>Planned launch</span>
        </div>
        <ul role="list" className="flex flex-col gap-3">
          {tracks.map((track) => (
            <li key={track.name} className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="text-quiet-body">
                  <strong className="font-semibold">{track.name}</strong>
                  <span className="sr-only"> {track.note}</span>
                </p>
                {track.name === "Development" && (
                  <p
                    aria-hidden="true"
                    className="rounded-quiet-md bg-quiet-canvas px-2 py-0.5 text-quiet-body-sm text-quiet-ink"
                  >
                    Platform migration, mid&#8209;project
                  </p>
                )}
              </div>
              <span
                aria-hidden="true"
                className={`mt-1 block h-8 rounded-quiet-md border-2 border-quiet-ink ${track.dashed ? "border-dashed" : "bg-quiet-canvas"}`}
              />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-end text-quiet-body-sm text-quiet-ink">
          Dashed: still being written during design
        </p>
      </div>
      <figcaption id="tracks-caption" className={caption}>
        Design, content, and development moved simultaneously while the platform changed
        mid&#8209;project.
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
              <div
                aria-hidden="true"
                className={`mx-auto grid w-full max-w-56 gap-1.5 rounded-quiet-md border border-quiet-ink p-2 ${state.count === 10 ? "grid-cols-2 quiet-md:grid-cols-5" : state.count === 2 ? "grid-cols-2" : "grid-cols-1"}`}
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
      <figcaption id="states-caption" className={caption}>
        One template, designed to look intentional with two items, ten, or a missing field. Dashed
        marks the missing field. Each component came with content guidelines and character counts.
      </figcaption>
    </Reveal>
  );
}

// ── Mockup illustrations (replace the live screenshots) ─────────────────────
// Wireframes of the hub, drawn as blocks and placeholder lines. The only words
// are the role names and section names from the page copy.

const roleCards = ["Recruiters", "Hiring managers", "Interviewers"] as const;

function Bars({ widths }: { widths: string[] }) {
  return (
    <span className="mt-2 block space-y-1.5">
      {widths.map((w, i) => (
        <span key={i} className={`block h-1.5 rounded-full bg-quiet-ink/20 ${w}`} />
      ))}
    </span>
  );
}

function Window({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas text-start"
    >
      <div className="flex items-center gap-1.5 border-b-2 border-quiet-ink px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full border-[1.5px] border-quiet-ink" />
        ))}
        {label && <span className="ms-3 text-quiet-body-sm text-quiet-ink">{label}</span>}
      </div>
      <div className="p-3 quiet-md:p-5">{children}</div>
    </div>
  );
}

function VideoBlock() {
  return (
    <div className="flex aspect-[16/6] items-center justify-center rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas-alt text-quiet-body-sm text-quiet-ink">
      Overview
    </div>
  );
}

function RoleCards({ opened }: { opened?: boolean }) {
  return (
    <ul role="list" className="grid gap-2 quiet-md:grid-cols-3 quiet-md:gap-3">
      {roleCards.map((role, i) => (
        <li
          key={role}
          className={`rounded-quiet-md border-2 border-quiet-ink p-3 ${opened && i === 0 ? "bg-quiet-canvas-alt" : "bg-quiet-canvas"}`}
        >
          <p className="text-quiet-body-sm">
            <strong className="font-semibold">{role}</strong>
          </p>
          <Bars widths={["w-full", "w-2/3"]} />
        </li>
      ))}
    </ul>
  );
}

const heroPlate =
  "mx-auto mt-16 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-4 quiet-md:p-12";

export function HubHeroDiagram() {
  return (
    <figure aria-labelledby="hub-hero-caption" className={heroPlate}>
      <div className="mx-auto max-w-3xl">
        <Window>
          <Bars widths={["w-1/3", "w-1/2"]} />
          <div className="mt-4">
            <VideoBlock />
          </div>
          <div className="mt-4">
            <RoleCards />
          </div>
        </Window>
      </div>
      <figcaption id="hub-hero-caption" className={caption}>
        The onboarding hub gave each role, from recruiters to interviewers, its own entry point.
      </figcaption>
    </figure>
  );
}

export function HubDetailDiagram() {
  const parts = ["Training", "Workflows", "Resources"] as const;
  return (
    <Reveal as="figure" aria-labelledby="hub-detail-caption" className={plate}>
      <div className="mx-auto max-w-3xl">
        <Window>
          <VideoBlock />
          <div className="mt-4">
            <RoleCards opened />
          </div>
          <div className="mt-3 rounded-quiet-md border-2 border-quiet-ink p-3 quiet-md:p-4">
            <p className="text-quiet-body-sm">
              <strong className="font-semibold">Recruiters</strong>
            </p>
            <ul role="list" className="mt-3 grid gap-2 quiet-md:grid-cols-3 quiet-md:gap-3">
              {parts.map((part) => (
                <li key={part} className="rounded-quiet-md bg-quiet-canvas-alt p-3">
                  <p className="text-quiet-body-sm">
                    <strong className="font-semibold">{part}</strong>
                  </p>
                  <Bars widths={["w-full", "w-3/4", "w-1/2"]} />
                </li>
              ))}
            </ul>
          </div>
        </Window>
      </div>
      <figcaption id="hub-detail-caption" className={caption}>
        Each role opens to its own training, workflows, and resources.
      </figcaption>
    </Reveal>
  );
}

export function MirroredBackupDiagram() {
  const page = (
    <>
      <VideoBlock />
      <div className="mt-3">
        <RoleCards />
      </div>
    </>
  );
  return (
    <Reveal as="figure" aria-labelledby="mirror-caption" className={plate}>
      <div className="mx-auto grid max-w-4xl items-center gap-4 text-center quiet-md:grid-cols-[1fr_auto_1fr] quiet-md:gap-6">
        <div>
          <Window>{page}</Window>
          <Label>ServiceNow</Label>
        </div>
        <div>
          <ArrowSketch kind="across" className="mx-auto hidden h-10 w-20 quiet-md:block" />
          <ArrowSketch kind="down" className="mx-auto h-8 w-6 quiet-md:hidden" />
          <p className="mt-1 text-quiet-body-sm text-quiet-ink">
            <span className="sr-only">mirrored on </span>Mirrored
          </p>
        </div>
        <div>
          <Window>{page}</Window>
          <Label>SharePoint backup</Label>
        </div>
      </div>
      <figcaption id="mirror-caption" className={caption}>
        The SharePoint backup mirrored the ServiceNow site: same structure, same content.
      </figcaption>
    </Reveal>
  );
}
