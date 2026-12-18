"use client";

import { useEffect, useRef, type MouseEvent, type Ref, type RefObject } from "react";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";

/**
 * MobileMenu (DD § 3.2): the ≤734px toggle and its full-viewport overlay.
 *
 * The overlay is `position: fixed` and must resolve against the viewport, so
 * it renders as a sibling of <nav> and no ancestor may carry a filter,
 * backdrop-filter, transform, perspective, will-change or contain (brief
 * lesson #2: the 40px-collapse bug). The only transforms here are on the
 * toggle's bars.
 */

export type MenuItem = {
  label: string;
  href: string;
  /** Overlay only: Contact may use link blue on the opaque canvas. */
  overlayVariant?: "nav" | "standalone";
};

const OVERLAY_ID = "mobile-menu";
/** quiet-md (735px). At or above it the bar links are visible, so the menu closes. */
const DESKTOP_QUERY = "(min-width: 45.9375rem)";

/* ---------------------------------------------------------------- toggle -- */

// All three bars share one grid cell (centered), offset ±6px; open → X.
// h-[1.5px]: the spec's bar weight; there is no 1.5px spacing step.
const BAR =
  "col-start-1 row-start-1 h-[1.5px] w-5.5 bg-quiet-ink transition duration-320 ease-quiet-standard";

export function MenuToggle({
  open,
  onToggle,
  ref,
}: {
  open: boolean;
  onToggle: () => void;
  ref: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-label="Menu"
      aria-expanded={open}
      aria-controls={OVERLAY_ID}
      // -me-3 (12px) puts the 22px bars on the gutter line (±1px); the target stays 44×44.
      className="-me-3 grid size-11 place-items-center quiet-md:hidden"
    >
      <span aria-hidden="true" className={cn(BAR, open ? "rotate-45" : "-translate-y-1.5")} />
      <span aria-hidden="true" className={cn(BAR, open && "opacity-0")} />
      <span aria-hidden="true" className={cn(BAR, open ? "-rotate-45" : "translate-y-1.5")} />
    </button>
  );
}

/* --------------------------------------------------------------- overlay -- */

interface MobileMenuProps {
  open: boolean;
  items: MenuItem[];
  currentPath: string;
  /** The toggle is the close control, so it is part of the Tab cycle. */
  toggleRef: RefObject<HTMLButtonElement | null>;
  /** `returnFocus`: true when focus should go back to the toggle. */
  onClose: (returnFocus: boolean) => void;
}

/** Links that leave the current page in place, so nothing receives focus after close. */
const staysOnPage = (a: HTMLAnchorElement) =>
  a.target === "_blank" || /^(mailto|tel):/i.test(a.getAttribute("href") ?? "");

/** Unmounted when closed; the initial state is closed on server and client. */
export function MobileMenu({ open, ...props }: MobileMenuProps) {
  return open ? <MenuOverlay {...props} /> : null;
}

function MenuOverlay({ items, currentPath, toggleRef, onClose }: Omit<MobileMenuProps, "open">) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Everything below runs on open (mount) and is undone on close (unmount).
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    panel.querySelector<HTMLElement>("a[href]")?.focus();

    // Restoring "" hands overflow back to body's classes.
    const { body } = document;
    const prevOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    // No aria-modal: the toggle (close control) lives outside the panel, and
    // VoiceOver can't reach anything outside an aria-modal dialog. `inert` on
    // the page content does the isolating instead.
    const background = Array.from(
      document.querySelectorAll<HTMLElement>("#main-content, footer"),
    ).filter((el) => !el.hasAttribute("inert"));
    background.forEach((el) => el.setAttribute("inert", ""));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose(true);
        return;
      }
      if (e.key !== "Tab") return;
      const toggle = toggleRef.current;
      const focusable = [
        ...(toggle ? [toggle] : []),
        ...panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = active === toggle || panel.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // Crossing to ≥735px closes it (the toggle is hidden there, so no focus return).
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) onClose(false);
    };
    mq.addEventListener("change", onChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
      background.forEach((el) => el.removeAttribute("inert"));
      body.style.overflow = prevOverflow;
    };
  }, [onClose, toggleRef]);

  // Any link click closes. Navigating links move focus with the route; mailto
  // and new-tab links don't, so focus goes back to the toggle instead of <body>.
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (link) onClose(staysOnPage(link));
  };

  return (
    // onClick only catches bubbled link clicks; Enter on a link fires click too.
    <div
      ref={panelRef}
      id={OVERLAY_ID}
      role="dialog"
      aria-label="Menu"
      onClick={handleClick}
      className={cn(
        "fixed inset-x-0 top-quiet-nav bottom-0 overflow-y-auto overscroll-contain bg-quiet-canvas px-8 pt-10 pb-10 quiet-md:hidden",
        // Fade 0 → 1 on mount via @starting-style; the global reduced-motion sweep makes it instant.
        "opacity-100 transition-opacity duration-320 ease-quiet-standard starting:opacity-0",
      )}
    >
      <ul role="list" className="flex flex-col gap-6">
        {items.map((item) => (
          // `flex` keeps the <li> at the link's 44px (no inline strut below it).
          <li key={item.label} className="flex">
            <TextLink
              href={item.href}
              variant={item.overlayVariant ?? "nav"}
              aria-current={item.href === currentPath ? "page" : undefined}
              className="inline-flex min-h-11 items-center text-quiet-h2"
            >
              {item.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
