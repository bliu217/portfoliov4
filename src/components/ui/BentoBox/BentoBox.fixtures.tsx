import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "./BentoBox";

/** Fixture ids, shared with BentoBox.spec.ts. */
export const ids = {
  titleOnly: "title-only",
  withBody: "with-body",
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
    </>
  );
}
