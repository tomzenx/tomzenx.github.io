import { Reveal } from "@/components/ui/reveal";

export function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-1.5 bg-[rgba(255,255,255,0.04)] px-6 py-5">
      <span className="text-[10px] uppercase tracking-[3px] text-gold">
        {label}
      </span>
      <span className="text-sm font-medium text-cream">{value}</span>
    </div>
  );
}

export function Callout({
  children,
  danger,
}: {
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-3 rounded-md border px-4 py-3 text-[13px] leading-[1.6] ${
        danger
          ? "border-gold/50 bg-[rgba(200,169,110,0.12)] text-gold"
          : "border-gold/20 bg-[rgba(200,169,110,0.06)] text-text-light"
      }`}
    >
      {children}
    </div>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="mb-6 text-[10px] uppercase tracking-[4px] text-gold">
      {children}
    </Reveal>
  );
}

export function IconCard({
  title,
  description,
  delay,
  icon,
}: {
  title: string;
  description: string;
  delay: number;
  icon: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-6"
    >
      <div className="mb-3 text-gold">{icon}</div>
      <h3 className="mb-2 text-[14px] font-semibold text-cream">{title}</h3>
      <p className="text-[13px] leading-[1.75] text-text-muted">
        {description}
      </p>
    </Reveal>
  );
}

// Alias kept for intent clarity at call sites
export const GoalCard = IconCard;
export const ConstraintCard = IconCard;

export function PlatformRow({
  challenge,
  response,
  delay,
}: {
  challenge: string;
  response: string;
  delay: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="flex items-start gap-4 rounded-md bg-[rgba(255,255,255,0.04)] p-6 max-[900px]:flex-col"
    >
      <div className="flex-1">
        <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-text-muted">
          Challenge
        </span>
        <p className="text-[13px] leading-[1.7] text-text-light">{challenge}</p>
      </div>
      <span className="text-text-faint max-[900px]:hidden">&rarr;</span>
      <div className="flex-1">
        <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-gold">
          Response
        </span>
        <p className="text-[13px] leading-[1.7] text-text-light">{response}</p>
      </div>
    </Reveal>
  );
}

export function DecisionStory({
  title,
  situation,
  call,
  outcome,
  delay,
}: {
  title: string;
  situation: string;
  call: string;
  outcome: string;
  delay: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-10 max-[600px]:p-6"
    >
      <h3 className="mb-6 font-serif text-[20px] font-bold leading-[1.2] text-cream">
        {title}
      </h3>
      <div className="flex flex-col gap-4">
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-text-muted">
            Situation
          </span>
          <p className="text-[13px] leading-[1.75] text-text-muted">
            {situation}
          </p>
        </div>
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-gold">
            Decision
          </span>
          <p className="text-[13px] leading-[1.75] text-text-light">{call}</p>
        </div>
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-text-muted">
            Outcome
          </span>
          <p className="text-[13px] leading-[1.75] text-text-light italic">
            {outcome}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function ImpactCard({
  title,
  before,
  after,
  delay,
  icon,
}: {
  title: string;
  before: string;
  after: string;
  delay: number;
  icon: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-6"
    >
      <div className="mb-3 text-gold">{icon}</div>
      <h3 className="mb-3 text-[14px] font-semibold text-cream">{title}</h3>
      <p className="mb-2 text-[12px] leading-[1.6] text-text-muted line-through decoration-text-muted/30">
        {before}
      </p>
      <p className="text-[13px] leading-[1.7] text-text-light">{after}</p>
    </Reveal>
  );
}

export function ReflectionItem({
  heading,
  body,
  delay,
}: {
  heading: string;
  body: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="border-t border-dark-border pt-6">
      <p className="mb-2 text-[14px] font-semibold text-cream">{heading}</p>
      <p className="text-[13px] leading-[1.75] text-text-muted">{body}</p>
    </Reveal>
  );
}
