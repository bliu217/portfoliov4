import { test, expect } from "@playwright/test";
import { contributionProblems, isPullRequest, type StoredContribution } from "@/utils/contributions";
import { contributions } from "@/utils/ContributionsData";
import { experiences, projects } from "@/utils/ExperiencesAndProjectsData";
import { lastCheckedCommits } from "@/utils/LastCheckedCommitsData";
import type { StoredEntry } from "@/utils/entry";
import { contributionsSection, gotoSettled } from "./helpers";

/** The Contributions data and what of it reaches the browser. The section's look is covered by EntryDetails.spec.ts. */

const entries: StoredEntry[] = [...experiences, ...projects];
const entryIds = entries.map((entry) => entry.id);

test.describe("the Contributions data", () => {
  test("is valid", () => {
    expect(contributionProblems(contributions, entryIds)).toEqual([]);
  });

  const valid: StoredContribution = {
    id: "search",
    entryId: "acme",
    title: "Search",
    summary: "Made the catalogue searchable.",
    kind: "feature",
    sources: [{ repo: "acme/shop", pr: 1 }],
  };
  const other: StoredContribution = {
    ...valid,
    id: "checkout",
    title: "Checkout",
    sources: [{ repo: "acme/shop", commit: "0a1b2c3" }],
  };

  const broken: Record<string, readonly StoredContribution[]> = {
    "an unknown Entry": [{ ...valid, entryId: "nowhere" }],
    "a duplicate id": [valid, { ...other, id: valid.id }],
    "an empty title": [{ ...valid, title: " " }],
    "an empty summary": [{ ...valid, summary: "" }],
    "a missing source": [{ ...valid, sources: [] }],
    "a source used twice": [valid, { ...other, sources: [{ repo: "acme/shop", pr: 1 }] }],
    "a commit used twice": [
      { ...valid, sources: [{ repo: "acme/shop", commit: "0a1b2c3" }] },
      other,
    ],
  };

  test("a hand-written Entry can't carry Contributions, so they can't skip the check", () => {
    // Enforced by `tsc`: the data check only sees ContributionsData.ts.
    const entry: StoredEntry = {
      id: "acme",
      title: "Developer",
      imageUrl: "/images/gr.jpg",
      period: { start: "2025", end: null },
      description: "Wrote code.",
      // @ts-expect-error Contributions are stored apart from Entries.
      contributions: [{ id: "search", title: "Search", summary: "Made it searchable." }],
    };
    void entry;
  });

  test("the check accepts valid data", () => {
    expect(contributionProblems([valid, other], ["acme"])).toEqual([]);
  });

  for (const [problem, data] of Object.entries(broken)) {
    test(`the check fails on ${problem}`, () => {
      expect(contributionProblems(data, ["acme"])).toHaveLength(1);
    });
  }
});

