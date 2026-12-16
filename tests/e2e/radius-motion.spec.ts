import { test, expect, type Locator, type Page } from "@playwright/test";
import { gotoSettled, RADIUS, tile, TRANSITIONS, transitionOf } from "./helpers";

/**
 * Page-level radius and motion checks for sections and layouts that have no
 * fixture page. Expected values are DESIGN.md's, written out rather than read
 * from the CSS tokens, so a wrong token value fails here.
 */

/** The links and the copy-email button in the social tile, by tooltip text. */
const SOCIALS = ["GitHub", "LinkedIn", "Resume", "Email"];

/** The icon and the tooltip of one of SOCIALS. */
function social(page: Page, name: string) {
  const control = page.locator("a, button").filter({ hasText: new RegExp(`^${name}$`) });
  return { icon: control.locator("svg"), tooltip: control.locator("span") };
}

/** The carousel's "Go to image N" dots. */
async function carouselDots(page: Page) {
  const dots = await page.getByRole("button", { name: /^Go to image \d+$/ }).all();
  expect(dots.length).toBeGreaterThan(1);
  return dots;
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
  for (const name of SOCIALS) {
    await expect(social(page, name).tooltip, name).toHaveCSS("border-radius", RADIUS.sm);
  }
  const icon = page.getByRole("img", { name: "cursor", exact: true }).first();
  await expect(clipOf(icon)).toHaveCSS("border-radius", RADIUS.sm);
});

/** The Live Dot: decorative, so it has no role or name to find it by. */
function liveDot(page: Page) {
  return tile(page, "Currently...").locator(".bg-status-live");
}

test("the live dot and the carousel dots are fully round", async ({ page }) => {
  await gotoSettled(page, "/");
  for (const dot of [liveDot(page), ...(await carouselDots(page))]) {
    await expect(dot).toHaveCSS("border-radius", RADIUS.full);
  }
});

test("the live dot pulses in opacity only, with no glow", async ({ page }) => {
  // Motion is what's under test.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await gotoSettled(page, "/");
  const pulse = await liveDot(page).evaluate((el) => {
    const [animation] = el.getAnimations();
    animation.pause();
    const at = (ms: number) => {
      animation.currentTime = ms;
      const { opacity, boxShadow } = getComputedStyle(el);
      return { opacity: Number(opacity), boxShadow };
    };
    const { duration, iterations } = animation.effect!.getComputedTiming();
    return { duration, iterations, start: at(0), middle: at(1500) };
  });
  expect(pulse).toEqual({
    duration: 3000,
    iterations: Infinity,
    start: { opacity: 1, boxShadow: "none" },
    middle: { opacity: 0.4, boxShadow: "none" },
  });
});

test("the live dot holds still at full strength under reduced motion", async ({ page }) => {
  // playwright.config.ts already asks for reduced motion.
  await gotoSettled(page, "/");
  const dot = liveDot(page);
  await expect(dot).toHaveCSS("opacity", "1");
  expect(await dot.evaluate((el) => el.getAnimations().length)).toBe(0);
});

test("hover and selection color changes are fast and ease out", async ({ page }) => {
  await gotoSettled(page, "/");
  const colored: [string, Locator][] = [
    ...["Experiences", "Projects"].map((name): [string, Locator] => [
      `${name} tab`,
      page.getByRole("button", { name, exact: true }),
    ]),
    ...SOCIALS.map((name): [string, Locator] => [`${name} icon`, social(page, name).icon]),
    ["Spotify icon", tile(page, "Recently Played").locator("a svg")],
    // Found by attribute: the arrows are display: none below `lg`.
    ...["Previous", "Next"].map((name): [string, Locator] => [
      `${name} arrow`,
      page.locator(`button[aria-label="${name}"]`),
    ]),
  ];
  for (const [name, element] of colored) {
    expect(await transitionOf(element, "color"), name).toEqual(TRANSITIONS.fast);
  }
  for (const dot of await carouselDots(page)) {
    expect(await transitionOf(dot, "background-color")).toEqual(TRANSITIONS.fast);
  }
});

test("tooltips and the lightbox image fade at the base duration and ease out", async ({ page }) => {
  await gotoSettled(page, "/");
  for (const name of SOCIALS) {
    expect(await transitionOf(social(page, name).tooltip, "opacity"), name).toEqual(TRANSITIONS.base);
  }
  await page.getByRole("img", { name: "Art 1" }).click();
  // The tile's own image comes first; the lightbox renders after it.
  const image = page.getByRole("img", { name: "Art 1" }).last();
  expect(await transitionOf(image, "opacity")).toEqual(TRANSITIONS.base);
  const close = page.getByRole("button", { name: "Close" });
  expect(await transitionOf(close, "color")).toEqual(TRANSITIONS.fast);
});
