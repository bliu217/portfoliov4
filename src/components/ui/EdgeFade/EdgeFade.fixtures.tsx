import type { ReactNode } from "react";
import { Fixture } from "@/fixtures/Fixture";
import EdgeFade from "./index";

/** Fixture ids, shared with EdgeFade.spec.ts. */
export const ids = {
  top: "top",
  bottom: "bottom",
  left: "left",
  right: "right",
  smTop: "sm-top",
  smBottom: "sm-bottom",
  smLeft: "sm-left",
  smRight: "sm-right",
  tileTop: "tile-top",
  tileBottom: "tile-bottom",
  tileLeft: "tile-left",
  tileRight: "tile-right",
  hidden: "hidden",
} as const;

/** The content being faded, filled with Ink so the dark fade stands out on it. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-40 bg-ink">
      <button type="button" className="size-full text-canvas">
        Content
      </button>
      {children}
    </div>
  );
}

export default function EdgeFadeFixtures() {
  return (
    <div className="flex flex-col gap-md p-md">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <Fixture key={side} id={ids[side]} label={`Fade on the ${side}`}>
          <Frame>
            <EdgeFade side={side} />
          </Frame>
        </Fixture>
      ))}
      {(
        [
          ["top", ids.smTop],
          ["bottom", ids.smBottom],
          ["left", ids.smLeft],
          ["right", ids.smRight],
        ] as const
      ).map(([side, id]) => (
        <Fixture key={id} id={id} label={`Small, on the ${side}`}>
          <Frame>
            <EdgeFade side={side} size="sm" />
          </Frame>
        </Fixture>
      ))}
      {(
        [
          ["top", ids.tileTop],
          ["bottom", ids.tileBottom],
          ["left", ids.tileLeft],
          ["right", ids.tileRight],
        ] as const
      ).map(([side, id]) => (
        <Fixture key={id} id={id} label={`Tile corners on the ${side}`}>
          <Frame>
            <EdgeFade side={side} corners="tile" />
          </Frame>
        </Fixture>
      ))}
      <Fixture id={ids.hidden} label="Not visible">
        <Frame>
          <EdgeFade side="top" visible={false} />
        </Frame>
      </Fixture>
    </div>
  );
}
