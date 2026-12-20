import React from "react";
import Timeline from "@/components/ui/Timeline";
import { projects } from "@/utils/ExperiencesAndProjectsData";

interface ProjectViewProps {
  underConstruction?: boolean;
}

const ProjectView = ({ underConstruction = false }: ProjectViewProps) => {
  if (underConstruction) {
    return (
      <div className="flex flex-col items-center justify-center gap-sm py-2xl text-ink-subtle">
        {/* Emoji glyphs are full-color and ignore `color`, so text-ink-subtle
            can't dim this one. opacity-50 applies the same Ink Subtle tier (50%). */}
        <span className="text-6xl opacity-50">👷</span>
        <span className="font-bold text-subtitle tracking-wide">
          Under Construction
        </span>
        <span className="tracking-wide">
          Checkout my Github in the meantime!
        </span>
      </div>
    );
  }

  return (
    <Timeline
      items={projects.map(({ year, type, ...info }) => ({ ...info, date: year, subtitle: type }))}
    />
  );
};

export default ProjectView;
