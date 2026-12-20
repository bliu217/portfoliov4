"use client";

import React, { useRef, type ReactNode } from "react";
import BentoBox from "@/components/ui/BentoBox";
import EdgeFade from "@/components/ui/EdgeFade";
import Tabs from "@/components/ui/Tabs";
import Image from "next/image";
import { Info } from "@/utils/ExperiencesAndProjectsData";
import { useScrollRegion } from "@/utils/useScrollRegion";

/**
 * A view's scroll area, with an Edge Fade on each side that has more content.
 * Each view has its own, so a view opens at the top.
 */
const ScrollArea = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { canScrollUp, canScrollDown, tabIndex } = useScrollRegion(ref);
  return (
    <div className="relative">
      {/* The ring is drawn outside the area, where the fades can't cover it. */}
      <div
        ref={ref}
        tabIndex={tabIndex}
        className="scrollbar-hide max-h-100 overflow-auto focus-ring"
      >
        {children}
      </div>
      <EdgeFade side="top" visible={canScrollUp} />
      <EdgeFade side="bottom" visible={canScrollDown} />
    </div>
  );
};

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
              <ScrollArea>
                <div className="whitespace-pre-line">{description}</div>
              </ScrollArea>
            ),
          },
          {
            id: "learning-diary",
            label: "Learning Diary",
            content: (
              <ScrollArea>
                <div className="whitespace-pre-line">{learningPoints}</div>
              </ScrollArea>
            ),
          },
          {
            id: "technologies",
            label: "Technologies",
            content: (
              <ScrollArea>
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
              </ScrollArea>
            ),
          },
        ]}
      />
    </BentoBox>
  );
};

export default InfoCard;
