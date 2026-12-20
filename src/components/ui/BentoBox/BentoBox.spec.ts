import { test, expect, type Locator } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { SM, fixture, openFixture } from "@e2e/helpers";
import { FILL_CONTENT, ids } from "./BentoBox.fixtures";

/**
 * BentoBox is never interactive, so it has no hover/focus/selected states:
 * coverage is rendering, accessibility and visuals per variant.
 */

/** Expect the "Vancouver" title to sit in the middle of `region`. */
async function expectTitleCentered(region: Locator) {
  const middle = async (locator: Locator) => {
    const box = await locator.boundingBox();
    return [box!.x + box!.width / 2, box!.y + box!.height / 2];
  };
  const [x, y] = await middle(region.getByText("Vancouver"));
  const [regionX, regionY] = await middle(region);
  expect(Math.abs(x - regionX)).toBeLessThanOrEqual(1);
  expect(Math.abs(y - regionY)).toBeLessThanOrEqual(1);
}

test.describe("BentoBox", () => {
  test("label tile shows just its title", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, ids.titleOnly);
    await expect(tile).toHaveText("Vancouver");
  });

  test("tile with body shows its title above the body", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, ids.withBody);
    await expect(tile.getByText("About me", { exact: true })).toBeVisible();
    await expect(tile.getByText(/I build things for the web/)).toBeVisible();
    const title = await tile.getByText("About me", { exact: true }).boundingBox();
    const body = await tile.getByText(/I build things for the web/).boundingBox();
    expect(title!.y + title!.height).toBeLessThanOrEqual(body!.y);
  });

  test("title is a level 2 heading", async ({ page }) => {
    await openFixture(page, "BentoBox");
    for (const [id, name] of [
      [ids.titleOnly, "Vancouver"],
      [ids.withBody, "About me"],
    ]) {
      const heading = fixture(page, id).getByRole("heading");
      await expect(heading).toHaveCount(1);
      await expect(fixture(page, id).getByRole("heading", { name, level: 2 })).toBeVisible();
    }
    await expect(fixture(page, ids.childrenOnly).getByRole("heading")).toHaveCount(0);
  });

  test("titleAs sets the heading level", async ({ page }) => {
    await openFixture(page, "BentoBox");
    for (const [id, name, level] of [
      [ids.titleAsH1, "Bernard Liu", 1],
      [ids.titleAs, "Side projects", 3],
    ] as const) {
      await expect(fixture(page, id).getByRole("heading", { name, level })).toBeVisible();
    }
  });

  test("tiles without a class name carry no stray class", async ({ page }) => {
    await openFixture(page, "BentoBox");
    await expect(page.locator("main .undefined")).toHaveCount(0);
  });

  test("tile with children and no title shows only its children", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, ids.childrenOnly);
    await expect(tile.locator("svg")).toBeVisible();
    await expect(tile).toHaveText("");
    // The maple leaf is decorative: hidden from assistive tech, no image role.
    await expect(tile.getByRole("img")).toHaveCount(0);
  });

  test("label tile centers its title", async ({ page }) => {
    await openFixture(page, "BentoBox");
    await expectTitleCentered(fixture(page, ids.titleOnly));
  });

  test("a class name can stretch a label tile across its row", async ({ page }) => {
    await openFixture(page, "BentoBox");
    // Without its w-full the tile shrinks to its title, at the start of the row.
    await expectTitleCentered(fixture(page, ids.titleOnlyWithClassName));
  });

  // DESIGN.md › Layout: tiles are padded 24px, and gap-md (24px) is what the
  // Spotify and Most Used Apps tiles pass as their className.
  test("content is padded 24px, and a class name can space title and body", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const region = fixture(page, ids.withClassName);
    const tile = await region.boundingBox();
    const title = await region.getByText("Recently Played").boundingBox();
    const body = await region.getByText("Nothing playing right now.").boundingBox();
    expect(title!.x - tile!.x).toBeCloseTo(24, 0);
    expect(title!.y - tile!.y).toBeCloseTo(24, 0);
    expect(tile!.y + tile!.height - (body!.y + body!.height)).toBeCloseTo(24, 0);
    expect(body!.y - (title!.y + title!.height)).toBeCloseTo(24, 0);
  });

  for (const [width, padding] of [
    [1023, "16px"],
    [1024, "24px"],
  ] as const) {
    test(`compact padding is ${padding} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "BentoBox");
      const tile = fixture(page, ids.compact).locator(".bento-component");
      await expect(tile).toHaveCSS("padding", padding);
    });
  }

  // DESIGN.md › Layout: 24px of padding around content and 24px (gap-md) between
  // title and body, whether the content is shorter or taller than the tile.
  for (const id of [ids.fill, ids.fillTallContent]) {
    test(`${id}: body takes exactly the height left under the title`, async ({ page }) => {
      await openFixture(page, "BentoBox");
      const region = fixture(page, id);
      const tile = (await region.boundingBox())!;
      const title = (await region.getByRole("heading").boundingBox())!;
      const content = (await region.getByTestId(FILL_CONTENT).boundingBox())!;
      expect(content.y - (title.y + title.height)).toBeCloseTo(24, 0);
      expect(tile.y + tile.height - (content.y + content.height)).toBeCloseTo(24, 0);
    });
  }

  // The Art tile below `lg`: nothing sets its height, so the content (h-40) does.
  test("a filling body keeps its content's height when the tile's height is automatic", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const region = fixture(page, ids.fillAutoHeight);
    const tile = (await region.boundingBox())!;
    const title = (await region.getByRole("heading").boundingBox())!;
    const content = (await region.getByTestId(FILL_CONTENT).boundingBox())!;
    expect(content.height).toBeCloseTo(160, 0);
    expect(content.y - (title.y + title.height)).toBeCloseTo(24, 0);
    expect(tile.y + tile.height - (content.y + content.height)).toBeCloseTo(24, 0);
  });

  test("tiles are not keyboard stops", async ({ page }) => {
    await openFixture(page, "BentoBox");
    await page.keyboard.press("Tab");
    await expect(page.locator("main :focus")).toHaveCount(0);
  });

  // DESIGN.md › Typography: Headline is 24px below `sm` (640px), 32px from `sm` up.
  for (const [width, size] of [
    [SM - 1, "24px"],
    [SM, "32px"],
  ] as const) {
    test(`title is Headline (${size}) at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "BentoBox");
      for (const [id, title] of [
        [ids.titleOnly, "Vancouver"],
        [ids.withBody, "About me"],
      ]) {
        const el = fixture(page, id).getByText(title, { exact: true });
        await expect(el).toHaveCSS("font-size", size);
        await expect(el).toHaveCSS("font-weight", "700");
      }
    });
  }

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "BentoBox");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "BentoBox");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});
