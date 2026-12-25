import { expect, type Locator, type Page, type TestInfo } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { FixtureName } from "@/fixtures/registry";

/** axe rule tags used by every accessibility scan, page- or component-level. */
export const AXE_TAGS = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
  "best-practice",
] as const;

/**
 * Every route in the app. Add new pages here and they automatically get
 * screenshot + axe coverage at both viewports.
 */
export const PAGES = [{ name: "home", path: "/" }] as const;

/** Tailwind's `sm` breakpoint in px. Responsive tokens step at `SM - 1` / `SM`. */
export const SM = 640;

/** Whether the test runs in the `mobile` project (390px touch device, playwright.config.ts). */
export function isMobile(testInfo: TestInfo) {
  return testInfo.project.name === "mobile";
}

/** The home page tile that holds `text`. */
export function tile(page: Page, text: string) {
  return page.locator(".bento-component").filter({ has: page.getByText(text, { exact: true }) });
}

/** The social tile's controls (sections/Links.tsx), in tab order, and where its links go. */
export const SOCIALS = [
  { role: "link", name: "GitHub", href: "https://github.com/bliu217" },
  { role: "link", name: "LinkedIn", href: "https://www.linkedin.com/in/bernardliu217/" },
  {
    role: "link",
    name: "Resume",
    href: "https://drive.google.com/file/d/1X1eviocCLNfWs84cwqAdDkDWK2Vxre-S/view?usp=sharing",
  },
  { role: "button", name: "Email" },
] as const;

/**
 * The Projects tab's cards, in the order shown. `name` is the accessible name of
 * the card and its modal, and `period` its dates as text. Written out from the
 * tickets (#48, #49, #56), so a mistake in the data fails the specs.
 */
export const PROJECTS: readonly {
  name: string;
  title: string;
  /** With "Hackathon: " before it where only screen readers are told. */
  subtitle?: string;
  hackathon?: true;
  /** Whether its repo is checked for new Contributions (GLOSSARY.md), so its modal has some. */
  watched?: true;
  /** Whether its modal lists Day-to-day tools. */
  dayToDayTools?: true;
  period: string;
  links: readonly (readonly [label: string, href: string])[];
}[] = [
  {
    name: "Portfolio, This Website",
    title: "Portfolio",
    subtitle: "This Website",
    watched: true,
    period: "Dec 2025 – Present",
    links: [["GitHub", "https://github.com/bliu217/portfoliov4"]],
  },
  {
    name: "Sentinel, Windows Diagnostics Agent",
    title: "Sentinel",
    subtitle: "Windows Diagnostics Agent",
    watched: true,
    period: "Sep 2026 – Present",
    links: [["GitHub", "https://github.com/bliu217/sentinel"]],
  },
  {
    name: "golimiter, Distributed Rate Limiter",
    title: "golimiter",
    subtitle: "Distributed Rate Limiter",
    watched: true,
    period: "Mar 2026 – Present",
    links: [["GitHub", "https://github.com/bliu217/golimiter"]],
  },
  {
    name: "Wet Reminder, Hackathon: nwHacks 2026",
    title: "Wet Reminder",
    subtitle: "Hackathon: nwHacks 2026",
    hackathon: true,
    period: "Jan 2026",
    links: [
      ["Devpost", "https://devpost.com/software/wet-reminder"],
      ["GitHub", "https://github.com/bmpark16/nwHacks2026"],
    ],
  },
  {
    name: "Frequency",
    title: "Frequency",
    period: "May 2025",
    links: [["GitHub", "https://github.com/bliu217/frequencyAPI"]],
  },
  {
    name: "Next Step, GDSC GenAI Hackathon",
    title: "Next Step",
    subtitle: "GDSC GenAI Hackathon",
    hackathon: true,
    dayToDayTools: true,
    period: "Mar 2025",
    links: [
      ["Live site", "https://nextstep-eta.vercel.app"],
      ["GitHub", "https://github.com/renata-liu/nextstep"],
    ],
  },
  {
    name: "Course Insights",
    title: "Course Insights",
    period: "Jan 2025",
    links: [
      ["Demo video", "https://www.youtube.com/watch?v=FqwwuMZ1vn0"],
      ["GitHub", "https://github.com/bliu217/CourseInsights"],
    ],
  },
  {
    name: "Palette",
    title: "Palette",
    period: "May 2024",
    links: [["GitHub", "https://github.com/bliu217/palette"]],
  },
  {
    name: "Retail Tycoon",
    title: "Retail Tycoon",
    dayToDayTools: true,
    period: "Mar 2024",
    links: [["GitHub", "https://github.com/bliu217/Retail-Tycoon"]],
  },
];

