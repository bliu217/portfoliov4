"use client";
import { Fixture } from "@/fixtures/Fixture";
import Tooltip from "./Tooltip";

/** Fixture ids, shared with Tooltip.spec.ts. */
export const ids = {
  label: "label",
  description: "description",
  open: "open",
  atStart: "at-start",
  atEnd: "at-end",
} as const;

export default function TooltipFixtures() {
  return (
    <>
      {/* Centered with room above, where the tooltip shows. */}
      <Fixture id={ids.label} label="Names its trigger">
        <div className="flex justify-center p-xl">
          <Tooltip text="GitHub">
            {(trigger) => (
              <a href="#github" {...trigger}>
                <span aria-hidden>★</span>
              </a>
            )}
          </Tooltip>
        </div>
      </Fixture>
      <Fixture id={ids.description} label="Describes a trigger with its own name">
        <div className="flex justify-center p-xl">
          <Tooltip text="Copies the address to your clipboard" purpose="description">
            {(trigger) => (
              <button type="button" {...trigger}>
                Email
              </button>
            )}
          </Tooltip>
        </div>
      </Fixture>
      <Fixture id={ids.open} label="Kept open">
        <div className="flex justify-center p-xl">
          <Tooltip text="Saved!" purpose="description" open>
            {(trigger) => (
              <button type="button" {...trigger}>
                Save
              </button>
            )}
          </Tooltip>
        </div>
      </Fixture>
      {/* Triggers too near the edge of a box that clips for a centered tooltip to fit. */}
      <Fixture id={ids.atStart} label="Near the left edge">
        <div className="flex justify-start overflow-hidden px-xs py-xl">
          <Tooltip text="Opens the list of every project" purpose="description">
            {(trigger) => (
              <button type="button" {...trigger}>
                All
              </button>
            )}
          </Tooltip>
        </div>
      </Fixture>
      <Fixture id={ids.atEnd} label="Near the right edge">
        <div className="flex justify-end overflow-hidden px-xs py-xl">
          <Tooltip text="Opens the list of every project" purpose="description">
            {(trigger) => (
              <button type="button" {...trigger}>
                All
              </button>
            )}
          </Tooltip>
        </div>
      </Fixture>
    </>
  );
}
