"use client";
import { useEffect, useId, useLayoutEffect, useRef, type ReactNode } from "react";

/** What ties the trigger to its tooltip. Spread it on the trigger element. */
export type TooltipTriggerProps = { "aria-labelledby": string } | { "aria-describedby": string };

/**
 * A short text above a link or button (DESIGN.md "Tooltip"), shown while the
 * trigger is hovered or has keyboard focus, or for as long as `open` is set.
 * Centered on the trigger, unless that would cut it off at the edge of a
 * container that clips: then it moves over just enough to fit.
 *
 * `purpose` says what the text is to assistive tech:
 * - `"label"` (default): it is the trigger's accessible name. Use it when the
 *   trigger has no visible text, like an icon link.
 * - `"description"`: it adds to a name the trigger already has. Use it when the
 *   text says more than the name, like what the button will do.
 */
export interface TooltipProps {
  text: string;
  purpose?: "label" | "description";
  /**
   * Keeps it showing without hover or focus, for text that reports what the
   * trigger just did. Touch devices have no hover, so they would miss it.
   */
  open?: boolean;
  /** Renders the focusable trigger, with the given props spread on it. */
  children: (trigger: TooltipTriggerProps) => ReactNode;
}

/** The left and right edges of the space around `el` that no ancestor, nor the viewport, clips. */
function visibleSpan(el: HTMLElement) {
  let left = 0;
  let right = document.documentElement.clientWidth;
  for (let parent = el.parentElement; parent; parent = parent.parentElement) {
    if (getComputedStyle(parent).overflowX === "visible") continue;
    const start = parent.getBoundingClientRect().left + parent.clientLeft;
    left = Math.max(left, start);
    right = Math.min(right, start + parent.clientWidth);
  }
  return { left, right };
}

/** Centers `tip` on `anchor`, then moves it over if it would be cut off there. */
function place(anchor: HTMLElement, tip: HTMLElement) {
  const { left, right } = visibleSpan(anchor);
  const trigger = anchor.getBoundingClientRect();
  const { width } = tip.getBoundingClientRect();
  const centered = trigger.left + (trigger.width - width) / 2;
  // The left edge wins if it fits neither way, so the text's start shows.
  const shift = Math.max(left, Math.min(centered, right - width)) - centered;
  tip.style.left = shift ? `calc(50% + ${shift}px)` : "";
}

const Tooltip = ({ text, purpose = "label", open = false, children }: TooltipProps) => {
  const id = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const reposition = () => {
    if (anchorRef.current && tipRef.current) place(anchorRef.current, tipRef.current);
  };

  // Before paint, so new text never shows where the old text was.
  useLayoutEffect(reposition, [text, open]);
  useEffect(() => {
    window.addEventListener("resize", reposition);
    return () => window.removeEventListener("resize", reposition);
  }, []);

  return (
    <span
      ref={anchorRef}
      className="group/tooltip relative inline-flex"
      // The layout may have changed since it last showed.
      onPointerEnter={reposition}
      onFocus={reposition}
    >
      {children(purpose === "label" ? { "aria-labelledby": id } : { "aria-describedby": id })}
      {/* `invisible` keeps the resting tooltip from being read as loose text; ARIA
          references still resolve to it. transition-all because it has to fade
          with the opacity, and no narrower utility covers visibility. The outer
          span holds the position, so that a move isn't animated too. */}
      <span
        ref={tipRef}
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-xs pointer-events-none"
      >
        <span
          id={id}
          role="tooltip"
          className={`block px-xs py-2xs text-label font-medium bg-surface text-ink rounded-sm group-hover/tooltip:visible group-hover/tooltip:opacity-100 group-has-focus-visible/tooltip:visible group-has-focus-visible/tooltip:opacity-100 transition-all duration-base whitespace-nowrap ${open ? "visible opacity-100" : "invisible opacity-0"}`}
        >
          {text}
        </span>
      </span>
    </span>
  );
};

export default Tooltip;
