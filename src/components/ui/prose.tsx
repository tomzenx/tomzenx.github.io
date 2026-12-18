import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Running copy in case studies and /about (DD § 3.13). Never revealed.
 * Children are plain elements: <p>, <ul>/<ol>, with TextLink `inline` for links.
 * <strong> is 600; no italic.
 */

interface ProseProps {
  children: ReactNode;
  className?: string;
}

export function Prose({ children, className }: ProseProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-quiet-prose text-quiet-body text-quiet-ink [&>*+*]:mt-4",
        "[&_ol]:list-decimal [&_ol]:ps-5 [&_ul]:list-disc [&_ul]:ps-5",
        "[&_li]:marker:text-quiet-ink-secondary [&_li+li]:mt-2",
        "[&_em]:not-italic [&_strong]:font-semibold",
        className,
      )}
    >
      {children}
    </div>
  );
}
