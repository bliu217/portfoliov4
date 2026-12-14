"use client";
import React, { useState } from "react";
import ExperienceView from "./ExperienceView";
import ProjectView from "./ProjectView";

const ProjectsAndExperiences = () => {
  const [selectedView, setSelectedView] = useState("experiences");

  return (
    <div className="flex flex-col h-full overflow-y-none  border-none rounded-[30px] min-h-[400px] gap-6">
      <div className="flex justify-center mt-[30px] text-[1.5rem] md:text-[2rem] gap-[48px]">
        <button
          className={`transition-opacity ease-out duration-800 hover:opacity-100 opacity-25 hover:cursor-pointer ${
            selectedView === "experiences" ? "opacity-100" : "opacity-25"
          }`}
          onClick={() => {
            setSelectedView("experiences");
          }}
        >
          Experiences
        </button>
        <button
          className={`transition-opacity ease-out duration-800 hover:opacity-100 hover:cursor-pointer ${
            selectedView === "projects" ? "opacity-100" : "opacity-25"
          }`}
          onClick={() => {
            setSelectedView("projects");
          }}
        >
          Projects
        </button>
      </div>

      <div key={selectedView} className="max-h-[450px]">
        {selectedView === "experiences" ? (
          <ExperienceView />
        ) : (
          <ProjectView underConstruction />
        )}
      </div>
    </div>
  );
};

export default ProjectsAndExperiences;
