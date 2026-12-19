"use client";
import { useState } from "react";
import { faCircleChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import IconButton from "./IconButton";

/** Fixture ids, shared with IconButton.spec.ts. */
export const ids = { enabled: "enabled", disabled: "disabled" } as const;

/** Counts its clicks, so the spec can tell that one got through. */
function Counter({ disabled }: { disabled?: boolean }) {
  const [clicks, setClicks] = useState(0);
  return (
    // Padded, so that the focus ring stays inside the fixture.
    <div className="flex items-center gap-sm p-sm">
      <IconButton
        icon={faCircleChevronRight}
        label="Next"
        disabled={disabled}
        onClick={() => setClicks((count) => count + 1)}
      />
      <output aria-label="Clicks">{clicks}</output>
    </div>
  );
}

/** Hover and focus are states of these two; the spec puts them there. */
export default function IconButtonFixtures() {
  return (
    <>
      <Fixture id={ids.enabled} label="Enabled">
        <Counter />
      </Fixture>
      <Fixture id={ids.disabled} label="Disabled">
        <Counter disabled />
      </Fixture>
    </>
  );
}
