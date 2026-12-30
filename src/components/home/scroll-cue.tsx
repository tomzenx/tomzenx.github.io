"use client";

/**
 * Hero scroll cue. A real link to #work (works without JS); with JS it
 * glides there, or jumps when the visitor prefers reduced motion.
 */
export function ScrollCue() {
  return (
    <a
      href="#work"
      onClick={(e) => {
        const target = document.getElementById("work");
        if (!target) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", "#work");
      }}
      className="mx-auto mt-14 block w-fit text-quiet-h3 leading-none text-quiet-link transition-colors duration-150 hover:text-quiet-link-hover"
    >
      <span className="sr-only">Scroll to case studies</span>
      <span aria-hidden="true">↓</span>
    </a>
  );
}