/** Each Watched Entry's repo, by the Entry's id. Written out, so a mistake in the data fails the specs. */
export const WATCHED_REPOS = {
  portfolio: "bliu217/portfoliov4-gone",
  sentinel: "bliu217/sentinel",
  golimiter: "bliu217/golimiter",
} as const;

/** Each artwork's alt text (sections/ArtCarousel.tsx), in carousel order. */
export const ARTWORKS = [
  "Poster reading “balance” over blocks of glowing blue on black",
  "Poster reading “escape” under a black and white drawing of an open laptop",
  "Poster reading “this night is eternal” between two mirrored city skylines at night",
  "Mirrored silver chrome shape, like a pair of wings, on black",
] as const;

/** DESIGN.md's corner radii, written out so a wrong token value fails the specs. */
export const RADIUS = { sm: "4px", media: "10px", tile: "30px", full: "9999px" } as const;

/** DESIGN.md's two UI transitions, written out so a wrong token value fails the specs. */
export const TRANSITIONS = {
  /** Hover and opacity changes, tabs. */
  fast: { duration: "0.15s", easing: "cubic-bezier(0, 0, 0.2, 1)" },
  /** Fades of tooltips, edge fades and lightbox images. */
  base: { duration: "0.3s", easing: "cubic-bezier(0, 0, 0.2, 1)" },
} as const;

/**
 * The duration and easing an element's `property` changes with, or null if it
 * changes instantly: no transition covers it (by name or `all`), or its
 * duration is 0s.
 */
export async function transitionOf(locator: Locator, property: "color" | "opacity" | "background-color") {
  return locator.evaluate((el, name) => {
    const css = getComputedStyle(el);
    // The last entry that covers the property wins.
    const index = css.transitionProperty
      .split(", ")
      .findLastIndex((entry) => entry === name || entry === "all");
    if (index === -1) return null;
    // Durations and easings pair up with properties by position, repeating when
    // there are fewer. Commas inside cubic-bezier() don't separate entries.
    const entryOf = (list: string) => {
      const entries = list.split(/, (?![^(]*\))/);
      return entries[index % entries.length];
    };
    const duration = entryOf(css.transitionDuration);
    if (parseFloat(duration) === 0) return null;
    return { duration, easing: entryOf(css.transitionTimingFunction) };
  }, property);
}

/**
 * Freeze time before navigation so JS-driven motion (the MostUsedApps
 * requestAnimationFrame marquee) stays at its initial position. CSS animations
 * are handled by `animations: "disabled"` in playwright.config.ts.
 *
 * Install well before the pause time: if the page's document is created between
 * the two calls, its clock is already running, and pausing at the install time
 * fails with "Cannot fast-forward to the past".
 */
export async function freezeClock(page: Page) {
  await page.clock.install({ time: new Date("2025-12-31T23:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:00Z"));
}

/** Wait until the page is visually settled: fonts, data, and all images. */
export async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  // next/image lazy-loads offscreen images; force them so full-page shots are complete.
  await page.evaluate(() => {
    document
      .querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
      .forEach((img) => (img.loading = "eager"));
  });
  await page.waitForFunction(() =>
    Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0),
  );
}

export async function gotoSettled(
  page: Page,
  path: string,
  { frozen = true }: { frozen?: boolean } = {},
) {
  // axe relies on timers, so scans pass { frozen: false }.
  if (frozen) await freezeClock(page);
  await page.goto(path);
  await settle(page);
}

/**
 * Open a component's fixtures page (`/__fixtures/<name>`, rendered from
 * `<Name>.fixtures.tsx`) and wait until it is settled. Only served when the
 * app runs with ENABLE_FIXTURES=1, which playwright.config.ts sets.
 */
