import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCanadianMapleLeaf } from "@fortawesome/free-brands-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "./BentoBox";

/** Fixture ids, shared with BentoBox.spec.ts. */
export const ids = {
  titleOnly: "title-only",
  withBody: "with-body",
  titleAs: "title-as",
  childrenOnly: "children-only",
  withClassName: "with-class-name",
  titleOnlyWithClassName: "title-only-with-class-name",
  fill: "fill",
  fillTallContent: "fill-tall-content",
} as const;

export default function BentoBoxFixtures() {
  return (
    <>
      <Fixture id={ids.titleOnly} label="Label">
        <BentoBox variant="label" title="Vancouver" />
      </Fixture>
      <Fixture id={ids.withBody} label="With body">
        <BentoBox title="About me">
          I build things for the web, from small tools to full products.
        </BentoBox>
      </Fixture>
      {/* For a tile nested under another section's heading. */}
      <Fixture id={ids.titleAs} label="Title as a level 3 heading">
        <BentoBox title="Side projects" titleAs="h3">
          Small things I made to learn something.
        </BentoBox>
      </Fixture>
      {/* As used by the maple-leaf tile in sections/Misc.tsx. */}
      <Fixture id={ids.childrenOnly} label="Children, no title">
        <BentoBox>
          <FontAwesomeIcon icon={faCanadianMapleLeaf} className="text-icon-lg" />
        </BentoBox>
      </Fixture>
      {/* As used by the Spotify and Most Used Apps tiles: className sets the gap. */}
      <Fixture id={ids.withClassName} label="With a class name">
        <BentoBox title="Recently Played" className="gap-md">
          Nothing playing right now.
        </BentoBox>
      </Fixture>
      {/* As used by the "Vancouver" tile in sections/Misc.tsx: className fills the row. */}
      <Fixture id={ids.titleOnlyWithClassName} label="Label, with a class name">
        <div className="flex">
          <BentoBox variant="label" title="Vancouver" className="w-full" />
        </div>
      </Fixture>
      {/* As used by sections/ArtCarousel.tsx, whose artwork takes the height
          left under the title. */}
      <Fixture id={ids.fill} label="Body fills the tile">
        <BentoBox title="Art" fill className="h-80 gap-md">
          <div className="flex-1 rounded-media bg-ink-subtle" />
        </BentoBox>
      </Fixture>
      <Fixture id={ids.fillTallContent} label="Body fills the tile, content taller than it">
        <BentoBox title="Art" fill className="h-80 gap-md">
          <div className="flex-1 min-h-0 overflow-hidden rounded-media bg-ink-subtle">
            <div className="h-container-sm" />
          </div>
        </BentoBox>
      </Fixture>
    </>
  );
}
