import { Fixture } from "@/fixtures/Fixture";
import { fullEntry, hackathonEntry, minimalEntry, projectEntry } from "@/fixtures/entries";
import type { Entry } from "@/utils/entry";
import EntryDetails from "./EntryDetails";

/** Fixture ids, shared with EntryDetails.spec.ts. */
export const ids = {
  full: "full",
  minimal: "minimal",
  project: "project",
  hackathon: "hackathon",
} as const;

/** The panel of a Modal, with no dialog around it. */
const Sheet = ({ entry }: { entry: Entry }) => (
  <div className="flex max-h-container-sm max-w-modal flex-col overflow-hidden rounded-tile bg-surface-overlay font-medium">
    <EntryDetails entry={entry} />
  </div>
);

export default function EntryDetailsFixtures() {
  return (
    <>
      <Fixture id={ids.full} label="Every part">
        <Sheet entry={fullEntry} />
      </Fixture>
      <Fixture id={ids.minimal} label="Description only, ongoing">
        <Sheet entry={minimalEntry} />
      </Fixture>
      <Fixture id={ids.project} label="A Project with a link">
        <Sheet entry={projectEntry} />
      </Fixture>
      <Fixture id={ids.hackathon} label="Built at a hackathon, with several links">
        <Sheet entry={hackathonEntry} />
      </Fixture>
    </>
  );
}
