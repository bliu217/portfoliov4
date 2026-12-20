import { test, expect } from "@playwright/test";
import { ARTWORKS, gotoSettled, tile } from "./helpers";

/** What assistive tech reads for the page's images. */

test("every artwork is described, in the carousel and in the Lightbox", async ({ page }) => {
  await gotoSettled(page, "/");
  // One dot per file in /images/art: a new file fails here until it is described.
  await expect(page.getByRole("button", { name: /^Go to image / })).toHaveCount(ARTWORKS.length);
  // Backwards, because the first artwork already shows: every dot has to change it.
  for (const [i, description] of [...ARTWORKS.entries()].reverse()) {
    await page.getByRole("button", { name: `Go to image ${i + 1}` }).click();
    await expect(tile(page, "Art").getByRole("img")).toHaveAttribute("alt", description);
    await page.getByRole("button", { name: `Enlarge ${description}`, exact: true }).click();
    const lightbox = page.getByRole("dialog", { name: description, exact: true });
    await expect(lightbox.getByRole("img", { name: description, exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  }
});

test("the album art names the song and describes the cover", async ({ page }) => {
  await gotoSettled(page, "/");
  await expect(tile(page, "Recently Played").getByRole("img")).toHaveAccessibleName(
    "Cover art for “Disillusioned”: a blurred figure in white under a deep blue sky",
  );
});

test("the most used apps are read out once, by their real names", async ({ page }) => {
  await gotoSettled(page, "/");
  const icons = tile(page, "Most Used Apps").getByRole("img");
  const names = [
    "Cursor",
    "Discord",
    "DoorDash",
    "Figma",
    "Instagram",
    "IntelliJ IDEA",
    "Notion",
    "OpenAI",
    "Adobe Photoshop",
    "Spotify",
    "Visual Studio Code",
  ];
  await expect(icons).toHaveCount(names.length);
  for (const [i, name] of names.entries()) await expect(icons.nth(i)).toHaveAccessibleName(name);
});
