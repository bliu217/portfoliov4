import { test, expect } from "@playwright/test";
import { gotoSettled, tile } from "./helpers";

/**
 * The Most Used Apps marquee's edge fades. They are decorative, with no role
 * or name, so they are found by what they paint, inside the box that clips the
 * row of icons.
 */
test("the marquee fades out over 32px on both sides, on top of the icons", async ({ page }) => {
  await gotoSettled(page, "/");
  const icon = tile(page, "Most Used Apps").getByRole("img", { name: "cursor" }).first();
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
