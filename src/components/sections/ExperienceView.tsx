import React from "react";
import { experiences } from "@/utils/ExperiencesAndProjectsData";
import InfoCard from "@/components/ui/InfoCard";

const ExperienceView = () => {
  return (
    <>
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`${index !== experiences.length - 1 ? "mb-8" : ""}`}
        >
          <div className={`font-bold text-label text-ink-subtle mb-4 text-center`}>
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
    </>
  );
};

export default ExperienceView;
