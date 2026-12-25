import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, hackathonEntry, minimalEntry } from "@/fixtures/entries";
import EntryCard from "./EntryCard";

/** Fixture ids, shared with EntryCard.spec.ts. */
export const ids = {
  withSubtitle: "with-subtitle",
  withoutSubtitle: "without-subtitle",
  hackathon: "hackathon",
  namedHackathon: "named-hackathon",
} as const;

export default function EntryCardFixtures() {
  return (
    <>
      <Fixture id={ids.withSubtitle} label="With subtitle">
        <EntryCard entry={fullEntry} />
      </Fixture>
      <Fixture id={ids.withoutSubtitle} label="Without subtitle">
        <EntryCard entry={minimalEntry} />
      </Fixture>
      <Fixture id={ids.hackathon} label="Built at a hackathon">
        <EntryCard entry={hackathonEntry} />
      </Fixture>
      <Fixture id={ids.namedHackathon} label="Built at a hackathon whose name says so, and wraps on a phone">
        <EntryCard entry={{ ...hackathonEntry, subtitle: "Acme Student Developer Club Hackathon" }} />
      </Fixture>
    </>
  );
}
