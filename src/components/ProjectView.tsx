import React from "react";
import InfoCard from "./InfoCard";
import { projects } from "@/utils/ExperiencesAndProjectsData";

const ProjectView = () => {
  return (
    <>
      {projects.map((project, index) => (
        <div
          key={index}
          className={`${index !== projects.length - 1 ? "mb-8" : ""}`}
        >
          <div className={`font-bold text-sm opacity-50 mb-4`}>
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
