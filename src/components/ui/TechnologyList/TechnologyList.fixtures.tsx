import { Fixture } from "@/fixtures/Fixture";
import { tech } from "@/utils/technologies";
import TechnologyList from "./TechnologyList";

/** Fixture ids, shared with TechnologyList.spec.ts. */
export const ids = { wrap: "wrap", columns: "columns", long: "long", all: "all" } as const;

export const technologies = [tech.react, tech.typescript, tech.rest, tech.linux, tech.jfr];

export const longNames = [tech.mongodb, tech.firebaseStorage, tech.googleColab];

export default function TechnologyListFixtures() {
  return (
    <>
      <Fixture id={ids.wrap} label="Wrapping row">
        <TechnologyList technologies={technologies} />
      </Fixture>
      <Fixture id={ids.columns} label="Columns below lg">
        <div className="@container">
          <TechnologyList technologies={technologies} layout="columns" />
        </div>
      </Fixture>
      {/* As narrow as two columns get, with names that don't fit beside each other. */}
      <Fixture id={ids.long} label="Columns with long names">
        <div className="@container max-w-64">
          <TechnologyList technologies={longNames} layout="columns" />
        </div>
      </Fixture>
      {/* Every logo on the surface they sit on, so one that can't be seen there shows up. */}
      <Fixture id={ids.all} label="Every technology">
        <div className="bg-surface-raised p-sm">
          <TechnologyList technologies={Object.values(tech)} />
        </div>
      </Fixture>
    </>
  );
}
