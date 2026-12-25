import type { Technology } from "@/utils/technologies";

/** A year ("2025") or a month ("2025-09"). */
export type EntryDate = `${number}` | `${number}-${number}`;

/** A day, like "2026-12-24". */
export type Day = `${number}-${number}-${number}`;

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

/** Somewhere to see an Entry, such as its repo or its Devpost page. */
export interface EntryLink {
  /** What is there, as shown: "GitHub", "Devpost", "Live site" or "Demo video". Unique within its Entry. */
  label: string;
  url: string;
}

/** An Entry as written by hand, in ExperiencesAndProjectsData.ts: without its Contributions. */
export interface StoredEntry {
  id: EntryId;
  title: string;
  /** The event's name, if it was built at a hackathon. */
  subtitle?: string;
  /** Whether it was built at a hackathon (GLOSSARY.md), which marks its subtitle. */
  hackathon?: true;
  /** The path of its logo. */
  imageUrl: string;
  period: Period;
  /**
   * The day of its last commit, written by hand, for an ongoing Project: ongoing
   * Projects sort by it. The data check (projectProblems.ts) fails without it.
   * Finished ones sort by their period's end, the month of their last
   * substantial commit.
   */
  lastCommit?: Day;
  description: string;
  /** Where to see it, for a Project, in the order shown. */
  links?: readonly EntryLink[];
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

/**
 * What screen readers hear before the subtitle in place of the hackathon icon.
 * Empty if the event's name already says it, so the word is heard once.
 */
export function hackathonPrefix({ subtitle, hackathon }: { subtitle?: string; hackathon?: boolean }) {
  return hackathon && subtitle && !/hackathon/i.test(subtitle) ? "Hackathon: " : "";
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

type Dated = Pick<StoredEntry, "period" | "lastCommit">;

/**
 * Sorts ongoing Entries first, by most recent last commit, then finished ones by
 * most recent end. Ties, and ongoing Entries without a last commit (every
 * Experience), sort by most recent start.
 */
export function byMostRecent(a: Dated, b: Dated) {
  const [endA, endB] = [a.period.end, b.period.end];
  if (endA !== endB) {
    if (endA === null) return -1;
    if (endB === null) return 1;
    return endB.localeCompare(endA);
  }
  const byLastCommit =
    endA === null ? (b.lastCommit ?? "").localeCompare(a.lastCommit ?? "") : 0;
  return byLastCommit || b.period.start.localeCompare(a.period.start);
}
