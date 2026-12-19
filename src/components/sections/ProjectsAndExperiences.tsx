import React from "react";
import Tabs from "@/components/ui/Tabs";
import ExperienceView from "./ExperienceView";
import ProjectView from "./ProjectView";

const ProjectsAndExperiences = () => {
  return (
    <div className="h-full min-h-100 pt-lg">
      <Tabs
        size="lg"
        label="Experiences and projects"
        tabs={[
          {
            id: "experiences",
            label: "Experiences",
            content: (
              <div className="max-h-112.5">
                <ExperienceView />
              </div>
            ),
          },
          {
            id: "projects",
            label: "Projects",
            content: (
              <div className="max-h-112.5">
                <ProjectView underConstruction />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};

export default ProjectsAndExperiences;
