"use client";
import { useState } from "react";
import { faCircleChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import IconButton, { type IconButtonProps } from "./IconButton";

/** Fixture ids, shared with IconButton.spec.ts. */
export const ids = {
  enabled: "enabled",
  disabled: "disabled",
  large: "large",
  largeDisabled: "large-disabled",
} as const;

/** Counts its clicks, so the spec can tell that one got through. */
function Counter({ size, disabled }: Pick<IconButtonProps, "size" | "disabled">) {
  const [clicks, setClicks] = useState(0);
  return (
    // Padded, so that the focus ring stays inside the fixture.
    <div className="flex items-center gap-sm p-sm">
      <IconButton
        icon={faCircleChevronRight}
        label="Next"
        size={size}
        disabled={disabled}
        onClick={() => setClicks((count) => count + 1)}
      />
      <output aria-label="Clicks">{clicks}</output>
    </div>
  );
}

/** Hover and focus are states of these; the spec puts them there. */
export default function IconButtonFixtures() {
  return (
    <>
      <Fixture id={ids.enabled} label="Enabled">
        <Counter />
      </Fixture>
      <Fixture id={ids.disabled} label="Disabled">
        <Counter disabled />
      </Fixture>
      <Fixture id={ids.large} label="Large">
        <Counter size="lg" />
      </Fixture>
      <Fixture id={ids.largeDisabled} label="Large, disabled">
        <Counter size="lg" disabled />
      </Fixture>
    </>
  );
}
