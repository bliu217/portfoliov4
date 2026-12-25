import { test, expect, type Locator, type Page } from "@playwright/test";
import {
  ARTWORKS,
  expectFocusRing,
  gotoSettled,
  isMobile,
  PROJECTS,
  readClipboard,
  SOCIALS,
  tile,
} from "./helpers";

/**
 * A walk through the home page with nothing but the keyboard: no click, hover
 * or focus() from the script, so every control has to be a real Tab stop.
 */

/** Press Tab and expect it to land on `control`, with a visible focus ring. */
async function tabTo(page: Page, control: Locator) {
  await page.keyboard.press("Tab");
  await expect(control).toBeFocused();
  await expect(control).toBeInViewport();
  await expectFocusRing(control);
}

/** Press Enter on the focused link and expect `href` to open in a new tab. */
async function enterOpens(page: Page, href: string) {
  const opened = page.context().waitForEvent("page");
  await page.keyboard.press("Enter");
  const site = await opened;
  await site.waitForURL(href);
  await site.close();
}

test("keyboard only: every control can be reached and operated, in order", async ({
  page,
  context,
}, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  // The links' sites are stand-ins: the test must not depend on them.
  await context.route(/^https:/, (route) => route.fulfill({ body: "Another site" }));
  await gotoSettled(page, "/");
  const tab = (name: string) => page.getByRole("tab", { name, exact: true });
  const button = (name: string) => page.getByRole("button", { name, exact: true });

  // The section's tabs.
  await tabTo(page, tab("Experiences"));
  await page.keyboard.press("ArrowRight");
  await expect(tab("Projects")).toBeFocused();
  await expectFocusRing(tab("Projects"));
  // Each of its Timeline's cards opens a dialog, whose links open in turn, and
  // gets the focus back.
  for (const { name, links } of PROJECTS) {
    await page.keyboard.press("Tab");
    await expect(button(name)).toBeFocused();
    await expect(button(name)).toBeInViewport();
    await expectFocusRing(button(name), { inset: true });
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name, exact: true });
    await expect(dialog).toBeVisible();
    await expect(button("Close")).toBeFocused();
    for (const [label, href] of links) {
      await tabTo(page, dialog.getByRole("link", { name: label, exact: true }));
      await enterOpens(page, href);
    }
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(button(name)).toBeFocused();
  }
  for (const { name } of PROJECTS.slice(0, -1).toReversed()) {
    await page.keyboard.press("Shift+Tab");
    await expect(button(name)).toBeFocused();
  }
  await page.keyboard.press("Shift+Tab");
  await expect(tab("Projects")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(tab("Experiences")).toBeFocused();

  // The Timeline's cards, newest first. Each opens a dialog that has to scroll.
  for (const { name, site } of [
    { name: "Developer, Club Executive @ UBC UX Hub", site: "https://www.ubcuxhub.ca/" },
    { name: "Software Developer, Co-op @ Global Relay" },
  ]) {
    const card = button(name);
    await page.keyboard.press("Tab");
    await expect(card).toBeFocused();
    await expect(card).toBeInViewport();
    await expectFocusRing(card, { inset: true });
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name, exact: true });
    await expect(dialog).toBeVisible();
    await expect(button("Close")).toBeFocused();
    if (site) {
      await tabTo(page, dialog.getByRole("link", { name: "Live site", exact: true }));
      await enterOpens(page, site);
    }
    // Its first Disclosure is the next stop, and the keys scroll the part it is in.
    const box = dialog.locator("summary").first();
    await tabTo(page, box);
    const toEnd = () =>
      box.evaluate((el) => {
        let scroller = el.parentElement!;
        while (getComputedStyle(scroller).overflowY !== "auto") scroller = scroller.parentElement!;
        return scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;
      });
    await page.keyboard.press("Home");
    // Scrolling is smooth, so wait for it, as for End.
    await expect.poll(toEnd).toBeGreaterThan(50);
    await page.keyboard.press("End");
    await expect.poll(toEnd).toBeLessThan(2);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(card).toBeFocused();
  }

  // The social tile.
  for (const social of SOCIALS) {
    await tabTo(page, page.getByRole(social.role, { name: social.name, exact: true }));
    if (social.role === "link") await enterOpens(page, social.href);
  }
  await page.keyboard.press("Enter");
  await expect.poll(() => readClipboard(page)).toBe("bernardliu217@gmail.com");

  await tabTo(page, page.getByRole("link", { name: "Spotify", exact: true }));
  await enterOpens(page, "https://open.spotify.com/track/4Jj48NypRej8Rld9U69Nvm?si=be3530b5da9947de");

  // The art carousel.
  const shows = (alt: string) =>
    expect(tile(page, "Art").getByRole("img")).toHaveAttribute("alt", alt);
  const last = ARTWORKS.length - 1;
  await tabTo(page, button(`Enlarge ${ARTWORKS[0]}`));
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: ARTWORKS[0] })).toBeVisible();
  await expect(button("Close")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(button(`Enlarge ${ARTWORKS[0]}`)).toBeFocused();
  if (!isMobile(testInfo)) {
    await tabTo(page, button("Previous"));
    await page.keyboard.press("Enter");
    await shows(ARTWORKS[last]);
    await tabTo(page, button("Next"));
    await page.keyboard.press("Space");
    await shows(ARTWORKS[0]);
  }
  const dot = (i: number) => button(`Go to image ${i + 1}`);
  for (const i of ARTWORKS.keys()) {
    await tabTo(page, dot(i));
    await page.keyboard.press("Enter");
    await shows(ARTWORKS[i]);
  }
  // And back: the first artwork already showed, so its dot had nothing to change.
  for (let i = last - 1; i >= 0; i--) {
    await page.keyboard.press("Shift+Tab");
    await expect(dot(i)).toBeFocused();
    await page.keyboard.press("Enter");
    await shows(ARTWORKS[i]);
  }
  for (let i = 1; i <= last; i++) await tabTo(page, dot(i));

  // That was the last one, so the walk missed no stop.
  await page.keyboard.press("Tab");
  await expect(page.locator("main :focus")).toHaveCount(0);
});
