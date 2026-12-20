import { test, expect, type Locator, type Page } from "@playwright/test";
import { gotoSettled, isMobile, readClipboard, SOCIALS, tile, tokenColor } from "./helpers";

const EMAIL = "bernardliu217@gmail.com";

function socialTile(page: Page) {
  return page
    .locator(".bento-component")
    .filter({ has: page.getByRole("link", { name: "GitHub" }) });
}

function emailButton(page: Page) {
  return page.getByRole("button", { name: "Email" });
}

/** The social tile with room above it for the tooltips, which stick out of it. */
async function tileClip(page: Page) {
  const social = socialTile(page);
  await social.scrollIntoViewIfNeeded();
  const { x, y, width, height } = (await social.boundingBox())!;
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

/** Every icon link on the page, and where it goes. */
const ICON_LINKS = [
  ...SOCIALS.filter((social) => social.role === "link"),
  {
    name: "Spotify",
    href: "https://open.spotify.com/track/4Jj48NypRej8Rld9U69Nvm?si=be3530b5da9947de",
  },
];

for (const { name, href } of ICON_LINKS) {
  test(`${name} opens its site in a new tab that can't reach back`, async ({ page }) => {
    await gotoSettled(page, "/");
    const link = page.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
}

test("the Spotify link sits in its tile's corner, at Ink Muted", async ({ page }) => {
  await gotoSettled(page, "/");
  const link = page.getByRole("link", { name: "Spotify", exact: true });
  await expect(link.locator("svg")).toHaveCSS("color", await tokenColor(page, "ink-muted"));
  const box = (await link.boundingBox())!;
  const corner = (await tile(page, "Recently Played").boundingBox())!;
  expect(box.y - corner.y).toBeCloseTo(24, 0);
  expect(corner.x + corner.width - (box.x + box.width)).toBeCloseTo(24, 0);
});

test("the Spotify tooltip fits inside the column that clips it", async ({ page }) => {
  await gotoSettled(page, "/");
  const spotify = tile(page, "Recently Played");
  await page.getByRole("link", { name: "Spotify", exact: true }).focus();
  const tooltip = spotify.getByRole("tooltip");
  await expect(tooltip).toBeVisible();
  const box = (await tooltip.boundingBox())!;
  const bounds = (await spotify.boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width);
});

for (const key of ["Enter", "Space"]) {
  test(`the email can be copied with only the keyboard, using ${key}`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await gotoSettled(page, "/");
    const email = emailButton(page);
    // Every stop on the way there is a real one: no focus() from the script.
    for (let stops = 0; stops < 40; stops++) {
      await page.keyboard.press("Tab");
      if (await email.evaluate((button) => button === document.activeElement)) break;
    }
    await expect(email).toBeFocused();
    await page.keyboard.press(key);
    await expect.poll(() => readClipboard(page)).toBe(EMAIL);
    await expect(page.getByRole("tooltip")).toHaveText(["Copied to clipboard!"]);
    await expect(socialTile(page).getByRole("status")).toHaveText("Copied to clipboard!");
  });
}

/**
 * How far the one open tooltip sticks out of whatever clips it, on its worst
 * side, and how far it is off `trigger`'s center.
 */
async function tooltipPlacement(trigger: Locator) {
  const { x, width } = (await trigger.boundingBox())!;
  return trigger.page().getByRole("tooltip").evaluate((el, center) => {
    const box = el.getBoundingClientRect();
    let [left, top] = [0, 0];
    let { clientWidth: right, clientHeight: bottom } = document.documentElement;
    for (let parent = el.parentElement; parent; parent = parent.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(parent);
      const clip = parent.getBoundingClientRect();
      if (overflowX !== "visible") {
        left = Math.max(left, clip.left);
        right = Math.min(right, clip.right);
      }
      if (overflowY !== "visible") {
        top = Math.max(top, clip.top);
        bottom = Math.min(bottom, clip.bottom);
      }
    }
    return {
      cutOff: Math.max(0, left - box.left, box.right - right, top - box.top, box.bottom - bottom),
      offCenter: Math.abs((box.left + box.right) / 2 - center),
    };
  }, x + width / 2);
}

/** Layout is fractional, so allow for rounding: less than a pixel. */
const ROUNDING = 0.5;

/** The narrow phone, each project's own width, and the widths just past a layout breakpoint. */
const TOOLTIP_WIDTHS = [320, 390, 1024, 1440, 1536];

for (const width of TOOLTIP_WIDTHS) {
  test(`at ${width}px the copied tooltip is whole`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize({ width, height: 900 });
    await gotoSettled(page, "/");
    await emailButton(page).click();
    await expect(page.getByRole("tooltip")).toHaveText(["Copied to clipboard!"]);
    expect((await tooltipPlacement(emailButton(page))).cutOff).toBeLessThanOrEqual(ROUNDING);
  });

  test(`at ${width}px tooltips that fit are centered on their triggers`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await gotoSettled(page, "/");
    for (const social of SOCIALS) {
      const trigger = page.getByRole(social.role, { name: social.name });
      await trigger.focus();
      await expect(page.getByRole("tooltip")).toHaveText([social.name]);
      expect((await tooltipPlacement(trigger)).offCenter).toBeLessThanOrEqual(ROUNDING);
    }
  });
}

test("the copied tooltip stays whole when the window is resized under it", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await gotoSettled(page, "/");
  // The page's clock is frozen, so the tooltip stays open.
  await emailButton(page).click();
  await expect(page.getByRole("tooltip")).toHaveText(["Copied to clipboard!"]);
  const placement = () => tooltipPlacement(emailButton(page));
  for (const width of TOOLTIP_WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    // The new layout can leave the button, and its tooltip, scrolled out of view.
    await emailButton(page).evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect.poll(async () => (await placement()).cutOff).toBeLessThanOrEqual(ROUNDING);
  }
  // Where the column has room on both sides, it is centered again.
  await page.setViewportSize({ width: 500, height: 900 });
  await expect.poll(async () => (await placement()).offCenter).toBeLessThanOrEqual(ROUNDING);
});
