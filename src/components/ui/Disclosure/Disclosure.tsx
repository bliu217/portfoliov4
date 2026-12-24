import type { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

/**
 * A box that shows only its title until it is opened (DESIGN.md "Disclosure"),
 * as a native `<details>`. One look, no variants: a Surface Raised panel, for
 * use inside a Modal. It always starts closed and opens on its own, so several
 * can be open at once. Stack them in a list (`ul > li`), `gap-sm` apart.
 */
export interface DisclosureProps {
  /** What the whole box is about, always shown. Not a heading. */
  title: string;
  /** Shown under the title once it is open, in Ink Muted. */
  children: ReactNode;
}

const Disclosure = ({ title, children }: DisclosureProps) => (
  // `disclosure` (globals.css) animates the height and hides the native marker.
  <details className="disclosure group rounded-tile bg-surface-raised">
    <summary className="group/summary flex min-h-md cursor-pointer list-none items-center justify-between gap-sm rounded-tile px-md py-sm font-bold focus-ring">
      <span className="max-w-prose">{title}</span>
      <FontAwesomeIcon
        icon={faChevronDown}
        className="shrink-0 text-body text-ink-muted transition group-open:rotate-180 group-hover/summary:text-ink motion-reduce:transition-none"
      />
    </summary>
    <div className="px-md pb-sm text-ink-muted">
      <div className="max-w-prose">{children}</div>
    </div>
  </details>
);

export default Disclosure;
