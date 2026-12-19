import React, { type ReactNode } from "react";
import Tabs from "@/components/ui/Tabs";
import ExperienceView from "./ExperienceView";
import ProjectView from "./ProjectView";

/** The height cap both panels share. */
const Panel = ({ children }: { children: ReactNode }) => (
  <div className="max-h-112.5">{children}</div>
);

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
              <Panel>
                <ExperienceView />
              </Panel>
            ),
          },
          {
            id: "projects",
            label: "Projects",
            content: (
              <Panel>
                <ProjectView underConstruction />
              </Panel>
            ),
          },
        ]}
      />
    </div>
  );
};

export default ProjectsAndExperiences;
