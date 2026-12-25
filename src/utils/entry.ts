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

/** One lesson of a Learning Diary: shown as its title until it is opened. */
export interface Lesson {
  /** Unique within its Learning Diary. Written by Bernard, like the body. */
  title: string;
  body: string;
}

/** A list of titled lessons (GLOSSARY.md), under an optional intro. */
export interface LearningDiary {
  intro?: string;
  lessons: readonly Lesson[];
}

/** A Contribution as shown: what Bernard worked on as part of an Entry (GLOSSARY.md). */
export interface Contribution {
  /** Stable, and unique among all Contributions. */
  id: string;
  title: string;
  /** One or two sentences. */
  summary: string;
}

/** Stable, and unique among all Entries: Contributions are joined to an Entry by it. */
export type EntryId = string;

/** A GitHub repo, as "owner/name". */
export type GitHubRepo = `${string}/${string}`;

/** An Entry as written by hand, in ExperiencesAndProjectsData.ts: without its Contributions. */
export interface StoredEntry {
  id: EntryId;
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
   * The repo checked for new Contributions, if the Entry is Watched
   * (GLOSSARY.md). Removing it leaves the Entry's Contributions in place. Never
   * reaches the browser.
   */
  watchedRepo?: GitHubRepo;
  /**
   * Never written by hand: they are stored apart, in ContributionsData.ts, where
   * the data check sees them.
   */
  contributions?: never;
}

/**
 * One Experience or Project on a Timeline, as shown (GLOSSARY.md). Read the
 * Entries from utils/entries.ts, which adds their Contributions, and leaves out
 * the Watched setting, on the server.
 */
export interface Entry extends Omit<StoredEntry, "contributions" | "watchedRepo"> {
  /** In their stored order. Only what is shown: their id, title and summary. */
  contributions?: readonly Contribution[];
  /** Only stored, so a stored Entry can't be passed to a view as it is. */
  watchedRepo?: never;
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
