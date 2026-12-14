import React from "react";
import BentoBox from "@/components/ui/BentoBox";

const CurrentActivity = () => {
  return (
    <BentoBox title="Currently..." className="relative h-full max-h-[600px]">
      <ul className="flex flex-col mt-6 gap-4 ">
        <li>Finding good mono fonts</li>
        <li>Locked in on fantasy basketball</li>
        <li>
          Searching for new music (if you like rap/rnb/kpop dm recs on linkedin)
        </li>
      </ul>
      <div className="absolute rounded-full bg-emerald-600 w-3 h-3 top-6 right-6 blink-glow"></div>
    </BentoBox>
  );
};

export default CurrentActivity;
