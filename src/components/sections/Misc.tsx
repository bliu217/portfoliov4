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
    <ScrollShadow label="About me" scrollClassName="flex flex-col scrollbar-hide gap-md">
      <Bio />
      <BentoBox
        variant="label"
        title="Fullstack Developer"
        className="whitespace-nowrap"
      />
      <div className="flex gap-md flex-row justify-between">
        <BentoBox variant="label" title="Vancouver" className="w-full" />
        <BentoBox>
          <FontAwesomeIcon
            icon={faCanadianMapleLeaf}
            className="text-icon-lg"
          />
        </BentoBox>
      </div>
      <Links />
      <CurrentActivity />
    </ScrollShadow>
  );
};

export default Misc;
