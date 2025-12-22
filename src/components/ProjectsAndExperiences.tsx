"use client";
import React, { useState } from "react";
import ExperienceView from "./ExperienceView";
import ProjectView from "./ProjectView";

const ProjectsAndExperiences = () => {
  const [selectedView, setSelectedView] = useState("experiences");

  return (
    <div className="flex flex-col h-full overflow-y-none  border-none rounded-[30px] min-h-[400px] gap-6">
      <div className="flex justify-center lg:justify-normal lg:ml-[30px] mt-[30px] text-[2rem] gap-[48px]">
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

      <div key={selectedView} className="animate-fade-in px-4 max-h-[450px]">
        {selectedView === "experiences" ? <ExperienceView /> : <ProjectView />}
      </div>
    </div>
  );
};

export default ProjectsAndExperiences;
