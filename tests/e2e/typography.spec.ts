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

test("the Under Construction title is Subtitle at the bold weight", async ({ page }) => {
  await gotoSettled(page, "/");
  await page.getByRole("button", { name: "Projects", exact: true }).click();
  const title = page.getByText("Under Construction", { exact: true });
  await expect(title).toHaveCSS("font-size", "20px");
  // Only 500 and 700 are loaded; 600 would render a synthesized weight (T-T4).
  await expect(title).toHaveCSS("font-weight", "700");
});

test("the name in the title tile is Display", async ({ page }, testInfo) => {
  await gotoSettled(page, "/");
  // 72px at `lg`, 60px below.
  const size = testInfo.project.name === "mobile" ? "60px" : "72px";
  await expect(page.getByText("Bernard", { exact: true })).toHaveCSS("font-size", size);
});

test("icons use the icon-size tokens", async ({ page }, testInfo) => {
  await gotoSettled(page, "/");
  const mobile = testInfo.project.name === "mobile";
  const icon = (name: string) => page.locator(`svg[data-icon="${name}"]`);
  // icon-lg: 36px, 48px from `md`. Social links and the maple leaf.
  for (const name of ["github", "linkedin", "file-lines", "at", "canadian-maple-leaf"]) {
    await expect(icon(name)).toHaveCSS("font-size", mobile ? "36px" : "48px");
  }
  // icon-headline: 14px, 32px at `lg`. The title-tile star.
  await expect(icon("star")).toHaveCSS("font-size", mobile ? "14px" : "32px");
  // icon-md: 24px. The Spotify mark.
  await expect(icon("spotify")).toHaveCSS("font-size", "24px");
  // icon-sm: 20px. Carousel prev/next (desktop only).
  if (!mobile) {
    for (const name of ["Previous", "Next"]) {
      await expect(page.getByRole("button", { name }).locator("svg")).toHaveCSS("font-size", "20px");
    }
  }
});
