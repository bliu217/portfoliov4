import React from "react";
import EmptyState from "@/components/ui/EmptyState";
import InfoCard from "@/components/ui/InfoCard";
import { projects } from "@/utils/ExperiencesAndProjectsData";

interface ProjectViewProps {
  underConstruction?: boolean;
}

const ProjectView = ({ underConstruction = false }: ProjectViewProps) => {
  if (underConstruction) {
    return (
      <div className="py-2xl">
        <EmptyState
          icon="👷"
          title="Under Construction"
          message="Checkout my Github in the meantime!"
        />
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
