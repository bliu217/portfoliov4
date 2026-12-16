import { test, expect, type Locator, type Page } from "@playwright/test";
import { gotoSettled } from "./helpers";

/**
 * Page-level radius and motion checks for sections and layouts that have no
 * fixture page. Expected values are DESIGN.md's, written out rather than read
 * from the CSS tokens, so a wrong token value fails here.
 */

const RADIUS = { sm: "4px", media: "10px", tile: "30px" };

/** The tile that holds `text`. */
function tile(page: Page, text: string) {
  return page.locator(".bento-component").filter({ has: page.getByText(text, { exact: true }) });
}

/** The closest ancestor that clips `locator`. */
function clipOf(locator: Locator) {
  return locator.locator("xpath=ancestor::*[contains(@class, 'overflow-hidden')][1]");
}

test("tiles and the columns that clip them share the tile radius", async ({ page }) => {
  await gotoSettled(page, "/");
  for (const title of ["Bernard", "Currently...", "Most Used Apps", "Art"]) {
    const box = tile(page, title);
    await expect(box).toHaveCSS("border-radius", RADIUS.tile);
    // The grain overlay has to follow the corners too.
    const grain = await box.evaluate((el) => getComputedStyle(el, "::before").borderRadius);
    expect(grain).toBe(RADIUS.tile);
  }
  for (const title of ["Currently...", "Most Used Apps"]) {
    await expect(clipOf(tile(page, title))).toHaveCSS("border-radius", RADIUS.tile);
  }
  const experiences = page.getByRole("button", { name: "Experiences", exact: true });
  await expect(clipOf(experiences)).toHaveCSS("border-radius", RADIUS.tile);
});

test("images inside tiles use the media radius", async ({ page }) => {
  await gotoSettled(page, "/");
  await expect(page.getByRole("img", { name: "album-image" })).toHaveCSS(
    "border-radius",
    RADIUS.media,
  );
  await expect(clipOf(page.getByRole("img", { name: "Art 1" }))).toHaveCSS(
    "border-radius",
    RADIUS.media,
  );
});

test("tooltips and the marquee clip use the small radius", async ({ page }) => {
  await gotoSettled(page, "/");
  await expect(page.getByText("GitHub", { exact: true })).toHaveCSS("border-radius", RADIUS.sm);
  const icon = page.getByRole("img", { name: "cursor", exact: true }).first();
  await expect(clipOf(icon)).toHaveCSS("border-radius", RADIUS.sm);
});
