import { test, expect } from "@playwright/test";
import { expectFocusRing, gotoSettled } from "./helpers";

test("a control with no focus style of its own still gets the focus ring", async ({ page }) => {
  await gotoSettled(page, "/");
  // Bare elements, as a new section might add them, first in the tab order.
  await page.evaluate(() => {
    const bare = document.createElement("div");
    bare.innerHTML = `<a href="#x">Bare link</a><button>Bare button</button>
      <input aria-label="Bare field"><div tabindex="0">Bare stop</div>`;
    document.body.prepend(bare);
  });
  for (const control of [
    page.getByRole("link", { name: "Bare link" }),
    page.getByRole("button", { name: "Bare button" }),
    page.getByRole("textbox", { name: "Bare field" }),
    page.getByText("Bare stop"),
  ]) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
    await expectFocusRing(control);
  }
});

test("a mouse click doesn't draw the focus ring", async ({ page }) => {
  await gotoSettled(page, "/");
  const projects = page.getByRole("tab", { name: "Projects", exact: true });
  await projects.click();
  await expect(projects).toBeFocused();
  await expect(projects).toHaveCSS("outline-style", "none");
});
