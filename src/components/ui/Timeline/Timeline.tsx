import EntryCard from "@/components/ui/EntryCard";
import { byMostRecent, formatPeriod, type Entry } from "@/utils/entry";

/**
 * Entries along a line, newest first (DESIGN.md "Timeline"). One look, no
 * variants. Use it for any list of roles or projects with a date each.
 */
export interface TimelineProps {
  /** In any order: ongoing ones show first, by last commit if they have one, then the ones that ended last. */
  entries: readonly Entry[];
}

/** Where an entry's part of the line starts and stops: at the first dot, and fading out after the last. */
function lineEnds(isFirst: boolean, isLast: boolean) {
  const top = isFirst ? "top-2.5 lg:top-1/2" : "top-0";
  // Across the 32px gap to the next entry, if there is one.
  const bottom = isLast
    ? "bottom-0 bg-linear-to-b from-ink-subtle from-50% to-transparent"
    : "-bottom-lg bg-ink-subtle";
  return `${top} ${bottom}`;
}

const Timeline = ({ entries }: TimelineProps) => {
  const sorted = [...entries].sort(byMostRecent);
  return (
    <ol className="flex flex-col gap-lg">
      {sorted.map((entry, index) => {
        const [start, end] = formatPeriod(entry.period);
        const ongoing = entry.period.end === null;
        return (
          <li
            key={`${entry.title} ${entry.subtitle} ${entry.period.start}`}
            className="relative flex flex-col gap-xs pl-md lg:flex-row lg:items-center lg:gap-xl lg:pl-0"
          >
            {/* Beside the card from `lg`, where each end gets a line of its own. */}
            <p className="text-label font-bold whitespace-nowrap text-ink-muted lg:w-20 lg:shrink-0 lg:text-right">
              <span className="lg:block">{end ? `${start} –` : start}</span>
              {end ? <span className="lg:block">{` ${end}`}</span> : null}
            </p>
            {/* The line and dot: in the left padding, or from `lg` in the 48px
                gap between the date and the card. */}
            <div aria-hidden className="absolute inset-y-0 left-0 w-sm lg:left-24">
              <div
                className={`absolute left-1/2 w-0.5 -translate-x-1/2 ${lineEnds(index === 0, index === sorted.length - 1)}`}
              />
              <div
                className={`absolute top-2.5 size-sm -translate-y-1/2 rounded-full border-2 border-ink lg:top-1/2 ${ongoing ? "bg-ink" : "bg-canvas"}`}
              />
            </div>
            <div className="min-w-0 lg:flex-1">
              <EntryCard entry={entry} />
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Timeline;
