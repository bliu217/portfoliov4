import type { GitHubRepo } from "@/utils/entry";

/**
 * Per repo, the last commit on its default branch that was checked for new
 * Contributions, as a full SHA. The next check starts after it. Nothing on the
 * site may import this: it must never reach the browser.
 */
export const lastCheckedCommits: Readonly<Record<GitHubRepo, string>> = {
  "bliu217/golimiter": "3e7293f024cbce49ebb11a933787486353bbcfe7",
  "bliu217/portfoliov4": "3277728c927613b3ca42a1169ac6c905f24ada98",
  "bliu217/sentinel": "a72c8c7315605a7c99c8eebdfa210bf4b36e12f2",
};
