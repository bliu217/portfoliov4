import { test, expect } from "@playwright/test";
import { experiences, projects } from "@/utils/ExperiencesAndProjectsData";
import type { Lesson, StoredEntry } from "@/utils/entry";
import { lessonProblems } from "@/utils/learningDiary";
import { gotoSettled } from "./helpers";

/** The Learning Diary data, and its lessons in an Entry's modal. Their look is covered by EntryDetails.spec.ts. */

const entry = (lessons: Lesson[], id = "acme"): StoredEntry => ({
  id,
  title: "Developer",
  imageUrl: "/images/gr.jpg",
  period: { start: "2025", end: null },
  description: "Wrote code.",
  learningDiary: { lessons },
});

test.describe("the Learning Diary data", () => {
  test("is valid", () => {
    expect(lessonProblems([...experiences, ...projects])).toEqual([]);
  });

  const valid: Lesson = { title: "Small changes", body: "Ship small changes." };
  const other: Lesson = { title: "Tests", body: "Test what a visitor sees." };

  test("the check accepts valid data, and the same title in two Entries", () => {
    expect(lessonProblems([entry([valid, other]), entry([valid], "other")])).toEqual([]);
  });

  const broken: Record<string, Lesson[]> = {
    "an empty title": [{ ...valid, title: " " }],
    "an empty body": [{ ...valid, body: "" }],
    "two matching titles in one Entry": [valid, { ...other, title: "small changes " }],
  };

  for (const [problem, lessons] of Object.entries(broken)) {
    test(`the check fails on ${problem}`, () => {
      expect(lessonProblems([entry(lessons)])).toHaveLength(1);
    });
  }
});

test.describe("on the home page", () => {
  const uxHub = experiences.find(({ id }) => id === "ux-hub")!.learningDiary!;

  test("UX Hub's lessons are closed boxes under the intro, which open on a click", async ({
    page,
  }) => {
    await gotoSettled(page, "/");
    await page.getByRole("button", { name: "Developer, Club Executive @ UBC UX Hub" }).click();
    const section = page
      .getByRole("dialog")
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: "Learning Diary" }) });
    await expect(section.getByText(uxHub.intro!)).toBeVisible();
    const items = section.getByRole("listitem");
    await expect(items.locator("summary")).toHaveText(uxHub.lessons.map(({ title }) => title));
    for (const { body } of uxHub.lessons) await expect(section.getByText(body)).toBeHidden();
    const [first, second] = uxHub.lessons;
    await items.first().getByText(first.title).click();
    await expect(section.getByText(first.body)).toBeVisible();
    await expect(section.getByText(second.body)).toBeHidden();
  });

  test("a blank line in a lesson's body starts a new paragraph", async ({ page }) => {
    const lesson = experiences
      .find(({ id }) => id === "global-relay")!
      .learningDiary!.lessons.find(({ body }) => body.includes("\n\n"))!;
    const paragraphs = lesson.body.split("\n\n");
    await gotoSettled(page, "/");
    await page.getByRole("button", { name: "Software Developer, Co-op @ Global Relay" }).click();
    const box = page.getByRole("dialog").locator("details").filter({ hasText: lesson.title });
    await box.locator("summary").click();
    await expect(box.locator("p")).toHaveText(paragraphs);
  });
});
