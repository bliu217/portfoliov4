import { test, expect } from "@playwright/test";
import { toShownEntry } from "@/utils/contributions";
import type { Entry, StoredEntry } from "@/utils/entry";
import { experiences, projects } from "@/utils/ExperiencesAndProjectsData";
import { lastCheckedCommits } from "@/utils/LastCheckedCommitsData";

/** Which Entries are Watched, and the last commit checked in their repos. That none of it reaches the browser is covered by contributions.spec.ts. */

const entries: StoredEntry[] = [...experiences, ...projects];
const sentinel = entries.find(({ id }) => id === "sentinel")!;

test("Sentinel is Watched, and UX Hub isn't", () => {
  const watched = entries.flatMap(({ id, watchedRepo }) => (watchedRepo ? [[id, watchedRepo]] : []));
  expect(watched).toContainEqual(["sentinel", "bliu217/sentinel"]);
  expect(watched.map(([id]) => id)).not.toContain("ux-hub");
});

test("the last commit checked in Sentinel's repo is recorded", () => {
  expect(lastCheckedCommits).toHaveProperty(["bliu217/sentinel"]);
});

test("every recorded commit is a full SHA of a repo named owner/name", () => {
  for (const [repo, commit] of Object.entries(lastCheckedCommits)) {
    expect(repo).toMatch(/^[\w.-]+\/[\w.-]+$/);
    expect(commit, repo).toMatch(/^[0-9a-f]{40}$/);
  }
});

test("un-Watching an Entry leaves its Contributions in place", () => {
  const unwatched: StoredEntry = { ...sentinel };
  delete unwatched.watchedRepo;
  const shown = toShownEntry(unwatched);
  expect(shown.contributions!.length).toBeGreaterThan(0);
  expect(shown.contributions).toEqual(toShownEntry(sentinel).contributions);
});

test("an Entry can't be shown with its Watched setting", () => {
  // Enforced by `tsc`, so a view can't take the stored Entries as they are.
  // @ts-expect-error The setting has to be left out first.
  const shown: Entry = sentinel;
  void shown;
  expect(toShownEntry(sentinel)).not.toHaveProperty("watchedRepo");
});
