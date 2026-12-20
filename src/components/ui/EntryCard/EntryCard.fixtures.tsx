import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, minimalEntry } from "@/fixtures/entries";
import EntryCard from "./EntryCard";

/** Fixture ids, shared with EntryCard.spec.ts. */
export const ids = { withSubtitle: "with-subtitle", withoutSubtitle: "without-subtitle" } as const;

export default function EntryCardFixtures() {
  return (
    <>
      <Fixture id={ids.withSubtitle} label="With subtitle">
        <EntryCard entry={fullEntry} />
      </Fixture>
      <Fixture id={ids.withoutSubtitle} label="Without subtitle">
        <EntryCard entry={minimalEntry} />
      </Fixture>
    </>
  );
}
