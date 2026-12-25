import type { ReactNode } from "react";
import { Fixture } from "@/fixtures/Fixture";
import { fullEntry } from "@/fixtures/entries";
import { tech } from "@/utils/technologies";
import Architecture from "./Architecture";

/** Fixture ids, shared with Architecture.spec.ts. */
export const ids = { full: "full", someLayers: "some-layers", operationsOnly: "operations-only", testsOnly: "tests-only" } as const;

/** The heading and surface it has in Entry Details, padded so a phone shows as many columns as there. */
const Sheet = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col gap-sm bg-surface-overlay p-sm font-medium">
    <h2 className="text-title font-bold">Entry</h2>
    <h3>Architecture</h3>
    {children}
  </div>
);

export default function ArchitectureFixtures() {
  return (
    <>
      <Fixture id={ids.full} label="Every Layer">
        <Sheet>
          <Architecture layers={fullEntry.architecture!} />
        </Sheet>
      </Fixture>
      {/* No backend, and an empty one counts as none. */}
      <Fixture id={ids.someLayers} label="Some Layers">
        <Sheet>
          <Architecture
            layers={{
              frontend: { builtWith: [tech.nextjs, tech.typescript] },
              backend: { builtWith: [], testedWith: [] },
              data: { builtWith: [tech.postgresql], testedWith: [tech.docker] },
            }}
          />
        </Sheet>
      </Fixture>
      <Fixture id={ids.operationsOnly} label="Operations only">
        <Sheet>
          <Architecture layers={{ operations: { builtWith: [tech.jenkins, tech.linux] } }} />
        </Sheet>
      </Fixture>
      <Fixture id={ids.testsOnly} label="Only what tested a Layer">
        <Sheet>
          <Architecture layers={{ backend: { builtWith: [], testedWith: [tech.junit] } }} />
        </Sheet>
      </Fixture>
    </>
  );
}
