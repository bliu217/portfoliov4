"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCanadianMapleLeaf } from "@fortawesome/free-brands-svg-icons";
import BentoBox from "@/components/ui/BentoBox";
import Links from "./Links";
import CurrentActivity from "./CurrentActivity";
import ScrollShadow from "@/components/ui/ScrollShadow";
import Bio from "./Bio";

const Misc = () => {
  return (
    <ScrollShadow scrollClassName="flex flex-col scrollbar-hide gap-6">
      <Bio />
      <BentoBox title="Fullstack Developer" className="whitespace-nowrap" />
      <div className="flex gap-6 flex-row justify-between">
        <BentoBox title="Vancouver" className="w-full" />
        <BentoBox>
          <FontAwesomeIcon
            icon={faCanadianMapleLeaf}
            className="white text-4xl md:text-5xl"
          />
        </BentoBox>
      </div>
      <Links />
      <CurrentActivity />
    </ScrollShadow>
  );
};

export default Misc;
