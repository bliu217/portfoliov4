import React from "react";
import BentoBox from "./BentoBox";

const CurrentActivity = () => {
  return (
    <BentoBox title="Currently..." className="relative h-full max-h-[600px]">
      <ul className="flex flex-col mt-6 gap-4 ">
        <li>
          Working on a distributed rate limiter service and learning Go along
          the way (not on my resume yet), but here&apos;s the{" "}
          <a
            href="https://github.com/bliu217/golimiter"
            target="_blank"
            className="underline decoration-dotted"
          >
            github link
          </a>
        </li>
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
