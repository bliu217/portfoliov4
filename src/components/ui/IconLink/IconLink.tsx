import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Tooltip from "@/components/ui/Tooltip";

/**
 * A link shown as a lone icon (DESIGN.md "Icon Link").
 * - `size="lg"` (default): icon-lg, for a row of links that is its tile's content.
 * - `size="md"`: icon-md, for a link in a tile's corner.
 */
export interface IconLinkProps {
  href: string;
  icon: IconDefinition;
  /** Where the link goes: its accessible name and its tooltip. */
  label: string;
  size?: "lg" | "md";
  /** Goes to another site, so it opens in a new tab. */
  external?: boolean;
}

const ICON_SIZES = { lg: "text-icon-lg", md: "text-icon-md" } as const;

const IconLink = ({ href, icon, label, size = "lg", external = false }: IconLinkProps) => (
  <Tooltip text={label}>
    {(trigger) => (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        // flex: the focus ring fits the icon, with no line box around it.
        className="group flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        {...trigger}
      >
        <FontAwesomeIcon
          icon={icon}
          className={`text-ink-muted group-hover:text-ink transition-colors ${ICON_SIZES[size]}`}
        />
      </a>
    )}
  </Tooltip>
);

export default IconLink;
