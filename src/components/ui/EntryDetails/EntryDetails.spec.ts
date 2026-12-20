import { test, expect, type Locator } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  fixture,
  isMobile,
  openFixture,
  scrollTo,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { fullEntry, projectEntry } from "@/fixtures/entries";
import { ids } from "./EntryDetails.fixtures";

/** An Entry Details' Contributions section. */
const contributionsOf = (details: Locator) =>
  details
    .locator("section")
    .filter({ has: details.page().getByRole("heading", { name: "Contributions" }) });

test.describe("EntryDetails", () => {
  test("shows the header and dates, then every part in order", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    await expect(details.getByRole("heading", { level: 2 })).toHaveText(fullEntry.title);
    await expect(details.getByText("May 2024 – Dec 2024", { exact: true })).toBeVisible();
    await expect(details.getByText(fullEntry.description)).toBeVisible();
    await expect(details.getByRole("heading", { level: 3 })).toHaveText([
      "Contributions",
      "Tech Stack",
      "Day-to-day tools",
      "Learning Diary",
    ]);
    const tools = details
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: "Day-to-day tools" }) })
      .last();
    await expect(tools.getByRole("listitem")).toHaveText(["VS Code", "Jira", "Figma"]);
    for (const lesson of fullEntry.learningDiary!.lessons) {
      await expect(details.getByRole("listitem").filter({ hasText: lesson })).toHaveCount(1);
    }
  });

  test("leaves out the parts the Entry doesn't have", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const minimal = fixture(page, ids.minimal);
    await expect(minimal.getByText("Jan 2025 – Present", { exact: true })).toBeVisible();
    await expect(minimal.getByRole("heading", { level: 3 })).toHaveCount(0);
    await expect(minimal.getByRole("link")).toHaveCount(0);
    await expect(fixture(page, ids.project).getByRole("heading", { level: 3 })).toHaveText([
      "Contributions",
      "Tech Stack",
      "Learning Diary",
    ]);
  });

  test("lists the Contributions in their order, after the description, as plain text", async ({
    page,
  }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    const section = contributionsOf(details);
    await expect(section.getByRole("heading")).toHaveText("Contributions");
    const items = section.getByRole("list").getByRole("listitem");
    await expect(items).toHaveText(
      fullEntry.contributions!.map(({ title, summary }) => `${title}${summary}`),
    );
    await expect(section.getByRole("link")).toHaveCount(0);
    await expect(section.getByRole("button")).toHaveCount(0);
    for (const { title, summary } of fullEntry.contributions!) {
      const item = items.filter({ hasText: title });
      await expect(item.getByText(title, { exact: true })).toHaveCSS("font-weight", "700");
      await expect(item.getByText(summary, { exact: true })).toHaveCSS(
        "color",
        await tokenColor(page, "ink-muted"),
      );
    }
    const description = (await details.getByText(fullEntry.description).boundingBox())!;
    const techStack = (await details.getByRole("heading", { name: "Tech Stack" }).boundingBox())!;
    const box = (await section.boundingBox())!;
    expect(box.y).toBeGreaterThan(description.y + description.height);
    expect(box.y + box.height).toBeLessThan(techStack.y);
  });

  test("a Project's Contributions come after its link", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const project = fixture(page, ids.project);
    const link = (await project.getByRole("link", { name: "Visit Portfolio" }).boundingBox())!;
    const section = (await contributionsOf(project).boundingBox())!;
    expect(section.y).toBeGreaterThan(link.y + link.height);
  });

  test("an Entry without Contributions has no section", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const minimal = fixture(page, ids.minimal);
    await expect(minimal.getByText("Contributions")).toHaveCount(0);
    await expect(minimal.getByRole("list")).toHaveCount(0);
  });

  test("a Project is dated by its year and links to itself in a new tab", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const project = fixture(page, ids.project);
    await expect(project.getByText("2024", { exact: true })).toBeVisible();
    const link = project.getByRole("link", { name: "Visit Portfolio" });
    await expect(link).toHaveAttribute("href", projectEntry.link!);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(await transitionOf(link, "color")).toEqual(TRANSITIONS.fast);
  });

  test("the header stays while the rest scrolls, by keyboard too", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    const title = details.getByRole("heading", { level: 2 });
    const before = (await title.boundingBox())!;
    await page.keyboard.press("Tab");
    const region = page.getByRole("region", { name: "About Software Developer" });
    await expect(region).toBeFocused();
    await page.keyboard.press("End");
    await expect(details.getByText("Lesson 12:")).toBeInViewport();
    expect((await title.boundingBox())!.y).toBeCloseTo(before.y, 0);
  });

  test("the link shows hover and focus", async ({ page }, testInfo) => {
    await openFixture(page, "EntryDetails");
    const link = fixture(page, ids.project).getByRole("link");
    await expect(link).toHaveCSS("color", await tokenColor(page, "ink-muted"));
    for (let i = 0; i < 5 && !(await link.evaluate((el) => el === document.activeElement)); i++) {
      await page.keyboard.press("Tab");
    }
    await expect(link).toBeFocused();
    await expectFocusRing(link);
    await expect(fixture(page, ids.project)).toHaveScreenshot("project-focus.png", {
      maxDiffPixels: 20,
    });
    if (isMobile(testInfo)) return;
    await link.hover();
    await expect(link).toHaveCSS("color", await tokenColor(page, "ink"));
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "EntryDetails");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "EntryDetails");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }

  test("full, scrolled to the end, looks right", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    await scrollTo(details, "end");
    await expect(details).toHaveScreenshot("full-end.png");
  });
});
