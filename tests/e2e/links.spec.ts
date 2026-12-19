import { test, expect, type Page } from "@playwright/test";
import { gotoSettled, isMobile } from "./helpers";

/** The social tile's controls (sections/Links.tsx), in tab order. */
const SOCIALS = [
  { role: "link", name: "GitHub" },
  { role: "link", name: "LinkedIn" },
  { role: "link", name: "Resume" },
  { role: "button", name: "Email" },
] as const;

/** The social tile with room above it for the tooltips, which stick out of it. */
async function tileClip(page: Page) {
  const tile = page
    .locator(".bento-component")
    .filter({ has: page.getByRole("link", { name: "GitHub" }) });
  await tile.scrollIntoViewIfNeeded();
  const { x, y, width, height } = (await tile.boundingBox())!;
  return { x, y: y - 24, width, height: height + 24 };
}

for (const { role, name } of SOCIALS) {
  test(`hovering ${name} looks right`, async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await gotoSettled(page, "/");
    await page.getByRole(role, { name }).hover();
    await expect(page).toHaveScreenshot(`links-${name.toLowerCase()}-hover.png`, {
      clip: await tileClip(page),
      // A tooltip covers too few pixels for the default tolerance, a share of the image.
      maxDiffPixels: 20,
    });
  });
}
