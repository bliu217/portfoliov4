import { useId, type ReactNode } from "react";

/** What ties the trigger to its tooltip. Spread it on the trigger element. */
export type TooltipTriggerProps = { "aria-labelledby": string } | { "aria-describedby": string };

/**
 * A short text above a link or button (DESIGN.md "Tooltip"), shown while the
 * trigger is hovered or has keyboard focus, or for as long as `open` is set.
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

const Tooltip = ({ text, purpose = "label", open = false, children }: TooltipProps) => {
  const id = useId();
  return (
    <span className="group/tooltip relative inline-flex">
      {children(purpose === "label" ? { "aria-labelledby": id } : { "aria-describedby": id })}
      {/* `invisible` keeps the resting tooltip from being read as loose text; ARIA
          references still resolve to it. transition-all because it has to fade
          with the opacity, and no narrower utility covers visibility. */}
      <span
        id={id}
        role="tooltip"
        className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-xs px-xs py-2xs text-label font-medium bg-surface text-ink rounded-sm group-hover/tooltip:visible group-hover/tooltip:opacity-100 group-has-focus-visible/tooltip:visible group-has-focus-visible/tooltip:opacity-100 transition-all duration-base pointer-events-none whitespace-nowrap ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {text}
      </span>
    </span>
  );
};

export default Tooltip;
