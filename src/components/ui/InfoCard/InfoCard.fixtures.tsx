import { Fixture } from "@/fixtures/Fixture";
import InfoCard from "./InfoCard";

/** Fixture ids, shared with InfoCard.spec.ts. */
export const ids = {
  withSubtitle: "with-subtitle",
  withoutSubtitle: "without-subtitle",
} as const;

const card = {
  title: "Software Developer",
  description: "Built internal tools for the design team.",
  learningPoints: "How to ship small, reviewable changes.",
  technologies: {
    languages: ["TypeScript", "Java"],
    ide: ["VS Code"],
  },
  imageUrl: "/images/uxhub.png",
};

export default function InfoCardFixtures() {
  return (
    <>
      <Fixture id={ids.withSubtitle} label="With subtitle">
        <InfoCard {...card} subtitle="UX Hub" />
      </Fixture>
      <Fixture id={ids.withoutSubtitle} label="Without subtitle">
        <InfoCard {...card} />
      </Fixture>
    </>
  );
}
