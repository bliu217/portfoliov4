"use client";

import React from "react";
import BentoBox from "@/components/ui/BentoBox";
import ScrollShadow from "@/components/ui/ScrollShadow";
import Tabs from "@/components/ui/Tabs";
import Image from "next/image";
import { Info } from "@/utils/ExperiencesAndProjectsData";

const InfoCard = ({
  title,
  subtitle,
  technologies,
  description,
  learningPoints,
  imageUrl,
}: Info) => {
  return (
    <BentoBox>
      <div className="flex flex-row gap-md items-center mb-sm">
        <Image
          src={imageUrl}
          alt={title}
          height={48}
          width={48}
          className="w-12 h-12 rounded-media object-cover"
        />
        <div className="flex flex-col">
          <div className="font-bold text-title">{title}</div>
          {subtitle !== null ? <div className="italic">{subtitle}</div> : null}
        </div>
      </div>
      <Tabs
        size="sm"
        label={`${title} views`}
        tabs={[
          {
            id: "description",
            label: "Description",
            content: (
              <ScrollShadow variant="panel">
                <div className="whitespace-pre-line">{description}</div>
              </ScrollShadow>
            ),
          },
          {
            id: "learning-diary",
            label: "Learning Diary",
            content: (
              <ScrollShadow variant="panel">
                <div className="whitespace-pre-line">{learningPoints}</div>
              </ScrollShadow>
            ),
          },
          {
            id: "technologies",
            label: "Technologies",
            content: (
              <ScrollShadow variant="panel">
                <div className="flex flex-col gap-sm">
                  {Object.entries(technologies).map((item, index) => (
                    <div key={index}>
                      <div className="text-subtitle mb-xs">
                        {item[0].charAt(0).toUpperCase() + item[0].slice(1)}
                      </div>
                      <div className="text-ink-muted italic">
                        {(item[1] as string[]).join(" • ")}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollShadow>
            ),
          },
        ]}
      />
    </BentoBox>
  );
};

export default InfoCard;
