import { contributions } from "@/utils/ContributionsData";
import type { Contribution, Entry, EntryId, StoredEntry } from "@/utils/entry";

/** A merged PR, in its GitHub repo ("owner/name"). */
export type PullRequestSource = { repo: string; pr: number };
/** A commit, in its GitHub repo ("owner/name"). */
export type CommitSource = { repo: string; commit: string };
/** Where a Contribution's work can be checked. */
export type Source = PullRequestSource | CommitSource;

/** Whether a source is a PR rather than a commit. */
export const isPullRequest = (source: Source): source is PullRequestSource => "pr" in source;

/** A Contribution as stored (GLOSSARY.md). Only its title and summary are shown, and only they reach the browser. */
export interface StoredContribution extends Contribution {
  /** The Entry it was part of. */
  entryId: EntryId;
  kind: "feature" | "fix" | "optimization";
  /** At least one. A source belongs to one Contribution only. */
  sources: readonly Source[];
}

const sourceKey = (source: Source) =>
  isPullRequest(source) ? `${source.repo}#${source.pr}` : `${source.repo}@${source.commit}`;

/** What is wrong with the stored Contributions, one line per problem. Empty when they are valid. */
export function contributionProblems(
  stored: readonly StoredContribution[],
  entryIds: readonly EntryId[],
): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  const sourceOwners = new Map<string, string>();
  for (const { id, entryId, title, summary, sources } of stored) {
    if (!entryIds.includes(entryId)) problems.push(`${id}: unknown Entry "${entryId}"`);
    if (ids.has(id)) problems.push(`${id}: duplicate id`);
    ids.add(id);
    if (!title.trim()) problems.push(`${id}: empty title`);
    if (!summary.trim()) problems.push(`${id}: empty summary`);
    if (sources.length === 0) problems.push(`${id}: no source`);
    for (const source of sources) {
      const key = sourceKey(source);
      const owner = sourceOwners.get(key);
      if (owner) problems.push(`${id}: ${key} is already a source of ${owner}`);
      else sourceOwners.set(key, id);
    }
  }
  return problems;
}

/**
 * The Entry with its Contributions, in the order they are stored, and nothing
 * of them but what is shown. Its Watched setting is left out, and has no effect
 * on its Contributions. Only utils/entries.ts calls it, on the server: that
 * setting, sources and kinds must never reach the browser.
 */
export function toShownEntry(entry: StoredEntry): Entry {
  const shown = contributions
    .filter(({ entryId }) => entryId === entry.id)
    .map(({ id, title, summary }) => ({ id, title, summary }));
  const { watchedRepo, ...rest } = entry;
  void watchedRepo;
  return shown.length ? { ...rest, contributions: shown } : rest;
}
