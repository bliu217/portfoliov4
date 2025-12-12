"use client";
import React, { useState } from "react";
import BentoBox from "./BentoBox";
import Image from "next/image";

interface InfoCardProps {
  title: string;
  subtitle?: string;
  technologies: string[];
  description: string;
  imageUrl: string;
}

const InfoCard = ({
  title,
  subtitle,
  technologies,
  description,
  imageUrl,
}: InfoCardProps) => {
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
          <div className="font-bold text-2xl">{title}</div>
          {subtitle !== null ? <div className="italic">{subtitle}</div> : null}
        </div>
      </div>
      <div className="flex flex-row gap-4 text-sm mb-6">
        <button
          className={`${
            view === "description" ? "opacity-100" : "opacity-25"
          } transition-opacity ease-out duration-200 hover:opacity-100 hover:cursor-pointer`}
          onClick={() => {
            setView("description");
          }}
        >
          Description
        </button>
        <button
          className={`${
            view === "technologies" ? "opacity-100" : "opacity-25"
          } transition-opacity ease-out duration-200 hover:opacity-100 hover:cursor-pointer`}
          onClick={() => {
            setView("technologies");
          }}
        >
          Technologies
        </button>
      </div>

      <div>
        {view === "description" ? (
          <div>{description}</div>
        ) : (
          <div>
            {technologies.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        )}
      </div>
    </BentoBox>
  );
};

export default InfoCard;
