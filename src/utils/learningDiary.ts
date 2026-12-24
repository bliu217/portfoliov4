import type { StoredEntry } from "@/utils/entry";

/**
 * What is wrong with the Entries' Learning Diaries, one line per problem. Empty
 * when they are valid: every lesson has a title and a body, and no two lessons
 * of one Entry share a title.
 */
export function lessonProblems(entries: readonly StoredEntry[]): string[] {
  const problems: string[] = [];
  for (const { id, learningDiary } of entries) {
    const titles = new Set<string>();
    learningDiary?.lessons.forEach(({ title, body }, i) => {
      const lesson = `${id}: lesson ${i + 1}`;
      if (!title.trim()) problems.push(`${lesson}: empty title`);
      if (!body.trim()) problems.push(`${lesson}: empty body`);
      const key = title.trim().toLowerCase();
      if (key && titles.has(key)) problems.push(`${lesson}: duplicate title "${title}"`);
      titles.add(key);
    });
  }
  return problems;
}
