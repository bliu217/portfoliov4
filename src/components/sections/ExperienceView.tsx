import React from "react";
import { experiences } from "@/utils/ExperiencesAndProjectsData";
import InfoCard from "@/components/ui/InfoCard";

const ExperienceView = () => {
  return (
    <div className="flex flex-col gap-lg">
      {experiences.map((experience, index) => (
        <div key={index}>
          <div className={`font-bold text-label text-ink-subtle mb-sm text-center`}>
            {experience.start} - {experience.end}
          </div>
          <InfoCard
            title={experience.title}
            description={experience.description}
            learningPoints={experience.learningPoints}
            imageUrl={experience.imageUrl}
            technologies={experience.technologies}
            subtitle={experience.roleAndCompany}
          />
        </div>
      ))}
    </div>
  );
};

export default ExperienceView;
