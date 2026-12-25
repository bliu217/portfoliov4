import type { GitHubRepo } from "@/utils/entry";

/**
 * Per repo, the last commit on its default branch that was checked for new
 * Contributions, as a full SHA. The next check starts after it. Nothing on the
 * site may import this: it must never reach the browser.
 */
export const lastCheckedCommits: Readonly<Record<GitHubRepo, string>> = {
  "bliu217/golimiter": "3e7293f024cbce49ebb11a933787486353bbcfe7",
  "bliu217/portfoliov4": "4e33f1210086f724f8dded245a65ebd601c90972",
  "bliu217/sentinel": "33a2cf373b121636a27e55c7e5e8fa2e2bb7ef01",
};
