"use client";
import React, { useState } from "react";
import ExperienceView from "./ExperienceView";
import ProjectView from "./ProjectView";
import ScrollShadow from "./ScrollShadow";

const ProjectsAndExperiences = () => {
  const [selectedView, setSelectedView] = useState("experiences");

  return (
    <div className="flex flex-col h-full overflow-y-auto  border-none rounded-[30px] min-h-[400px] gap-6">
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

      <ScrollShadow scrollClassName="relative">
        <div
          key={selectedView}
          className="
          transition-opacity 
          duration-300 
          ease-in-out
          opacity-0 
          animate-fade-in
        "
        >
          {selectedView === "experiences" ? (
            <ExperienceView />
          ) : (
            <ProjectView />
          )}
        </div>
      </ScrollShadow>
    </div>
  );
};

export default ProjectsAndExperiences;
