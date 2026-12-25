import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, hackathonEntry, minimalEntry, projectEntry } from "@/fixtures/entries";
import type { Entry } from "@/utils/entry";
import Timeline from "./Timeline";

/** Fixture ids, shared with Timeline.spec.ts. */
export const ids = { several: "several", single: "single", projects: "projects" } as const;

/** Out of order on purpose. */
const several: Entry[] = [
  { ...minimalEntry, title: "Ended first", period: { start: "2023-01", end: "2023-04" } },
  { ...fullEntry, title: "Ended last", period: { start: "2024-05", end: "2025-08" } },
  { ...fullEntry, title: "Ongoing, older", period: { start: "2024-09", end: null } },
  { ...fullEntry, title: "Ended last, started later", period: { start: "2025-01", end: "2025-08" } },
  { ...minimalEntry, title: "Ongoing, newer", period: { start: "2025-09", end: null } },
];

/** Out of order on purpose. The ongoing ones' last commits are in another order than their starts. */
const projects: Entry[] = [
  { ...hackathonEntry, title: "Ended first" },
  { ...minimalEntry, title: "Worked on longest ago", period: { start: "2025-11", end: null }, lastCommit: "2025-11-30" },
  { ...projectEntry, title: "Ended last", period: { start: "2025-05", end: "2025-05" } },
  { ...projectEntry, title: "Worked on last", period: { start: "2025-02", end: null }, lastCommit: "2025-12-24" },
  { ...minimalEntry, title: "Worked on before that", period: { start: "2025-09", end: null }, lastCommit: "2025-12-09" },
];

export default function TimelineFixtures() {
  return (
    <>
      <Fixture id={ids.several} label="Several entries">
        <Timeline entries={several} />
      </Fixture>
      <Fixture id={ids.single} label="A single entry, dated by year">
        <Timeline entries={[projectEntry]} />
      </Fixture>
      <Fixture id={ids.projects} label="Projects, the ongoing ones by last commit">
        <Timeline entries={projects} />
      </Fixture>
    </>
  );
}