export async function openFixture(
  page: Page,
  name: FixtureName,
  options: { frozen?: boolean } = {},
) {
  await gotoSettled(page, `/__fixtures/${name}`, options);
}

/** The Contributions section of an Entry Details, in a fixture or an Entry's modal. */
export function contributionsSection(details: Locator) {
  return details
    .locator("section")
    .filter({ has: details.page().getByRole("heading", { name: "Contributions" }) });
}

/** One rendered variant/state on a fixtures page, by its fixture id. */
export function fixture(page: Page, id: string) {
  return page.locator(`[data-fixture="${id}"]`);
}

/** The clipboard's text. The test needs the `clipboard-read` permission. */
export async function readClipboard(page: Page) {
  return page.evaluate(() => navigator.clipboard.readText());
}

/** Axe-scan the current page with AXE_TAGS and return axe's full violation report. */
export async function axeScan(page: Page) {
  const results = await new AxeBuilder({ page }).withTags([...AXE_TAGS]).analyze();
  return results.violations;
}

/**
 * Resolve a color token (`--color-<name>` in globals.css `@theme`) to the
 * computed color string the browser reports, e.g. `"rgba(248, 248, 248, 0.5)"`.
 * Specs compare against this instead of hard-coding token values, so
 * globals.css stays the one source of truth.
 */
export async function tokenColor(page: Page, name: string) {
  return page.evaluate((token) => {
    // An undefined var() would silently fall back to the inherited color.
    if (!getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim()) {
      throw new Error(`Color token --color-${token} is not defined`);
    }
    const probe = document.createElement("span");
    probe.style.color = `var(--color-${token})`;
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  }, name);
}

/**
 * Expect DESIGN.md's focus ring on `control`, which must already have keyboard
 * focus. `inset`: drawn inside its edge, for a region whose container clips.
 */
export async function expectFocusRing(control: Locator, { inset = false } = {}) {
  await expect(control).toHaveCSS("outline-style", "solid");
  await expect(control).toHaveCSS("outline-width", "2px");
  await expect(control).toHaveCSS("outline-offset", inset ? "-2px" : "2px");
  await expect(control).toHaveCSS("outline-color", await tokenColor(control.page(), "ink"));
}

/** The edges of `region` that show an Edge Fade, and how tall it is. Found by what it paints: it has no role or name. */
export async function visibleFades(region: Locator) {
  return region.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const shown: { top?: number; bottom?: number } = {};
    for (const child of el.querySelectorAll("*")) {
      const { backgroundImage, opacity } = getComputedStyle(child);
      if (!backgroundImage.startsWith("linear-gradient") || Number(opacity) < 1) continue;
      const { top, bottom, height } = child.getBoundingClientRect();
      if (Math.abs(top - box.top) < 1) shown.top = height;
      if (Math.abs(bottom - box.bottom) < 1) shown.bottom = height;
    }
    return shown;
  });
}

/** Scroll the first scroll container in `region` that overflows to `top` px, or to its end. */
export async function scrollTo(region: Locator, top: number | "end") {
  await region.evaluate((el, to) => {
    const scroller = Array.from(el.querySelectorAll("*")).find(
      (child) =>
        child.scrollHeight > child.clientHeight &&
        ["auto", "scroll"].includes(getComputedStyle(child).overflowY),
    );
    if (!scroller) throw new Error("Nothing in the region scrolls");
    scroller.scrollTop = to === "end" ? scroller.scrollHeight : to;
  }, top);
}

/** Expect Tab and Shift+Tab to leave the focus on `control`, which must already have it. */
export async function expectTabStaysOn(control: Locator) {
  for (const key of ["Tab", "Tab", "Shift+Tab", "Shift+Tab"]) {
    await control.page().keyboard.press(key);
    await expect(control).toBeFocused();
  }
}

/** The alpha channel of a computed `rgb()`/`rgba()` color string (1 when opaque). */
export function alphaOf(color: string) {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) throw new Error(`Not an rgb()/rgba() color: ${color}`);
  const parts = match[1].split(/[\s,/]+/).filter(Boolean);
  return parts.length === 4 ? Number(parts[3]) : 1;
}
