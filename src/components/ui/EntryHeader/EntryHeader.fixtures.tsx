import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, minimalEntry } from "@/fixtures/entries";
import EntryHeader from "./EntryHeader";

/** Fixture ids, shared with EntryHeader.spec.ts. */
export const ids = { withSubtitle: "with-subtitle", withoutSubtitle: "without-subtitle" } as const;

export default function EntryHeaderFixtures() {
  return (
    <>
      <Fixture id={ids.withSubtitle} label="With subtitle">
        <EntryHeader {...fullEntry} />
      </Fixture>
      <Fixture id={ids.withoutSubtitle} label="Without subtitle">
        <EntryHeader {...minimalEntry} />
      </Fixture>
    </>
  );
}
