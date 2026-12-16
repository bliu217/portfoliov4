"use client";
import React, { useState } from "react";
import BentoBox from "@/components/ui/BentoBox";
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
  const [view, setView] = useState("description");

  return (
    <BentoBox>
      <div className="flex flex-row gap-6 items-center mb-4">
        <Image
          src={imageUrl}
          alt={title}
          height={48}
          width={48}
          className="w-12 h-12 rounded-[10px] object-cover"
        />
        <div className="flex flex-col">
          <div className="font-bold text-title">{title}</div>
          {subtitle !== null ? <div className="italic">{subtitle}</div> : null}
        </div>
      </div>
      <div className="flex flex-row gap-4 text-label mb-6">
        <button
          className={`${
            view === "description" ? "text-ink" : "text-ink-muted"
          } transition-colors ease-out duration-200 hover:text-ink hover:cursor-pointer`}
          onClick={() => {
            setView("description");
          }}
        >
          Description
        </button>
        <button
          className={`${
            view === "learningPoints" ? "text-ink" : "text-ink-muted"
          } transition-colors ease-out duration-200 hover:text-ink hover:cursor-pointer`}
          onClick={() => {
            setView("learningPoints");
          }}
        >
          Learning Diary
        </button>
        <button
          className={`${
            view === "technologies" ? "text-ink" : "text-ink-muted"
          } transition-colors ease-out duration-200 hover:text-ink hover:cursor-pointer`}
          onClick={() => {
            setView("technologies");
          }}
        >
          Technologies
        </button>
      </div>

      <div className="scrollbar-hide max-h-[400px] overflow-auto">
        {view === "description" && (
          <div className="whitespace-pre-line">{description}</div>
        )}
        {view === "learningPoints" && (
          <div className="whitespace-pre-line">{learningPoints}</div>
        )}
        {view === "technologies" && (
          <div className="flex flex-col gap-4">
            {Object.entries(technologies).map((item, index) => (
              <div key={index}>
                <div className="text-subtitle mb-2">
                  {item[0].charAt(0).toUpperCase() + item[0].slice(1)}
                </div>
                <div className="text-ink-muted italic">
                  {(item[1] as string[]).reduce(
                    (prev, cur, index) =>
                      `${prev}${index !== 0 ? " • " : ""}${cur}`,
                    "",
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </BentoBox>
  );
};

export default InfoCard;
