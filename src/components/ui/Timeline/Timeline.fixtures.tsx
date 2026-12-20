import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, minimalEntry, projectEntry } from "@/fixtures/entries";
import type { Entry } from "@/utils/entry";
import Timeline from "./Timeline";

/** Fixture ids, shared with Timeline.spec.ts. */
export const ids = { several: "several", single: "single" } as const;

/** Out of order on purpose. */
const several: Entry[] = [
  { ...minimalEntry, title: "Ended first", period: { start: "2023-01", end: "2023-04" } },
  { ...fullEntry, title: "Ended last", period: { start: "2024-05", end: "2025-08" } },
  { ...fullEntry, title: "Ongoing, older", period: { start: "2024-09", end: null } },
  { ...fullEntry, title: "Ended last, started later", period: { start: "2025-01", end: "2025-08" } },
  { ...minimalEntry, title: "Ongoing, newer", period: { start: "2025-09", end: null } },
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
    </>
  );
}
