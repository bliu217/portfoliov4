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
  smLeft: "sm-left",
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
      <Fixture id={ids.smTop} label="Small, on the top">
        <Frame>
          <EdgeFade side="top" size="sm" />
        </Frame>
      </Fixture>
      <Fixture id={ids.smLeft} label="Small, on the left">
        <Frame>
          <EdgeFade side="left" size="sm" />
        </Frame>
      </Fixture>
      <Fixture id={ids.tileTop} label="Tile corners on the top">
        <Frame>
          <EdgeFade side="top" corners="tile" />
        </Frame>
      </Fixture>
      <Fixture id={ids.tileBottom} label="Tile corners on the bottom">
        <Frame>
          <EdgeFade side="bottom" corners="tile" />
        </Frame>
      </Fixture>
      <Fixture id={ids.tileLeft} label="Tile corners on the left">
        <Frame>
          <EdgeFade side="left" corners="tile" />
        </Frame>
      </Fixture>
      <Fixture id={ids.tileRight} label="Tile corners on the right">
        <Frame>
          <EdgeFade side="right" corners="tile" />
        </Frame>
      </Fixture>
      <Fixture id={ids.hidden} label="Not visible">
        <Frame>
          <EdgeFade side="top" visible={false} />
        </Frame>
      </Fixture>
    </div>
  );
}
