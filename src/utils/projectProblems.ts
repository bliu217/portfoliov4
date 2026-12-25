import type { StoredEntry } from "@/utils/entry";

const DAY = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/** What is wrong with the stored Projects, one line per problem. Empty when they are valid. */
export function projectProblems(projects: readonly StoredEntry[]): string[] {
  const problems: string[] = [];
  for (const { id, subtitle, hackathon, period, lastCommit } of projects) {
    if (period.end === null && lastCommit === undefined) {
      problems.push(`${id}: ongoing, but has no lastCommit to sort it by`);
    }
    if (lastCommit !== undefined && !DAY.test(lastCommit)) {
      problems.push(`${id}: lastCommit "${lastCommit}" isn't a day like "2026-12-24"`);
    }
    if (hackathon && !subtitle?.trim()) {
      problems.push(`${id}: built at a hackathon, but has no subtitle to name it`);
    }
  }
  return problems;
}
