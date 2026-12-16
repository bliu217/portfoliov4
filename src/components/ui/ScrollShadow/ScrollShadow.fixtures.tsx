import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "@/components/ui/BentoBox";
import ScrollShadow from "./ScrollShadow";

/** Fixture ids, shared with ScrollShadow.spec.ts. */
export const ids = {
  overflowing: "overflowing",
  fits: "fits",
} as const;

/**
 * Each tile holds a focusable control, as every real column does (InfoCard
 * tabs, links, carousel buttons), so keyboard users can scroll the region by
 * tabbing into it. ScrollShadow itself is not focusable: an empty or
 * text-only region would fail axe's scrollable-region-focusable.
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
    </>
  );
}
