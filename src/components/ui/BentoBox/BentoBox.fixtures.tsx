import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCanadianMapleLeaf } from "@fortawesome/free-brands-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "./BentoBox";

/** Fixture ids, shared with BentoBox.spec.ts. */
export const ids = {
  titleOnly: "title-only",
  withBody: "with-body",
  childrenOnly: "children-only",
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
          <FontAwesomeIcon icon={faCanadianMapleLeaf} className="white text-4xl md:text-5xl" />
        </BentoBox>
      </Fixture>
    </>
  );
}
