import { faAt } from "@fortawesome/free-solid-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import CopyButton from "./CopyButton";

/** Fixture ids, shared with CopyButton.spec.ts. */
export const ids = { copy: "copy" } as const;

/** What the fixture's button copies. */
export const VALUE = "someone@example.com";

/** Hover, focus and "copied" are states of this one; the spec puts it there. */
export default function CopyButtonFixtures() {
  return (
    // Centered with room above, where the tooltip shows.
    <Fixture id={ids.copy} label="Copies a value">
      <div className="flex justify-center p-xl">
        <CopyButton value={VALUE} icon={faAt} label="Email" />
      </div>
    </Fixture>
  );
}
