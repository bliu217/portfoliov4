import { test, expect } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, RADIUS, SM } from "@e2e/helpers";
import { ids } from "./EntryHeader.fixtures";

/** Never interactive: coverage is rendering, accessibility and visuals. */
test.describe("EntryHeader", () => {
  test("shows the title as a heading over an italic subtitle", async ({ page }) => {
    await openFixture(page, "EntryHeader");
    const header = fixture(page, ids.withSubtitle);
    const title = header.getByRole("heading", { name: "Software Developer", level: 2 });
    await expect(title).toHaveCSS("font-weight", "700");
    await expect(header.getByText("Co-op @ Acme")).toHaveCSS("font-style", "italic");
  });

  test("without a subtitle shows only the title", async ({ page }) => {
    await openFixture(page, "EntryHeader");
    await expect(fixture(page, ids.withoutSubtitle)).toHaveText("Teaching Assistant");
  });

  test("the logo is a 48px decorative thumbnail", async ({ page }) => {
    await openFixture(page, "EntryHeader");
    const header = fixture(page, ids.withSubtitle);
    const logo = header.locator("img");
    await expect(logo).toHaveCSS("border-radius", RADIUS.media);
    const box = (await logo.boundingBox())!;
    expect([box.width, box.height]).toEqual([48, 48]);
    await expect(header.getByRole("img")).toHaveCount(0);
  });

  // DESIGN.md › Typography: Title is 20px below `sm`, 24px from `sm` up.
  for (const [width, size] of [
    [SM - 1, "20px"],
    [SM, "24px"],
  ] as const) {
    test(`title is Title (${size}) at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "EntryHeader");
      const title = fixture(page, ids.withSubtitle).getByRole("heading");
      await expect(title).toHaveCSS("font-size", size);
    });
  }

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "EntryHeader");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "EntryHeader");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});
