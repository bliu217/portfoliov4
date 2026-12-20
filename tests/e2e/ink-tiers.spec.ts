import { test, expect } from "@playwright/test";
import { gotoSettled, isMobile, SOCIALS, tokenColor } from "./helpers";

/**
 * Page-level ink-tier checks for section components that have no fixture
 * page. Expected values are read from the tokens at runtime (DESIGN.md › Colors).
 */

test("link icons rest at Ink Muted", async ({ page }) => {
  await gotoSettled(page, "/");
  const muted = await tokenColor(page, "ink-muted");
  for (const { role, name } of SOCIALS) {
    await expect(page.getByRole(role, { name }).locator("svg")).toHaveCSS("color", muted);
  }
});

test("hovering a link icon brightens it to Ink (hover never fades down)", async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo), "touch devices have no hover");
  await gotoSettled(page, "/");
  const github = page.locator('a[href="https://github.com/bliu217"]');
  const icon = github.locator("svg");
  await expect(icon).toHaveCSS("color", await tokenColor(page, "ink-muted"));
  await github.hover();
  await expect(icon).toHaveCSS("color", await tokenColor(page, "ink"));
});

test("the inactive Experiences/Projects tab is Ink Muted, the active one Ink", async ({ page }) => {
  await gotoSettled(page, "/");
  const experiences = page.getByRole("tab", { name: "Experiences", exact: true });
  const projects = page.getByRole("tab", { name: "Projects", exact: true });
  const ink = await tokenColor(page, "ink");
  const muted = await tokenColor(page, "ink-muted");
  await expect(experiences).toHaveCSS("color", ink);
  await expect(projects).toHaveCSS("color", muted);
  await projects.click();
  await expect(projects).toHaveCSS("color", ink);
  await expect(experiences).toHaveCSS("color", muted);
});

test("hovering the inactive Experiences/Projects tab brightens it to Ink", async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo), "touch devices have no hover");
  await gotoSettled(page, "/");
  const projects = page.getByRole("tab", { name: "Projects", exact: true });
  await projects.hover();
  await expect(projects).toHaveCSS("color", await tokenColor(page, "ink"));
});
