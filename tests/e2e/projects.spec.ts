import { test, expect, type Page } from "@playwright/test";
import { projects } from "@/utils/ExperiencesAndProjectsData";
import { projectProblems } from "@/utils/projectProblems";
import type { StoredEntry } from "@/utils/entry";
import { contributionsSection, gotoSettled, PROJECTS } from "./helpers";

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

/** The home page's Projects or Experiences panel, opened. */
async function openTab(page: Page, name: "Experiences" | "Projects") {
  await gotoSettled(page, "/");
  await page.getByRole("tab", { name, exact: true }).click();
  return page.getByRole("tabpanel", { name });
}

test("the Projects tab lists every Project in order, with its dates, subtitle and logo", async ({
  page,
}) => {
  const panel = await openTab(page, "Projects");
  await expect(panel.getByRole("heading")).toHaveText(PROJECTS.map(({ title }) => title));
  const entries = panel.getByRole("listitem");
  await expect(entries).toHaveCount(PROJECTS.length);
  for (const [i, { title, subtitle, period }] of PROJECTS.entries()) {
    // Everything the item says, so a Project without a subtitle has none.
    await expect(entries.nth(i)).toHaveText(`${period}${title}${subtitle ?? ""}`);
    await expect(entries.nth(i).locator("img")).toHaveAttribute(
      "src",
      title === "Portfolio" ? /portfolio\.png/ : /github\.svg/,
    );
  }
});

test("the Experiences keep their order", async ({ page }) => {
  const panel = await openTab(page, "Experiences");
  await expect(panel.getByRole("listitem")).toHaveText([
    /^Sep 2025 – PresentDeveloper/,
    /^Sep 2025 – Apr 2026Software Developer/,
  ]);
});

test("only the Projects built at a hackathon are marked, on the card and in the modal", async ({
  page,
}) => {
  const panel = await openTab(page, "Projects");
  const mark = '[data-icon="people-group"]';
  for (const [i, { name, hackathon }] of PROJECTS.entries()) {
    const count = hackathon ? 1 : 0;
    await expect(panel.getByRole("listitem").nth(i).locator(mark)).toHaveCount(count);
    await panel.getByRole("button", { name, exact: true }).click();
    await expect(page.getByRole("dialog").locator(mark)).toHaveCount(count);
    await page.keyboard.press("Escape");
  }
});

/** The parts of each modal under its links. */
const WATCHED_PARTS = ["Contributions", "Tech Stack"];
const PAST_PARTS = ["Tech Stack"];

for (const { name, period, links } of PROJECTS) {
  // Opening them with the keyboard is part of the walk in keyboard.spec.ts.
  test(`${name}: a click opens its modal, with its dates and links, and nothing scrolls sideways`, async ({
    page,
  }) => {
    const panel = await openTab(page, "Projects");
    await panel.getByRole("button", { name, exact: true }).click();
    const dialog = page.getByRole("dialog", { name, exact: true });
    await expect(dialog.getByText(period, { exact: true })).toBeVisible();
    await expect(dialog.getByRole("link")).toHaveText(links.map(([label]) => label));
    for (const [label, href] of links) {
      await expect(dialog.getByRole("link", { name: label, exact: true })).toHaveAttribute("href", href);
    }
    await expect(dialog.getByRole("heading", { level: 3 })).toHaveText(
      period.endsWith("Present") ? WATCHED_PARTS : PAST_PARTS,
    );
    // With every box open, so its text is measured too.
    for (const box of await dialog.locator("summary").all()) await box.click();
    const sideways = await page.evaluate(() =>
      [document.documentElement, ...document.querySelectorAll("dialog[open], dialog[open] *")]
        .filter((el) => el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0)
        .filter((el) => getComputedStyle(el).display !== "inline" && !el.closest(".sr-only"))
        .map((el) => `${el.tagName}.${el.className}`),
    );
    expect(sideways).toEqual([]);
  });
}

/** Each Watched Project's most significant Contribution, and one of its technologies. */
const WATCHED = {
  "Portfolio, This Website": ["Experience and project timelines", "Next.js"],
  "Sentinel, Windows Diagnostics Agent": ["Continuous system monitoring", "C++"],
  "golimiter, Distributed Rate Limiter": ["Rate limiting service", "Go"],
};

for (const [name, [contribution, technology]] of Object.entries(WATCHED)) {
  test(`${name}: its modal starts with its most significant Contribution`, async ({ page }) => {
    const panel = await openTab(page, "Projects");
    await panel.getByRole("button", { name, exact: true }).click();
    const dialog = page.getByRole("dialog", { name, exact: true });
    await expect(contributionsSection(dialog).locator("summary").first()).toHaveText(contribution);
    await expect(dialog.getByText(technology, { exact: true })).toBeVisible();
  });
}
