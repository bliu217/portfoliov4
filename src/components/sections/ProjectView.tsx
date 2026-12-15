import React from "react";
import InfoCard from "@/components/ui/InfoCard";
import { projects } from "@/utils/ExperiencesAndProjectsData";

interface ProjectViewProps {
  underConstruction?: boolean;
}

const ProjectView = ({ underConstruction = false }: ProjectViewProps) => {
  if (underConstruction) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-ink-subtle">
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
    <>
      {projects.map((project, index) => (
        <div
          key={index}
          className={`${index !== projects.length - 1 ? "mb-8" : ""}`}
        >
          <div className={`font-bold text-label text-ink-subtle mb-4`}>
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
    </>
  );
};

export default ProjectView;
