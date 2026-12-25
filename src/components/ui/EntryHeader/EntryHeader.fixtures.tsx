import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, hackathonEntry, minimalEntry } from "@/fixtures/entries";
import EntryHeader from "./EntryHeader";

/** Fixture ids, shared with EntryHeader.spec.ts. */
export const ids = {
  withSubtitle: "with-subtitle",
  withoutSubtitle: "without-subtitle",
  hackathon: "hackathon",
  namedHackathon: "named-hackathon",
} as const;

export default function EntryHeaderFixtures() {
  return (
    <>
      <Fixture id={ids.withSubtitle} label="With subtitle">
        <EntryHeader {...fullEntry} />
      </Fixture>
      <Fixture id={ids.withoutSubtitle} label="Without subtitle">
        <EntryHeader {...minimalEntry} />
      </Fixture>
      <Fixture id={ids.hackathon} label="Built at a hackathon">
        <EntryHeader {...hackathonEntry} />
      </Fixture>
      <Fixture id={ids.namedHackathon} label="Built at a hackathon whose name says so, and wraps on a phone">
        <EntryHeader {...hackathonEntry} subtitle="Acme Student Developer Club Hackathon" />
      </Fixture>
    </>
  );
}
