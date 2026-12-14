import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "./BentoBox";

export default function BentoBoxFixtures() {
  return (
    <>
      <Fixture id="title-only" label="Title only">
        <BentoBox title="Vancouver" />
      </Fixture>
      <Fixture id="with-body" label="With body">
        <BentoBox title="About me">
          I build things for the web, from small tools to full products.
        </BentoBox>
      </Fixture>
    </>
  );
}
