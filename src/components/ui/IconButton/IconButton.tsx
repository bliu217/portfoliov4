import type { ComponentProps } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

/**
 * A button that shows only an icon (DESIGN.md "Icon Button"). One look, no
 * variants; `disabled` dims it to Ink Subtle and turns off its hover. It takes
 * the native button props (`onClick`, `ref`, `aria-describedby`, …) except the
 * ones it sets itself. There is no `className`: wrap it to position or hide it.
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
}

const IconButton = ({ icon, label, ...props }: IconButtonProps) => (
  <button
    {...props}
    type="button"
    aria-label={label}
    // size-md is the 24px minimum target, around a 20px icon.
    className="flex size-md items-center justify-center rounded-full text-ink-muted transition-colors enabled:cursor-pointer enabled:hover:text-ink disabled:cursor-not-allowed disabled:text-ink-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
  >
    <FontAwesomeIcon icon={icon} className="text-icon-sm" />
  </button>
);

export default IconButton;
