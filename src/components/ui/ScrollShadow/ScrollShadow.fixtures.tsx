import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "@/components/ui/BentoBox";
import ScrollShadow from "./ScrollShadow";

/** Fixture ids, shared with ScrollShadow.spec.ts. */
export const ids = {
  overflowing: "overflowing",
  fits: "fits",
  shortFades: "short-fades",
  textOnly: "text-only",
} as const;

/**
 * Each tile holds a focusable control, as most real columns do (InfoCard
 * tabs, links, carousel buttons), so keyboard users can scroll the region by
 * tabbing into it. The text-only fixture covers a column without one.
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

export default function ScrollShadowFixtures() {
  return (
    <>
      {/* As used by the layout columns: a fixed-height stack of tiles. */}
      <Fixture id={ids.overflowing} label="Overflowing content">
        <div className="h-80">
          <ScrollShadow scrollClassName="flex flex-col gap-md scrollbar-hide">
            <Tiles count={6} />
          </ScrollShadow>
        </div>
      </Fixture>
      <Fixture id={ids.fits} label="Content that fits">
        <div className="h-80">
          <ScrollShadow scrollClassName="flex flex-col gap-md scrollbar-hide">
            <Tiles count={1} />
          </ScrollShadow>
        </div>
      </Fixture>
      <Fixture id={ids.shortFades} label="Short fades">
        <div className="h-80">
          <ScrollShadow
            scrollClassName="flex flex-col gap-md scrollbar-hide"
            fadeHeightClassName="h-8"
          >
            <Tiles count={6} />
          </ScrollShadow>
        </div>
      </Fixture>
      {/* As used by sections/Misc.tsx, whose tiles hold no focusable control.
          ScrollShadow itself is not focusable, so axe fails this one
          (scrollable-region-focusable, in a11y-fixtures-baseline.json). */}
      <Fixture id={ids.textOnly} label="Overflowing text, nothing focusable">
        <div className="h-80">
          <ScrollShadow scrollClassName="flex flex-col gap-md scrollbar-hide">
            {Array.from({ length: 6 }, (_, i) => (
              <BentoBox key={i} variant="label" title={`Note ${i + 1}`} />
            ))}
          </ScrollShadow>
        </div>
      </Fixture>
    </>
  );
}
