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

test("each social control shows its tooltip on keyboard focus", async ({ page }) => {
  await gotoSettled(page, "/");
  const { role: firstRole, name: firstName } = SOCIALS[0];
  await page.getByRole(firstRole, { name: firstName }).focus();
  await page.keyboard.press("Shift+Tab");
  for (const { role, name } of SOCIALS) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole(role, { name })).toBeFocused();
    // Hidden tooltips have no role, so once the last one has faded out this is
    // the only one showing. The list form waits for that; a string would not.
    await expect(page.getByRole("tooltip")).toHaveText([name]);
    await expect(page.getByRole("tooltip")).toHaveCSS("opacity", "1");
  }
});
