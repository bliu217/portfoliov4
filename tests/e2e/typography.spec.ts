import { test, expect } from "@playwright/test";
import { gotoSettled } from "./helpers";

/**
 * Page-level type-ramp checks for section components that have no fixture
 * page. Expected sizes are DESIGN.md › Typography's values.
 */

// Tailwind's `sm` breakpoint: Headline steps from 24px to 32px here (T-T3).
const SM = 640;

for (const [width, size] of [
  [SM - 1, "24px"],
  [SM, "32px"],
] as const) {
  test(`the Experiences/Projects tabs are Headline (${size}) at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await gotoSettled(page, "/");
    for (const name of ["Experiences", "Projects"]) {
      await expect(page.getByRole("button", { name, exact: true })).toHaveCSS("font-size", size);
    }
  });
}
