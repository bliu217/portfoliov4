import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Technology } from "@/utils/technologies";

/**
 * Technologies in a row, each a 24px logo with its name beside it (DESIGN.md
 * "Technology List"). One without a logo gets a neutral Ink Muted icon.
 * - `layout="wrap"` (default): a row that wraps.
 * - `layout="columns"`: two columns, three from `sm`, and a wrapping row from
 *   `lg`. For a list in a Layer's panel.
 *
 * The names take the text color around them.
 */
export interface TechnologyListProps {
  technologies: readonly Technology[];
  layout?: "wrap" | "columns";
}

const LAYOUTS = {
  wrap: "flex flex-wrap",
  columns: "grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap",
} as const;

const TechnologyList = ({ technologies, layout = "wrap" }: TechnologyListProps) => (
  <ul className={`gap-x-md gap-y-xs ${LAYOUTS[layout]}`}>
    {technologies.map(({ name, icon }) => (
      <li key={name} className="flex items-center gap-xs whitespace-nowrap">
        {typeof icon === "string" ? (
          // Decorative: the name is right beside it.
          <Image src={icon} alt="" width={24} height={24} className="size-md object-contain" />
        ) : (
          <span className="flex size-md items-center justify-center text-ink-muted">
            <FontAwesomeIcon icon={icon} className="text-icon-sm" />
          </span>
        )}
        {name}
      </li>
    ))}
  </ul>
);

export default TechnologyList;
