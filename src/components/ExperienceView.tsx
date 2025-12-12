import React from "react";
import { experiences } from "@/utils/ExperiencesAndProjectsData";
import InfoCard from "./InfoCard";

const ExperienceView = () => {
  console.log(experiences.length);
  return (
    <>
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`${index !== experiences.length - 1 ? "mb-8" : ""}`}
        >
          <div className={`font-bold text-sm opacity-50 mb-4`}>
            {experience.start} - {experience.end}
          </div>
          <InfoCard
            title={experience.title}
            description={experience.description}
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
