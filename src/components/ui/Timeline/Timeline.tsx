import InfoCard from "@/components/ui/InfoCard";
import type { Info } from "@/utils/ExperiencesAndProjectsData";

/** One entry: an InfoCard's content and the date shown above it. */
export interface TimelineItem extends Info {
  /** Shown as written, like "May 2025 - August 2025" or "2025". */
  date: string;
}

/**
 * Dated InfoCards in a vertical list (DESIGN.md "Timeline"). One look, no
 * variants. Use it for any list of roles or projects with a date each.
 */
export interface TimelineProps {
  /** Shown in this order. */
  items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => (
  <ol className="flex flex-col gap-lg">
    {items.map(({ date, ...card }, index) => (
      <li key={index} className="flex flex-col gap-sm">
        <div className="text-center text-label font-bold text-ink-subtle">{date}</div>
        <InfoCard {...card} />
      </li>
    ))}
  </ol>
);

export default Timeline;
