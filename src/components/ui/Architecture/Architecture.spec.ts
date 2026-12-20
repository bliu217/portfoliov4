import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, RADIUS, tokenColor } from "@e2e/helpers";
import { ids } from "./Architecture.fixtures";

/** The panel of the Layer called `name`. */
const panel = (page: Page, id: string, name: string) =>
  fixture(page, id)
    .locator("section")
    .filter({ has: page.getByRole("heading", { name, exact: true, level: 4 }) });

const arrows = (page: Page, id: string) =>
  fixture(page, id).locator('svg[data-icon="arrow-down"]');

/** Never interactive: coverage is rendering, accessibility and visuals. */
test.describe("Architecture", () => {
  test("stacks the Layers from frontend to operations", async ({ page }) => {
    await openFixture(page, "Architecture");
    const names = fixture(page, ids.full).getByRole("heading", { level: 4 });
    await expect(names).toHaveText(["Frontend", "Backend", "Data", "CI/CD & operations"]);
    // Two arrows join the first three. None leads to operations.
    await expect(arrows(page, ids.full)).toHaveCount(2);
    const last = (await arrows(page, ids.full).last().boundingBox())!;
    const data = (await panel(page, ids.full, "Data").boundingBox())!;
    expect(last.y + last.height).toBeLessThanOrEqual(data.y);
  });

  test("each Layer lists what it was built with, then what tested it", async ({ page }) => {
    await openFixture(page, "Architecture");
    const lists = panel(page, ids.full, "Backend").getByRole("list");
    await expect(lists).toHaveCount(2);
    await expect(lists.nth(0).getByRole("listitem")).toHaveText(["Java", "REST", "SSE"]);
    await expect(lists.nth(1).getByRole("listitem")).toHaveText(["JUnit", "Mockito", "Gatling"]);
    await expect(panel(page, ids.full, "Backend").getByText("Tested with")).toBeVisible();
    // Without tests there is no label for them either.
    await expect(panel(page, ids.full, "Data").getByRole("list")).toHaveCount(1);
    await expect(panel(page, ids.full, "Data").getByText("Tested with")).toHaveCount(0);
  });

  test("leaves out Layers with no technologies, and joins the rest", async ({ page }) => {
    await openFixture(page, "Architecture");
    const names = (id: string) => fixture(page, id).getByRole("heading", { level: 4 });
    await expect(names(ids.someLayers)).toHaveText(["Frontend", "Data"]);
    await expect(arrows(page, ids.someLayers)).toHaveCount(1);
    await expect(names(ids.operationsOnly)).toHaveText(["CI/CD & operations"]);
    await expect(arrows(page, ids.operationsOnly)).toHaveCount(0);
  });

  test("panels are Surface Raised with the media radius", async ({ page }) => {
    await openFixture(page, "Architecture");
    const box = panel(page, ids.full, "Frontend");
    await expect(box).toHaveCSS("background-color", await tokenColor(page, "surface-raised"));
    await expect(box).toHaveCSS("border-radius", RADIUS.media);
  });

  for (const [width, rows] of [
    [1023, false],
    [1024, true],
  ] as const) {
    test(`a Layer is ${rows ? "a row" : "stacked"} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "Architecture");
      const backend = panel(page, ids.full, "Backend");
      const name = (await backend.getByRole("heading").boundingBox())!;
      const built = (await backend.getByRole("list").first().boundingBox())!;
      const tested = (await backend.getByText("Tested with").boundingBox())!;
      if (rows) {
        expect(built.x).toBeGreaterThan(name.x + name.width);
        expect(tested.x).toBeGreaterThan(built.x + built.width);
      } else {
        expect(built.y).toBeGreaterThanOrEqual(name.y + name.height);
        expect(tested.y).toBeGreaterThanOrEqual(built.y + built.height);
      }
    });
  }

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Architecture");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "Architecture");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});
