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
  fillAutoHeight: "fill-auto-height",
  titleAsH1: "title-as-h1",
  compact: "compact",
} as const;

/** Test id of the content inside each `fill` fixture's body. */
export const FILL_CONTENT = "fill-content";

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
          <div data-testid={FILL_CONTENT} className="flex-1 rounded-media bg-ink-subtle" />
        </BentoBox>
      </Fixture>
      <Fixture id={ids.fillTallContent} label="Body fills the tile, content taller than it">
        <BentoBox title="Art" fill className="h-80 gap-md">
          <div
            data-testid={FILL_CONTENT}
            className="flex-1 min-h-0 overflow-hidden rounded-media bg-ink-subtle"
          >
            <div className="h-container-sm" />
          </div>
        </BentoBox>
      </Fixture>
      {/* As used by sections/ArtCarousel.tsx below `lg`, where the artwork sets
          the tile's height. */}
      <Fixture id={ids.fillAutoHeight} label="Body fills the tile, tile as tall as its content">
        <BentoBox title="Art" fill className="gap-md">
          <div data-testid={FILL_CONTENT} className="h-40 rounded-media bg-ink-subtle" />
        </BentoBox>
      </Fixture>
      {/* For a tile that holds the page's own title. */}
      <Fixture id={ids.titleAsH1} label="Title as a level 1 heading">
        <BentoBox title="Bernard Liu" titleAs="h1">
          Fullstack developer in Vancouver.
        </BentoBox>
      </Fixture>
      {/* As used by EntryCard. Takes no height: on mobile the background photo is
          sized to the page, so a longer page would move it behind the others. */}
      <div className="-mt-md h-0">
        <div className="py-md">
          <Fixture id={ids.compact} label="Compact padding">
            <BentoBox padding="compact">Less padding below lg.</BentoBox>
          </Fixture>
        </div>
      </div>
    </>
  );
}
