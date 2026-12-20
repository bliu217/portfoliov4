import { test, expect } from "@playwright/test";
import { gotoSettled, tile } from "./helpers";

/**
 * The Most Used Apps marquee's edge fades. They are decorative, with no role
 * or name, so they are found by what they paint, inside the box that clips the
 * row of icons.
 */
test("the marquee fades out over 32px on both sides, on top of the icons", async ({ page }) => {
  await gotoSettled(page, "/");
  const icon = tile(page, "Most Used Apps").getByRole("img", { name: "Cursor" }).first();
  const fades = await icon.evaluate((img) => {
    let el = img.parentElement!;
    while (getComputedStyle(el).overflowX === "visible") el = el.parentElement!;
    el.scrollIntoView({ block: "center" });
    const all = [...el.querySelectorAll<HTMLElement>("*")];
    // Fades ignore the pointer; let elementFromPoint see what is really on top.
    for (const child of all) child.style.pointerEvents = "auto";
    const box = el.getBoundingClientRect();
    return all
      .filter((child) => getComputedStyle(child).backgroundImage.startsWith("linear-gradient"))
      .map((child) => {
        const { left, right, top, width, height } = child.getBoundingClientRect();
        const onTop = document.elementFromPoint(left + width / 2, top + height / 2);
        return {
          sides: [left === box.left && "left", right === box.right && "right"].filter(Boolean),
          width,
          fullHeight: height === box.height,
          opacity: getComputedStyle(child).opacity,
          onTop: onTop === child,
        };
      });
  });
  const shown = { width: 32, fullHeight: true, opacity: "1", onTop: true };
  expect(fades).toEqual([
    { sides: ["left"], ...shown },
    { sides: ["right"], ...shown },
  ]);
});

test("the marquee moves, and stops and starts with the reduced motion setting", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await gotoSettled(page, "/");
  const icon = tile(page, "Most Used Apps").getByRole("img", { name: "Cursor" }).first();
  /** How far the row moves in a second. */
  const distance = async () => {
    const before = (await icon.boundingBox())!.x;
    await page.clock.runFor(1_000);
    return before - (await icon.boundingBox())!.x;
  };
  expect(await distance()).toBeGreaterThan(40);
  await page.emulateMedia({ reducedMotion: "reduce" });
  // The page hears of the change on its next frame.
  await expect.poll(distance).toBe(0);
  await page.clock.runFor(60_000);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  let resumed = 0;
  await expect.poll(async () => (resumed = await distance())).toBeGreaterThan(40);
  // It carries on from where it stopped instead of catching up.
  expect(resumed).toBeLessThan(70);
});

test("the marquee never starts under reduced motion", async ({ page }) => {
  // playwright.config.ts already asks for reduced motion.
  await gotoSettled(page, "/");
  const apps = tile(page, "Most Used Apps");
  const icon = apps.getByRole("img", { name: "Cursor" }).first();
  const start = (await icon.boundingBox())!.x;
  expect(start).toBeCloseTo((await apps.boundingBox())!.x, 0);
  await page.clock.runFor(2_000);
  expect((await icon.boundingBox())!.x).toBe(start);
});
