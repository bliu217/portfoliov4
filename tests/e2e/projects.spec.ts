import { test, expect } from "@playwright/test";
import { projects } from "@/utils/ExperiencesAndProjectsData";
import { projectProblems } from "@/utils/projectProblems";
import type { StoredEntry } from "@/utils/entry";
import { contributionsSection, gotoSettled } from "./helpers";

/** The real Projects in the Projects tab. The Timeline's and modal's looks are covered by their own specs. */

test.describe("the Projects data", () => {
  test("is valid", () => {
    expect(projectProblems(projects)).toEqual([]);
  });

  const finished: StoredEntry = {
    id: "shop",
    title: "Shop",
    imageUrl: "/images/github.svg",
    period: { start: "2026-01", end: "2026-01" },
    description: "Sells things.",
  };
  const ongoing: StoredEntry = {
    ...finished,
    period: { start: "2026-01", end: null },
    lastCommit: "2026-12-24",
  };

  test("the check accepts a finished Project, an ongoing one with its last commit, and a named hackathon", () => {
    const hackathon: StoredEntry = { ...finished, subtitle: "Acme Hacks", hackathon: true };
    expect(projectProblems([finished, ongoing, hackathon])).toEqual([]);
  });

  const broken: Record<string, StoredEntry> = {
    "an ongoing Project without a last commit": { ...ongoing, lastCommit: undefined },
    "a last commit that wouldn't sort": { ...ongoing, lastCommit: "2026-9-11" },
    "a last commit in no real month": { ...ongoing, lastCommit: "2026-13-01" },
    "a hackathon without its event's name": { ...finished, hackathon: true },
  };
  for (const [problem, project] of Object.entries(broken)) {
    test(`the check fails on ${problem}`, () => {
      expect(projectProblems([project])).toHaveLength(1);
    });
  }
});

test("the Projects tab lists the real Projects", async ({ page }) => {
  await gotoSettled(page, "/");
  await page.getByRole("tab", { name: "Projects", exact: true }).click();
  const panel = page.getByRole("tabpanel", { name: "Projects" });
  const entries = panel.getByRole("listitem");
  await expect(entries).toHaveCount(1);
  await expect(entries.getByRole("heading", { name: "Sentinel" })).toBeVisible();
  await expect(entries.getByText("Present")).toBeVisible();
  await expect(entries.locator("img")).toHaveAttribute("src", /github\.svg/);
  await expect(panel.getByText("Under Construction")).toHaveCount(0);
});

test("Sentinel's modal shows its repo, Contributions and Tech Stack, and no Learning Diary yet", async ({
  page,
}) => {
  await gotoSettled(page, "/");
  await page.getByRole("tab", { name: "Projects", exact: true }).click();
  await page.getByRole("button", { name: "Sentinel, Windows Diagnostics Agent" }).click();
  const dialog = page.getByRole("dialog", { name: "Sentinel, Windows Diagnostics Agent" });
  await expect(dialog.getByRole("heading", { level: 3 })).toHaveText(["Contributions", "Tech Stack"]);
  await expect(dialog.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute(
    "href",
    "https://github.com/bliu217/sentinel",
  );
  await expect(contributionsSection(dialog).locator("summary").first()).toHaveText(
    "Continuous system monitoring",
  );
  await expect(dialog.getByText("C++", { exact: true })).toBeVisible();
});
