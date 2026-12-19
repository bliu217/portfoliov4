import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  fixture,
  isMobile,
  openFixture,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { EXTERNAL_URL, ids } from "./IconLink.fixtures";

/** Each fixture's label. */
const LABELS = {
  [ids.large]: "GitHub",
  [ids.medium]: "Spotify",
  [ids.sameTab]: "Resume",
} as const;

type Id = keyof typeof LABELS;
const IDS = Object.keys(LABELS) as Id[];

/** The parts of one fixture's IconLink. */
function parts(page: Page, id: Id) {
  const region = fixture(page, id);
  const link = region.getByRole("link");
  return {
    region,
    link,
    icon: link.locator("svg"),
    // Hidden tooltips have no role to find them by.
    tooltip: region.getByRole("tooltip", { includeHidden: true }),
  };
}

test.describe("IconLink", () => {
  test("its label is its accessible name and its tooltip", async ({ page }) => {
    await openFixture(page, "IconLink");
    for (const id of IDS) {
      const { link, tooltip } = parts(page, id);
      await expect(link).toHaveAccessibleName(LABELS[id]);
      await expect(tooltip).toHaveText(LABELS[id]);
      await expect(tooltip).toBeHidden();
    }
  });

  test("an external link opens a new tab that can't reach back", async ({ page, context }) => {
    await context.route(EXTERNAL_URL, (route) =>
      route.fulfill({ contentType: "text/html", body: "<title>Profile</title>" }),
    );
    await openFixture(page, "IconLink");
    const fixtures = page.url();
    const request = context.waitForEvent("request", (r) => r.url() === EXTERNAL_URL);
    const popup = page.waitForEvent("popup");
    await parts(page, ids.large).link.click();
    const tab = await popup;
    await expect(tab).toHaveTitle("Profile");
    expect(await tab.evaluate(() => window.opener)).toBeNull();
    expect(await (await request).headerValue("referer")).toBeNull();
    expect(page.url()).toBe(fixtures);

    // Each click gets its own tab: target="blank" reused one by that name.
    const secondPopup = page.waitForEvent("popup");
    await parts(page, ids.medium).link.click();
    expect(await secondPopup).not.toBe(tab);
  });

  test("other links open in the same tab", async ({ page, context }) => {
    await openFixture(page, "IconLink");
    await parts(page, ids.sameTab).link.click();
    await expect(page).toHaveURL(/#resume$/);
    expect(context.pages()).toHaveLength(1);
  });

  test("Enter follows the link", async ({ page }) => {
    await openFixture(page, "IconLink");
    await parts(page, ids.sameTab).link.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#resume$/);
  });

  // DESIGN.md › Typography › Icon sizes.
  test("sizes: lg is icon-lg, md is icon-md", async ({ page }, testInfo) => {
    await openFixture(page, "IconLink");
    const large = isMobile(testInfo) ? "36px" : "48px";
    await expect(parts(page, ids.large).icon).toHaveCSS("font-size", large);
    await expect(parts(page, ids.sameTab).icon).toHaveCSS("font-size", large);
    await expect(parts(page, ids.medium).icon).toHaveCSS("font-size", "24px");
  });

  test("is at least 24px tall and wide to touch", async ({ page }) => {
    await openFixture(page, "IconLink");
    for (const id of IDS) {
      const box = (await parts(page, id).link.boundingBox())!;
      expect(box.width, id).toBeGreaterThanOrEqual(24);
      expect(box.height, id).toBeGreaterThanOrEqual(24);
    }
  });

  test("rests at Ink Muted and changes color at the fast duration", async ({ page }) => {
    await openFixture(page, "IconLink");
    const muted = await tokenColor(page, "ink-muted");
    for (const id of IDS) {
      const { icon } = parts(page, id);
      await expect(icon).toHaveCSS("color", muted);
      expect(await transitionOf(icon, "color")).toEqual(TRANSITIONS.fast);
    }
  });

  test("keyboard focus shows the tooltip and a 2px Ink ring, in tab order", async ({ page }) => {
    await openFixture(page, "IconLink");
    const ink = await tokenColor(page, "ink");
    for (const id of IDS) {
      const { link, tooltip } = parts(page, id);
      await expect(link).toHaveCSS("outline-style", "none");
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
      await expect(tooltip).toBeVisible();
      await expect(link).toHaveCSS("outline-style", "solid");
      await expect(link).toHaveCSS("outline-width", "2px");
      await expect(link).toHaveCSS("outline-offset", "2px");
      await expect(link).toHaveCSS("outline-color", ink);
    }
  });

  test("the focus ring fits the icon", async ({ page }) => {
    await openFixture(page, "IconLink");
    for (const id of IDS) {
      const { link, icon } = parts(page, id);
      expect(await link.boundingBox(), id).toEqual(await icon.boundingBox());
    }
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "IconLink");
  });

  for (const id of IDS) {
    // An icon's color or a tooltip is too few pixels for the default tolerance.
    const STATE = { maxDiffPixels: 20 };

    test(`${id} looks right at rest`, async ({ page }) => {
      await openFixture(page, "IconLink");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, STATE);
    });

    test(`${id} looks right on keyboard focus`, async ({ page }) => {
      await openFixture(page, "IconLink");
      const { region, link } = parts(page, id);
      // Focus from script counts as keyboard focus until the mouse is used.
      await link.focus();
      await expect(region).toHaveScreenshot(`${id}-focus.png`, STATE);
    });

    test(`${id} brightens to Ink and looks right on hover`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo), "touch devices have no hover");
      await openFixture(page, "IconLink");
      const { region, link, icon, tooltip } = parts(page, id);
      await link.hover();
      await expect(icon).toHaveCSS("color", await tokenColor(page, "ink"));
      await expect(tooltip).toBeVisible();
      await expect(region).toHaveScreenshot(`${id}-hover.png`, STATE);
    });
  }
});
