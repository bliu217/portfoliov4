import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "@/components/ui/BentoBox";
import ScrollShadow from "./ScrollShadow";

/** Fixture ids, shared with ScrollShadow.spec.ts. */
export const ids = {
  overflowing: "overflowing",
  fits: "fits",
  shortFades: "short-fades",
  textOnly: "text-only",
  panel: "panel",
  panelFits: "panel-fits",
} as const;

/**
 * Each tile holds a focusable control, as most real columns do (InfoCard
 * tabs, links, carousel buttons), so keyboard users can scroll the region by
 * tabbing into it. In the text-only fixture the region is the stop instead.
 */
function Tiles({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => (
    <BentoBox key={i} title={`Tile ${i + 1}`}>
      <button type="button" className="self-start">
        Action {i + 1}
      </button>
    </BentoBox>
  ));
}

/** Text in a tile, in a group that names it, as a tab panel does in InfoCard. */
function Panel({ name, paragraphs }: { name: string; paragraphs: number }) {
  return (
    <BentoBox>
      <div role="group" aria-label={name}>
        <ScrollShadow variant="panel">
          <div className="flex flex-col gap-sm">
            {Array.from({ length: paragraphs }, (_, i) => (
              <p key={i}>Paragraph {i + 1}: what the team needed, what I tried, and what we shipped.</p>
            ))}
          </div>
        </ScrollShadow>
      </div>
    </BentoBox>
  );
}

export default function ScrollShadowFixtures() {
  return (
    <>
      {/* As used by the layout columns: a fixed-height stack of tiles. */}
      <Fixture id={ids.overflowing} label="Overflowing content">
        <div className="h-80">
          <ScrollShadow label="Tiles" scrollClassName="flex flex-col gap-md scrollbar-hide">
            <Tiles count={6} />
          </ScrollShadow>
        </div>
      </Fixture>
      <Fixture id={ids.fits} label="Content that fits">
        <div className="h-80">
          <ScrollShadow label="Tiles" scrollClassName="flex flex-col gap-md scrollbar-hide">
            <Tiles count={1} />
          </ScrollShadow>
        </div>
      </Fixture>
      <Fixture id={ids.shortFades} label="Short fades">
        <div className="h-80">
          <ScrollShadow
            label="Tiles"
            scrollClassName="flex flex-col gap-md scrollbar-hide"
            fadeSize="sm"
          >
            <Tiles count={6} />
          </ScrollShadow>
        </div>
      </Fixture>
      {/* Nothing in here takes the focus, so the region itself does. */}
      <Fixture id={ids.textOnly} label="Overflowing text, nothing focusable">
        <div className="h-80">
          <ScrollShadow label="Notes" scrollClassName="flex flex-col gap-md scrollbar-hide">
            {Array.from({ length: 6 }, (_, i) => (
              <BentoBox key={i} variant="label" title={`Note ${i + 1}`} />
            ))}
          </ScrollShadow>
        </div>
      </Fixture>
      {/* Takes no height: on mobile the background photo is sized to the page, so a
          longer page would move it behind the fixtures above. */}
      <div className="-mt-md h-0">
        <div className="flex flex-col gap-md py-md">
          {/* As used by InfoCard's views: text in a tile, capped at 400px. */}
          <Fixture id={ids.panel} label="Overflowing panel">
            <Panel name="Long story" paragraphs={16} />
          </Fixture>
          <Fixture id={ids.panelFits} label="Panel that fits">
            <Panel name="Short story" paragraphs={2} />
          </Fixture>
        </div>
      </div>
    </>
  );
}
