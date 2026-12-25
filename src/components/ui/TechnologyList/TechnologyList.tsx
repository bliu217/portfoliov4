import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Technology } from "@/utils/technologies";

/**
 * Technologies in a row, each a 24px logo with its name beside it (DESIGN.md
 * "Technology List"). One without a logo gets a neutral Ink Muted icon.
 * - `layout="wrap"` (default): a row that wraps.
 * - `layout="columns"`: columns only as wide as their logos and names, for a
 *   Layer's panel, which is as wide as its list. Two, or three from 448px of the
 *   nearest `@container`, and one below 256px. From `lg`, a wrapping row.
 *
 * A name of several words wraps where its column is too narrow for it. The names
 * take the text color around them.
 */
export interface TechnologyListProps {
  technologies: readonly Technology[];
  layout?: "wrap" | "columns";
}

/** At most one column per technology: an empty one would still add its gap. */
const columns = (count: number) =>
  count === 1 ? "" : count === 2 ? "@3xs:grid-cols-auto-2" : "@3xs:grid-cols-auto-2 @md:grid-cols-auto-3";

/** Barely shrinks, so a long name wraps instead. Not `shrink-0`, which would push a panel off a 360px screen. */
const ICON = "size-md shrink-[0.01]";

const TechnologyList = ({ technologies, layout = "wrap" }: TechnologyListProps) => (
  <ul
    className={`gap-x-md gap-y-xs ${
      layout === "wrap"
        ? "flex flex-wrap"
        : `grid justify-start lg:flex lg:flex-wrap ${columns(technologies.length)}`
    }`}
  >
    {technologies.map(({ name, icon }) => (
      <li key={name} className="flex items-center gap-xs">
        {typeof icon === "string" ? (
          // Decorative: the name is right beside it.
          <Image src={icon} alt="" width={24} height={24} className={`${ICON} object-contain`} />
        ) : (
          <span className={`${ICON} flex items-center justify-center text-ink-muted`}>
            <FontAwesomeIcon icon={icon} className="text-icon-sm" />
          </span>
        )}
        {name}
      </li>
    ))}
  </ul>
);

export default TechnologyList;
