import type { GitHubRepo } from "@/utils/entry";

/**
 * Per repo, the last commit on its default branch that was checked for new
 * Contributions, as a full SHA. The next check starts after it. Nothing on the
 * site may import this: it must never reach the browser.
 */
export const lastCheckedCommits: Readonly<Record<GitHubRepo, string>> = {
  "bliu217/golimiter": "07f910b219da172e35e38a0815556d756f3ec4bd",
  "bliu217/portfoliov4-gone": "3277728c927613b3ca42a1169ac6c905f24ada98",
  "bliu217/sentinel": "33a2cf373b121636a27e55c7e5e8fa2e2bb7ef01",
};
