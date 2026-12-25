import { test, expect, type Locator, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, RADIUS, tokenColor } from "@e2e/helpers";
import { ids } from "./Architecture.fixtures";

/** The Layer called `name`. */
const layer = (page: Page, id: string, name: string) =>
  fixture(page, id)
    .locator("section")
    .filter({ has: page.getByRole("heading", { name, exact: true, level: 4 }) });

/** The panels of a Layer, or of all of them: what it was built with, then what tested it. */
const panels = (scope: Locator) => scope.locator("div:has(> ul)");

/** The neck shown at this width. */
const neck = (scope: Locator) => scope.locator("svg:visible[viewBox='0 0 48 32'], svg:visible[viewBox='0 0 80 56']");

const boxOf = async (locator: Locator) => (await locator.boundingBox())!;

/** Never interactive: coverage is rendering, accessibility and visuals. */
test.describe("Architecture", () => {
  test("stacks the Layers from frontend to operations", async ({ page }) => {
    await openFixture(page, "Architecture");
    const names = fixture(page, ids.full).getByRole("heading", { level: 4 });
    await expect(names).toHaveText(["Frontend", "Backend", "Data", "CI/CD & operations"]);
  });

  test("each Layer lists what it was built with, then what tested it", async ({ page }) => {
    await openFixture(page, "Architecture");
    const backend = layer(page, ids.full, "Backend");
    const lists = backend.getByRole("list");
    await expect(lists).toHaveCount(2);
    await expect(lists.nth(0).getByRole("listitem")).toHaveText(["Java", "REST", "SSE"]);
    await expect(lists.nth(1).getByRole("listitem")).toHaveText(["JUnit", "Mockito", "Gatling"]);
    await expect(backend.getByText("Tested with")).toBeVisible();
    await expect(neck(backend)).toHaveCount(1);
    // Without tests there is one panel, with nothing to join it to.
    const data = layer(page, ids.full, "Data");
    await expect(panels(data)).toHaveCount(1);
    await expect(data.getByText("Tested with")).toHaveCount(0);
    await expect(neck(data)).toHaveCount(0);
  });

  test("leaves out Layers with no technologies", async ({ page }) => {
    await openFixture(page, "Architecture");
    const names = (id: string) => fixture(page, id).getByRole("heading", { level: 4 });
    await expect(names(ids.someLayers)).toHaveText(["Frontend", "Data"]);
    await expect(names(ids.operationsOnly)).toHaveText(["CI/CD & operations"]);
  });

  test("a Layer with only tests is one panel, labelled under its name", async ({ page }) => {
    await openFixture(page, "Architecture");
    const backend = layer(page, ids.testsOnly, "Backend");
    await expect(panels(backend)).toHaveCount(1);
    await expect(neck(backend)).toHaveCount(0);
    const name = await boxOf(backend.getByRole("heading"));
    const label = await boxOf(backend.getByText("Tested with"));
    expect(label.y).toBeGreaterThanOrEqual(name.y + name.height);
  });

  test("panels are Surface Raised with tile corners, and so is the neck", async ({ page }) => {
    await openFixture(page, "Architecture");
    const raised = await tokenColor(page, "surface-raised");
    const data = panels(layer(page, ids.full, "Data"));
    await expect(data).toHaveCSS("background-color", raised);
    await expect(data).toHaveCSS("border-radius", RADIUS.tile);
    await expect(neck(layer(page, ids.full, "Backend"))).toHaveCSS("fill", raised);
  });

  test("a panel is only as wide as its technologies", async ({ page }) => {
    await openFixture(page, "Architecture");
    const data = layer(page, ids.full, "Data");
    const panel = await boxOf(panels(data));
    const item = await boxOf(data.getByRole("listitem"));
    // 24px on each side.
    expect(panel.width - item.width).toBeCloseTo(48, 0);
  });

  test("from lg, every panel is as tall as the others", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await openFixture(page, "Architecture");
    const heights = await panels(fixture(page, ids.full)).evaluateAll((all) =>
      all.map((panel) => panel.getBoundingClientRect().height),
    );
    expect(heights).toEqual(Array(6).fill(56));
  });

  for (const [width, across] of [
    [1023, false],
    [1024, true],
  ] as const) {
    test(`the tests are ${across ? "beside" : "under"} the rest at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "Architecture");
      const backend = layer(page, ids.full, "Backend");
      const name = await boxOf(backend.getByRole("heading"));
      const label = await boxOf(backend.getByText("Tested with"));
      const built = await boxOf(panels(backend).first());
      const tested = await boxOf(panels(backend).last());
      const joint = await boxOf(neck(backend));
      if (across) {
        // The neck reaches both panels, and the label is above its own.
        expect(joint.x).toBeLessThanOrEqual(built.x + built.width);
        expect(joint.x + joint.width).toBeGreaterThanOrEqual(tested.x);
        expect(joint.height).toBe(built.height);
        // It paints over the panels, so it must not reach what is in them.
        const first = await boxOf(backend.getByRole("list").first());
        const second = await boxOf(backend.getByRole("list").last());
        expect(joint.x).toBeGreaterThan(first.x + first.width);
        expect(joint.x + joint.width).toBeLessThan(second.x);
        expect(label.y + label.height).toBeLessThanOrEqual(tested.y);
        expect(label.y).toBeGreaterThanOrEqual(name.y);
      } else {
        expect(joint.y).toBeLessThanOrEqual(built.y + built.height);
        expect(joint.y + joint.height).toBeGreaterThanOrEqual(tested.y);
        // The label is in its panel, in line with the Layer's name.
        expect(label.y).toBeGreaterThan(tested.y);
        const textLeft = (locator: Locator) =>
          locator.evaluate((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return range.getBoundingClientRect().left;
          });
        expect(await textLeft(backend.getByText("Tested with"))).toBeCloseTo(
          await textLeft(backend.getByRole("heading")),
          0,
        );
      }
    });
  }

  // The site's own Entries, so a technology with a long name shows up here.
  for (const width of [320, 360, 375, 390, 640]) {
    test(`panels fit at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      for (const name of ["Experiences", "Projects"]) {
        await page.getByRole("tab", { name, exact: true }).click();
        const cards = page.getByRole("tabpanel", { name }).getByRole("button");
        await expect(cards).not.toHaveCount(0);
        for (const button of await cards.all()) {
          await button.click();
          const dialog = page.locator("dialog[open]");
          const overflow = await dialog.locator("section:has(h4)").evaluateAll((layers) =>
            layers.flatMap((section) =>
              [...section.querySelectorAll("div:has(> ul), li")].filter(
                (el) =>
                  el.getBoundingClientRect().right > section.getBoundingClientRect().right + 0.5,
              ).map((el) => el.textContent),
            ),
          );
          expect(overflow).toEqual([]);
          await page.keyboard.press("Escape");
          await expect(dialog).toHaveCount(0);
        }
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
