import React from "react";
import InfoCard from "@/components/ui/InfoCard";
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
    <div className="flex flex-col gap-lg">
      {projects.map((project, index) => (
        <div key={index}>
          <div className={`font-bold text-label text-ink-subtle mb-sm`}>
            {project.year}
          </div>
          <InfoCard
            title={project.title}
            description={project.description}
            learningPoints={project.learningPoints}
            imageUrl={project.imageUrl}
            technologies={project.technologies}
            subtitle={project.type}
          />
        </div>
      ))}
    </div>
  );
};

export default ProjectView;