test.describe("on the home page", () => {
  const uxHub = contributions.filter(({ entryId }) => entryId === "ux-hub");

  test("UX Hub's modal lists its Contributions, between the description and the Tech Stack", async ({
    page,
  }) => {
    await gotoSettled(page, "/");
    await page.getByRole("button", { name: "Developer, Club Executive @ UBC UX Hub" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { level: 3 })).toHaveText([
      "Contributions",
      "Tech Stack",
      "Day-to-day tools",
      "Learning Diary",
    ]);
    const section = contributionsSection(dialog);
    const items = section.getByRole("listitem");
    // Closed: only the titles show, until one is opened.
    await expect(items.locator("summary")).toHaveText(uxHub.map(({ title }) => title));
    await expect(items.first().locator("summary")).toHaveText("Event builder");
    await expect(section.getByText(uxHub[0].summary)).toBeHidden();
    await items.first().locator("summary").click();
    await expect(section.getByText(uxHub[0].summary)).toBeVisible();
  });

  test("every box is closed each time the modal opens", async ({ page }) => {
    await gotoSettled(page, "/");
    const opener = page.getByRole("button", { name: "Developer, Club Executive @ UBC UX Hub" });
    await opener.click();
    const dialog = page.getByRole("dialog");
    await contributionsSection(dialog).locator("summary").first().click();
    await expect(dialog.locator("details[open]")).toHaveCount(1);
    await dialog.getByRole("button", { name: "Close" }).click();
    await opener.click();
    await expect(dialog.locator("details")).not.toHaveCount(0);
    await expect(dialog.locator("details[open]")).toHaveCount(0);
  });

  test("Global Relay's modal, which has none, has no Contributions section", async ({ page }) => {
    await gotoSettled(page, "/");
    await page.getByRole("button", { name: "Software Developer, Co-op @ Global Relay" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: "Tech Stack" })).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Contributions" })).toHaveCount(0);
  });

  test("the page sent to the browser holds no Contribution sources or kinds, and nothing about Watched repos", async ({
    page,
    request,
  }) => {
    const sources = contributions.flatMap(({ sources }) => sources);
    const leaks: (string | RegExp)[] = [
      ...new Set([
        ...sources.map(({ repo }) => repo),
        ...entries.flatMap(({ watchedRepo }) => watchedRepo ?? []),
        ...Object.keys(lastCheckedCommits),
      ]),
      ...Object.values(lastCheckedCommits),
      "watchedRepo",
      "lastCheckedCommits",
      // A PR number alone is too common to look for: only as a source's field,
      // in JSON (escaped inside the HTML) or in a minified object literal.
      ...sources.map((source) =>
        isPullRequest(source)
          ? new RegExp(String.raw`\bpr\\?"?\s*:\s*${source.pr}(?!\d)`)
          : source.commit,
      ),
      '"sources"',
      "sources:",
      '"kind":"feature"',
      '"kind":"fix"',
      '"kind":"optimization"',
    ];
    const html = await (await request.get("/")).text();
    const rsc = await (await request.get("/", { headers: { RSC: "1" } })).text();
    // Only the URLs are collected while the page loads. Every body is fetched
    // once the network is idle, so none can be missed by asserting too early.
    const scriptUrls = new Set<string>();
    page.on("request", (sent) => {
      if (sent.resourceType() === "script") scriptUrls.add(sent.url());
    });
    await gotoSettled(page, "/");
    await page.getByRole("button", { name: "Developer, Club Executive @ UBC UX Hub" }).click();
    await expect(page.getByRole("dialog").getByText(uxHub[0].title, { exact: true })).toBeVisible();
    await page.waitForLoadState("networkidle");
    const scripts = await Promise.all(
      [...scriptUrls].map(async (url) => [url, await (await request.get(url)).text()] as const),
    );
    // The payload does carry what is shown, so a leak would have been seen.
    expect(html).toContain(uxHub[0].title);
    expect(rsc).toContain(uxHub[0].title);
    expect(scripts.length).toBeGreaterThan(0);
    // The Watched Projects are in the payload before their tab is opened, so
    // they are checked too: their repos, and the last commit checked in each.
    for (const repo of ["bliu217/portfoliov4", "bliu217/sentinel", "bliu217/golimiter"] as const) {
      expect(html).toContain(`https://github.com/${repo}`);
      expect(leaks).toContain(repo);
      expect(leaks).toContain(lastCheckedCommits[repo]);
    }
    // A Project's public link may name its repo. Nothing else may.
    const withoutLinks = (text: string) =>
      entries
        .flatMap(({ links = [] }) => links)
        .reduce((rest, { url }) => rest.replaceAll(url, ""), text);
    for (const [name, sent] of [["html", html], ["rsc", rsc], ...scripts]) {
      const text = withoutLinks(sent);
      for (const leak of leaks) {
        if (typeof leak === "string") expect(text, `${leak} in ${name}`).not.toContain(leak);
        else expect(text, `${leak} in ${name}`).not.toMatch(leak);
      }
    }
  });
});
