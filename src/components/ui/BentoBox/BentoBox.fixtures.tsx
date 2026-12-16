import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCanadianMapleLeaf } from "@fortawesome/free-brands-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "./BentoBox";

/** Fixture ids, shared with BentoBox.spec.ts. */
export const ids = {
  titleOnly: "title-only",
  withBody: "with-body",
  childrenOnly: "children-only",
  withClassName: "with-class-name",
  titleOnlyWithClassName: "title-only-with-class-name",
} as const;

export default function BentoBoxFixtures() {
  return (
    <>
      <Fixture id={ids.titleOnly} label="Title only">
        <BentoBox title="Vancouver" />
      </Fixture>
      <Fixture id={ids.withBody} label="With body">
        <BentoBox title="About me">
          I build things for the web, from small tools to full products.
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
      <Fixture id={ids.titleOnlyWithClassName} label="Title only, with a class name">
        <div className="flex">
          <BentoBox title="Vancouver" className="w-full" />
        </div>
      </Fixture>
    </>
  );
}
