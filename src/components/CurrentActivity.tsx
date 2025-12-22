import React from "react";
import BentoBox from "./BentoBox";

const CurrentActivity = () => {
  return (
    <BentoBox title="Currently..." className="relative h-full max-h-[400px]">
      <ul className="flex flex-col mt-6 gap-4 px-4 ">
        <li>• Learning math and stats for ml</li>
        <li>• Finding good mono fonts</li>
        <li>• Locked in on fantasy basketball</li>
        <li>• Searching for new music</li>
      </ul>
      <div className="absolute rounded-full bg-emerald-600 w-3 h-3 top-6 right-6 blink-glow"></div>
    </BentoBox>
  );
};

export default CurrentActivity;
