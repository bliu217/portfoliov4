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

test("the inactive Experiences/Projects tab is Ink Muted, the active one Ink", async ({ page }) => {
  await gotoSettled(page, "/");
  const experiences = page.getByRole("button", { name: "Experiences", exact: true });
  const projects = page.getByRole("button", { name: "Projects", exact: true });
  const ink = await tokenColor(page, "ink");
  const muted = await tokenColor(page, "ink-muted");
  await expect(experiences).toHaveCSS("color", ink);
  await expect(projects).toHaveCSS("color", muted);
  await projects.click();
  await expect(projects).toHaveCSS("color", ink);
  await expect(experiences).toHaveCSS("color", muted);
});

test("hovering the inactive Experiences/Projects tab brightens it to Ink", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "touch devices have no hover");
  await gotoSettled(page, "/");
  const projects = page.getByRole("button", { name: "Projects", exact: true });
  await projects.hover();
  await expect(projects).toHaveCSS("color", await tokenColor(page, "ink"));
});
