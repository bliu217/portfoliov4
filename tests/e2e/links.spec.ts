import { test, expect, type Page } from "@playwright/test";
import { gotoSettled, isMobile, SOCIALS } from "./helpers";

function socialTile(page: Page) {
  return page
    .locator(".bento-component")
    .filter({ has: page.getByRole("link", { name: "GitHub" }) });
}

/** The social tile with room above it for the tooltips, which stick out of it. */
async function tileClip(page: Page) {
  const tile = socialTile(page);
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

test("clicking the email icon copies the address and says so for 2s", async ({ page, context }, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await gotoSettled(page, "/");
  // Email's is the last tooltip. Hidden ones count too: touch devices have no
  // hover to show it, though its text still changes.
  const tooltip = socialTile(page).getByRole("tooltip", { includeHidden: true }).last();
  await expect(tooltip).toHaveText("Email");

  await page.getByRole("button", { name: "Email" }).locator("svg").click();
  await expect(tooltip).toHaveText("Copied to clipboard!");
  if (!isMobile(testInfo)) await expect(tooltip).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("bernardliu217@gmail.com");

  // The page's clock is frozen, so its timers only run when told to.
  await page.clock.runFor(1999);
  await expect(tooltip).toHaveText("Copied to clipboard!");
  await page.clock.runFor(1);
  await expect(tooltip).toHaveText("Email");
});
