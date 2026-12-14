import { test, expect } from "@playwright/test";
import { alphaOf, gotoSettled, tokenColor } from "./helpers";

/**
 * Page-level ink-tier checks for section components that have no fixture
 * page. Expected values are read from the tokens at runtime (DESIGN.md › Colors).
 */

test("Under Construction emoji renders at the Ink Subtle tier", async ({ page }) => {
  await gotoSettled(page, "/");
  await page.getByRole("button", { name: "Projects", exact: true }).click();
  const emoji = page.getByText("👷", { exact: true });
  await expect(emoji).toBeVisible();
  const subtle = await tokenColor(page, "ink-subtle");
  // Emoji glyphs ignore `color`, so the tier has to reach them as opacity.
  await expect(emoji).toHaveCSS("opacity", String(alphaOf(subtle)));
  await expect(page.getByText("Under Construction", { exact: true })).toHaveCSS("color", subtle);
});

test("hovering a link icon dims it to Ink Subtle (T-C7: 55 → ink-subtle)", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "touch devices have no hover");
  await gotoSettled(page, "/");
  const github = page.locator('a[href="https://github.com/bliu217"]');
  const icon = github.locator("svg");
  await expect(icon).toHaveCSS("color", await tokenColor(page, "ink"));
  await github.hover();
  await expect(icon).toHaveCSS("color", await tokenColor(page, "ink-subtle"));
});
