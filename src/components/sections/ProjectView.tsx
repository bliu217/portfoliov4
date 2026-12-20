import React from "react";
import EmptyState from "@/components/ui/EmptyState";
import Timeline from "@/components/ui/Timeline";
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
    <Timeline
      items={projects.map(({ year, type, ...info }) => ({ ...info, date: year, subtitle: type }))}
    />
  );
};

export default ProjectView;
