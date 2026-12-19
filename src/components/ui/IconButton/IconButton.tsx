import type { ComponentProps } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

/**
 * A button that shows only an icon (DESIGN.md "Icon Button").
 * - `size="sm"` (default): icon-sm in a round 24px target, for a tile's controls.
 * - `size="lg"`: icon-lg in a target that fits it, for a row of `lg` IconLinks.
 *
 * `disabled` dims it to Ink Subtle and turns off its hover. It takes the native
 * button props (`onClick`, `ref`, `aria-describedby`, …) except the ones it sets
 * itself. There is no `className`: wrap it to position or hide it.
 *
 * For an icon that goes to a URL, use IconLink instead.
 */
export interface IconButtonProps
  extends Omit<
    ComponentProps<"button">,
    "aria-label" | "aria-labelledby" | "children" | "className" | "style" | "type"
  > {
  icon: IconDefinition;
  /** The button's accessible name: what it does, like "Next". */
  label: string;
  size?: "sm" | "lg";
}

const SIZES = {
  // size-md is the 24px minimum target, around a 20px icon.
  sm: { button: "size-md rounded-full", icon: "text-icon-sm" },
  lg: { button: "", icon: "text-icon-lg" },
} as const;

const IconButton = ({ icon, label, size = "sm", ...props }: IconButtonProps) => (
  <button
    {...props}
    type="button"
    aria-label={label}
    className={`flex items-center justify-center text-ink-muted transition-colors enabled:cursor-pointer enabled:hover:text-ink disabled:cursor-not-allowed disabled:text-ink-subtle focus-ring ${SIZES[size].button}`}
  >
    <FontAwesomeIcon icon={icon} className={SIZES[size].icon} />
  </button>
);

export default IconButton;
