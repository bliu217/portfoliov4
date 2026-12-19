import { Fixture } from "@/fixtures/Fixture";
import InfoCard from "./InfoCard";

/** Fixture ids, shared with InfoCard.spec.ts. */
export const ids = {
  withSubtitle: "with-subtitle",
  withoutSubtitle: "without-subtitle",
  longContent: "long-content",
} as const;

/** The copy every card shows; long-content overrides its text views. */
export const card = {
  title: "Software Developer",
  description: "Built internal tools for the design team.",
  learningPoints: "How to ship small, reviewable changes.",
  technologies: {
    languages: ["TypeScript", "Java"],
    ide: ["VS Code"],
  },
  imageUrl: "/images/uxhub.png",
};

/** Numbered paragraphs, taller together than the card's 400px scroll area. */
const paragraphs = (topic: string) =>
  Array.from(
    { length: 12 },
    (_, i) => `${topic} ${i + 1}: what the team needed, what I tried, and what we shipped.`,
  ).join("\n\n");

export default function InfoCardFixtures() {
  return (
    <>
      <Fixture id={ids.withSubtitle} label="With subtitle">
        <InfoCard {...card} subtitle="UX Hub" />
      </Fixture>
      <Fixture id={ids.withoutSubtitle} label="Without subtitle">
        <InfoCard {...card} />
      </Fixture>
      {/* As used by the real experiences: text-only views that have to scroll. */}
      <Fixture id={ids.longContent} label="Long content">
        <InfoCard
          {...card}
          subtitle="UX Hub"
          description={paragraphs("Project")}
          learningPoints={paragraphs("Lesson")}
        />
      </Fixture>
    </>
  );
}
