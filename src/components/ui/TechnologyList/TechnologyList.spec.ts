import { test, expect } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, tokenColor } from "@e2e/helpers";
import { ids, technologies } from "./TechnologyList.fixtures";

/** Never interactive: coverage is rendering, accessibility and visuals. */
test.describe("TechnologyList", () => {
  for (const id of [ids.wrap, ids.columns]) {
    test(`${id}: lists each name once, beside a 24px icon`, async ({ page }) => {
      await openFixture(page, "TechnologyList");
      const items = fixture(page, id).getByRole("list").getByRole("listitem");
      await expect(items).toHaveText(technologies.map(({ name }) => name));
      for (const [i, { icon }] of technologies.entries()) {
        const item = items.nth(i);
        // Decorative: the name is text, so the icon must not repeat it.
        await expect(item.getByRole("img")).toHaveCount(0);
        const drawn = item.locator(typeof icon === "string" ? "img" : "span");
        const box = (await drawn.boundingBox())!;
        expect([box.width, box.height]).toEqual([24, 24]);
      }
    });
  }

  test("every logo loads", async ({ page }) => {
    // Waits for every image on the page to have loaded with a size.
    await openFixture(page, "TechnologyList");
    const all = fixture(page, ids.all);
    expect(await all.locator("img").count()).toBeGreaterThan(30);
  });

  test("neutral icons are Ink Muted", async ({ page }) => {
    await openFixture(page, "TechnologyList");
    const icon = fixture(page, ids.wrap).getByText("REST").locator("svg");
    await expect(icon).toHaveCSS("color", await tokenColor(page, "ink-muted"));
  });

  for (const [width, columns] of [
    [255, 1],
    [256, 2],
    [447, 2],
    [448, 3],
  ] as const) {
    test(`columns: ${columns} in a ${width}px container`, async ({ page }) => {
      await page.setViewportSize({ width: 1023, height: 900 });
      await openFixture(page, "TechnologyList");
      await fixture(page, ids.columns)
        .getByRole("list")
        .evaluate((list, px) => {
          list.parentElement!.style.width = `${px}px`;
        }, width);
      const tops = await fixture(page, ids.columns)
        .getByRole("listitem")
        .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().top));
      expect(tops.filter((top) => top === tops[0])).toHaveLength(columns);
    });
  }

  test("columns: a name too long for its column wraps, beside a whole icon", async ({ page }) => {
    await openFixture(page, "TechnologyList");
    const list = fixture(page, ids.long).getByRole("list");
    const overflow = await list.evaluate((el) =>
      [el, ...el.children].map((box) => box.scrollWidth - box.clientWidth),
    );
    expect(overflow).toEqual([0, 0, 0, 0]);
    for (const icon of await list.locator("img").all()) {
      expect((await icon.boundingBox())!.width).toBeCloseTo(24, 0);
    }
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "TechnologyList");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "TechnologyList");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});
