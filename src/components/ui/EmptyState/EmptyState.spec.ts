import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { alphaOf, fixture, isMobile, openFixture, tokenColor } from "@e2e/helpers";
import { ids } from "./EmptyState.fixtures";

/** EmptyState is never interactive, so it has no hover, focus or selected states. */

const text = (page: Page, id: string, content: string) =>
  fixture(page, id).getByText(content, { exact: true });

test.describe("EmptyState", () => {
  test("shows its title and message, and no icon unless given one", async ({ page }) => {
    await openFixture(page, "EmptyState");
    await expect(text(page, ids.loading, "Loading photos")).toBeVisible();
    await expect(text(page, ids.loading, "One moment.")).toBeVisible();
    await expect(text(page, ids.empty, "No photos yet")).toBeVisible();
    await expect(fixture(page, ids.loading).getByText("👷")).toHaveCount(0);
    await expect(text(page, ids.withIcon, "👷")).toBeVisible();
  });

  test("hides the icon from assistive tech and adds no heading", async ({ page }) => {
    await openFixture(page, "EmptyState");
    await expect(fixture(page, ids.withIcon)).toMatchAriaSnapshot(`
      - region "With an icon":
        - /children: equal
        - paragraph: Under Construction
        - paragraph: Come back later.
    `);
  });

  test("is a bold Subtitle over a Body message, both Ink Muted", async ({ page }) => {
    await openFixture(page, "EmptyState");
    const muted = await tokenColor(page, "ink-muted");
    const title = text(page, ids.withIcon, "Under Construction");
    await expect(title).toHaveCSS("font-size", "20px");
    await expect(title).toHaveCSS("font-weight", "700");
    await expect(title).toHaveCSS("color", muted);
    const message = text(page, ids.withIcon, "Come back later.");
    await expect(message).toHaveCSS("font-size", "16px");
    await expect(message).toHaveCSS("font-weight", "500");
    await expect(message).toHaveCSS("color", muted);
  });

  test("the icon is icon-lg at the Ink Subtle tier", async ({ page }, testInfo) => {
    await openFixture(page, "EmptyState");
    const icon = text(page, ids.withIcon, "👷");
    await expect(icon).toHaveCSS("font-size", isMobile(testInfo) ? "36px" : "48px");
    // Emoji glyphs ignore `color`, so the tier has to reach them as opacity.
    const subtle = await tokenColor(page, "ink-subtle");
    await expect(icon).toHaveCSS("opacity", String(alphaOf(subtle)));
  });

  test("centers everything, wrapped lines included, 16px apart", async ({ page }) => {
    await openFixture(page, "EmptyState");
    await expect(
      text(page, ids.empty, "The ones I like best will show up here once I pick them."),
    ).toHaveCSS("text-align", "center");
    const region = (await fixture(page, ids.withIcon).boundingBox())!;
    const boxes = [];
    for (const content of ["👷", "Under Construction", "Come back later."]) {
      const box = (await text(page, ids.withIcon, content).boundingBox())!;
      expect(box.x + box.width / 2).toBeCloseTo(region.x + region.width / 2, 0);
      boxes.push(box);
    }
    for (const [above, below] of [boxes.slice(0, 2), boxes.slice(1)]) {
      expect(below.y - (above.y + above.height)).toBeCloseTo(16, 0);
    }
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "EmptyState");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "EmptyState");
      // Text covers too few pixels for the default tolerance, a share of the fixture.
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, { maxDiffPixels: 20 });
    });
  }
});
