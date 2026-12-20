import type { Technology } from "@/utils/technologies";

/** A year ("2025") or a month ("2025-09"). */
export type EntryDate = `${number}` | `${number}-${number}`;

export interface Period {
  start: EntryDate;
  /** `null` while it is ongoing. */
  end: EntryDate | null;
}

/** One part of an Architecture. */
export interface Layer {
  builtWith: readonly Technology[];
  testedWith?: readonly Technology[];
}

/** An Entry's technologies, by the part of the system they built. Leave out a Layer it didn't have. */
export interface ArchitectureLayers {
  frontend?: Layer;
  backend?: Layer;
  data?: Layer;
  operations?: Layer;
}

export interface LearningDiary {
  intro?: string;
  lessons: readonly string[];
}

/** A Contribution as shown: what Bernard worked on as part of an Entry (GLOSSARY.md). */
export interface Contribution {
  /** Stable, and unique among all Contributions. */
  id: string;
  title: string;
  /** One or two sentences. */
  summary: string;
}

/** One Experience or Project on a Timeline (GLOSSARY.md). */
export interface Entry {
  /** Stable: Contributions are joined to the Entry by it. */
  id: string;
  title: string;
  subtitle?: string;
  /** The path of its logo. */
  imageUrl: string;
  period: Period;
  description: string;
  /** Where to see it, for a Project. */
  link?: string;
  architecture?: ArchitectureLayers;
  dayToDayTools?: readonly Technology[];
  learningDiary?: LearningDiary;
  /**
   * Never written here: `withContributions` (utils/contributions.ts) adds them
   * from ContributionsData.ts, in their stored order.
   */
  contributions?: readonly Contribution[];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(date: EntryDate) {
  const [year, month] = date.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** A period's two ends as text, like "Sep 2025" and "Present". One end if they are the same. */
export function formatPeriod({ start, end }: Period): [string] | [string, string] {
  if (start === end) return [formatDate(start)];
  return [formatDate(start), end === null ? "Present" : formatDate(end)];
}

/** Sorts ongoing periods first, then by most recent end, then by most recent start. */
export function byMostRecent(a: Period, b: Period) {
  if (a.end !== b.end) {
    if (a.end === null) return -1;
    if (b.end === null) return 1;
    return b.end.localeCompare(a.end);
  }
  return b.start.localeCompare(a.start);
}
