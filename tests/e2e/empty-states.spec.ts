import { test, expect, type Page } from "@playwright/test";
import { ARTWORKS, gotoSettled, tile } from "./helpers";

/** What sections show while they have no content. EmptyState's own look is covered by its spec. */

const artTile = (page: Page) => tile(page, "Art");

test("the Art tile says it is loading until the artwork arrives", async ({ page }) => {
  let answer = () => {};
  const held = new Promise<void>((resolve) => (answer = resolve));
  await page.route("**/api/art", async (route) => {
    await held;
    await route.continue();
  });
  await page.goto("/");
  await expect(artTile(page).getByRole("paragraph")).toHaveText(["Loading art", "One moment."]);
  answer();
  await expect(artTile(page).getByRole("img", { name: ARTWORKS[0] })).toBeVisible();
  await expect(artTile(page).getByRole("paragraph")).toHaveCount(0);
});

const NO_ART = {
  "there is no artwork": (page: Page) =>
    page.route("**/api/art", (route) => route.fulfill({ json: { images: [] } })),
  "the artwork can't be fetched": (page: Page) =>
    page.route("**/api/art", (route) => route.abort()),
};

for (const [reason, withoutArt] of Object.entries(NO_ART)) {
  test(`the Art tile says it is empty when ${reason}`, async ({ page }) => {
    await withoutArt(page);
    await gotoSettled(page, "/");
    await expect(artTile(page).getByRole("paragraph")).toHaveText([
      "No art to show",
      "Check back later.",
    ]);
    await expect(artTile(page).getByRole("button")).toHaveCount(0);
  });
}

test("the Projects tab says it is under construction", async ({ page }) => {
  await gotoSettled(page, "/");
  await page.getByRole("tab", { name: "Projects", exact: true }).click();
  const panel = page.getByRole("tabpanel", { name: "Projects" });
  await expect(panel.getByText("👷", { exact: true })).toBeVisible();
  await expect(panel.getByRole("paragraph")).toHaveText([
    "Under Construction",
    "Checkout my Github in the meantime!",
  ]);
});
