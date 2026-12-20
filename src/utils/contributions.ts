import { contributions } from "@/utils/ContributionsData";
import type { Contribution, Entry } from "@/utils/entry";

/** Where a Contribution's work can be checked: a merged PR or a commit, in its GitHub repo ("owner/name"). */
export type Source = { repo: string; pr: number } | { repo: string; commit: string };

/** A Contribution as stored (GLOSSARY.md). Only its title and summary are shown, and only they reach the browser. */
export interface StoredContribution extends Contribution {
  /** The `id` of the Entry it was part of. */
  entryId: string;
  kind: "feature" | "fix" | "optimization";
  /** At least one. A source belongs to one Contribution only. */
  sources: readonly Source[];
}

const sourceKey = (source: Source) =>
  "pr" in source ? `${source.repo}#${source.pr}` : `${source.repo}@${source.commit}`;

/** What is wrong with the stored Contributions, one line per problem. Empty when they are valid. */
export function contributionProblems(
  stored: readonly StoredContribution[],
  entryIds: readonly string[],
): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  const sources = new Map<string, string>();
  for (const { id, entryId, title, summary, sources: own } of stored) {
    if (!entryIds.includes(entryId)) problems.push(`${id}: unknown Entry "${entryId}"`);
    if (ids.has(id)) problems.push(`${id}: duplicate id`);
    ids.add(id);
    if (!title.trim()) problems.push(`${id}: empty title`);
    if (!summary.trim()) problems.push(`${id}: empty summary`);
    if (own.length === 0) problems.push(`${id}: no source`);
    for (const source of own) {
      const key = sourceKey(source);
      const owner = sources.get(key);
      if (owner) problems.push(`${id}: ${key} is already a source of ${owner}`);
      else sources.set(key, id);
    }
  }
  return problems;
}

/**
 * The Entry with its Contributions, in the order they are stored, and nothing
 * of them but what is shown. Call it on the server, before an Entry is passed
 * to a client component: sources and kinds must never reach the browser.
 */
export function withContributions(entry: Entry): Entry {
  const own = contributions
    .filter(({ entryId }) => entryId === entry.id)
    .map(({ id, title, summary }) => ({ id, title, summary }));
  return own.length ? { ...entry, contributions: own } : entry;
}
