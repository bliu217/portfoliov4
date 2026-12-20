import { Fixture } from "@/fixtures/Fixture";
import Timeline, { type TimelineItem } from "./index";

/** Fixture ids, shared with Timeline.spec.ts. */
export const ids = { several: "several", single: "single" } as const;

// Short enough for no card to scroll: that is InfoCard's own state to cover.
const shared = {
  description: "Built internal tools for the design team.",
  learningPoints: "How to ship small, reviewable changes.",
  technologies: { languages: ["TypeScript"], ide: ["VS Code"] },
  imageUrl: "/images/uxhub.png",
};

export const items: Record<keyof typeof ids, TimelineItem[]> = {
  several: [
    { ...shared, date: "May 2025 - August 2025", title: "Software Developer", subtitle: "UX Hub" },
    { ...shared, date: "2024", title: "Portfolio", subtitle: "Web App" },
    { ...shared, date: "January 2023 - April 2023", title: "Teaching Assistant" },
  ],
  single: [{ ...shared, date: "2025", title: "Portfolio", subtitle: "Web App" }],
};

export default function TimelineFixtures() {
  return (
    <>
      <Fixture id={ids.several} label="Several entries">
        <Timeline items={items.several} />
      </Fixture>
      <Fixture id={ids.single} label="A single entry">
        <Timeline items={items.single} />
      </Fixture>
    </>
  );
}
