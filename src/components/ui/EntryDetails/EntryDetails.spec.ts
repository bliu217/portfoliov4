import { test, expect } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  contributionsSection,
  expectFocusRing,
  fixture,
  isMobile,
  openFixture,
  scrollTo,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { fullEntry, hackathonEntry } from "@/fixtures/entries";
import { ids } from "./EntryDetails.fixtures";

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
    for (const { title } of fullEntry.learningDiary!.lessons) {
      await expect(details.locator("li summary").getByText(title, { exact: true })).toHaveCount(1);
    }
  });

  test("the Learning Diary is its intro over closed boxes, one per lesson", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const section = fixture(page, ids.full)
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: "Learning Diary" }) });
    const { intro, lessons } = fullEntry.learningDiary!;
    const items = section.getByRole("list").getByRole("listitem");
    await expect(items.locator("summary")).toHaveText(lessons.map(({ title }) => title));
    for (const { body } of lessons) await expect(section.getByText(body)).toBeHidden();
    const introBox = (await section.getByText(intro!).boundingBox())!;
    expect(introBox.y + introBox.height).toBeLessThanOrEqual(
      (await items.first().boundingBox())!.y,
    );
    const [first, second] = lessons;
    await items.first().locator("summary").click();
    await expect(section.getByText(first.body)).toBeVisible();
    await expect(section.getByText(second.body)).toBeHidden();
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

  test("lists the Contributions in their order, after the description, as closed boxes", async ({
    page,
  }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    const section = contributionsSection(details);
    await expect(section.getByRole("heading")).toHaveText("Contributions");
    const items = section.getByRole("list").getByRole("listitem");
    // Closed: only the titles show.
    await expect(items.locator("summary")).toHaveText(
      fullEntry.contributions!.map(({ title }) => title),
    );
    await expect(section.getByRole("link")).toHaveCount(0);
    for (const { title, summary } of fullEntry.contributions!) {
      const item = items.filter({ hasText: title });
      await expect(item.getByText(summary, { exact: true })).toBeHidden();
      await expect(item.locator("summary")).toHaveCSS("font-weight", "700");
      await item.locator("summary").click();
      await expect(item.getByText(summary, { exact: true })).toBeVisible();
      await expect(item.getByText(summary, { exact: true })).toHaveCSS(
        "color",
        await tokenColor(page, "ink-muted"),
      );
    }
    // Opening each left the others open.
    await expect(section.locator("details[open]")).toHaveCount(fullEntry.contributions!.length);
    const description = (await details.getByText(fullEntry.description).boundingBox())!;
    const techStack = (await details.getByRole("heading", { name: "Tech Stack" }).boundingBox())!;
    const box = (await section.boundingBox())!;
    expect(box.y).toBeGreaterThan(description.y + description.height);
    expect(box.y + box.height).toBeLessThan(techStack.y);
  });

  test("a Project's Contributions come after its link", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const project = fixture(page, ids.project);
    const link = (await project.getByRole("link", { name: "GitHub" }).boundingBox())!;
    const section = (await contributionsSection(project).boundingBox())!;
    expect(section.y).toBeGreaterThan(link.y + link.height);
  });

  test("an Entry without Contributions has no section", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const minimal = fixture(page, ids.minimal);
    await expect(minimal.getByText("Contributions")).toHaveCount(0);
    await expect(minimal.getByRole("list")).toHaveCount(0);
  });

  test("a Project is dated by its year and its link opens in a new tab", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const project = fixture(page, ids.project);
    await expect(project.getByText("2024", { exact: true })).toBeVisible();
    const link = project.getByRole("link", { name: "GitHub", exact: true });
    await expect(link).toHaveAttribute("href", "https://example.com/portfolio");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(await transitionOf(link, "color")).toEqual(TRANSITIONS.fast);
  });

  test("several links are a list of labels in their stored order, reached in turn by keyboard", async ({
    page,
  }, testInfo) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.hackathon);
    const items = details.getByRole("list").getByRole("listitem");
    await expect(items).toHaveText(["Devpost", "GitHub", "Live site", "Demo video"]);
    const links = await items.getByRole("link").all();
    await links[0].focus();
    for (const [i, { label, url }] of hackathonEntry.links!.entries()) {
      await expect(links[i]).toHaveAccessibleName(label);
      await expect(links[i]).toHaveAttribute("href", url);
      await expect(links[i]).toBeFocused();
      await expectFocusRing(links[i]);
      await page.keyboard.press("Tab");
    }
    // One row, or as many as a phone needs, without sideways scrolling.
    const panel = (await details.locator("> *").last().boundingBox())!;
    const boxes = await Promise.all(links.map(async (link) => (await link.boundingBox())!));
    for (const { x, width, height } of boxes) {
      expect(x + width).toBeLessThanOrEqual(panel.x + panel.width);
      expect(height).toBeGreaterThanOrEqual(24);
    }
    expect(new Set(boxes.map(({ y }) => y)).size).toBe(isMobile(testInfo) ? 2 : 1);
  });

  test("the header stays while the rest scrolls, by keyboard too", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    const title = details.getByRole("heading", { level: 2 });
    const before = (await title.boundingBox())!;
    // The boxes are its stops now, so Tab scrolls it: to the last lesson.
    const last = details.locator("summary").filter({ hasText: "Lesson 12" });
    const stops = fullEntry.contributions!.length + fullEntry.learningDiary!.lessons.length;
    for (let i = 0; i < stops; i++) await page.keyboard.press("Tab");
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport();
    expect((await title.boundingBox())!.y).toBeCloseTo(before.y, 0);
  });

  test("the link shows hover and focus", async ({ page }, testInfo) => {
    await openFixture(page, "EntryDetails");
    const link = fixture(page, ids.project).getByRole("link");
    await expect(link).toHaveCSS("color", await tokenColor(page, "ink-muted"));
    for (let i = 0; i < 25 && !(await link.evaluate((el) => el === document.activeElement)); i++) {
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

  test("full, with a Contribution open, looks right", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    await contributionsSection(details).locator("summary").first().click();
    await page.mouse.move(0, 0);
    await expect(details).toHaveScreenshot("full-open.png");
  });

  test("full, scrolled to the end, looks right", async ({ page }) => {
    await openFixture(page, "EntryDetails");
    const details = fixture(page, ids.full);
    await scrollTo(details, "end");
    await expect(details).toHaveScreenshot("full-end.png");
  });
});
