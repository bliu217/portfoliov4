import React from "react";
import TitleBox from "../TitleBox";
import Bio from "../Bio";
import ProjectsAndExperiences from "../ProjectsAndExperiences";
import Misc from "../Misc";
import ScrollShadow from "../ScrollShadow";

const MainLeft = () => {
  return (
    <div className="flex-2/3 flex flex-col relative h-full gap-6 border-none ">
      <TitleBox />
      <div className="flex flex-col lg:flex-row flex-1 h-full gap-6 min-h-0 ">
        <div className="rounded-[30px] overflow-hidden">
          <ScrollShadow scrollClassName="flex flex-col overflow-y-auto gap-6 min-h-0 scrollbar-hide">
            <Bio />
            <ProjectsAndExperiences />
          </ScrollShadow>
        </div>
        <div className="rounded-[30px] overflow-hidden lg:min-w-[384]">
          <Misc />
        </div>
      </div>
    </div>
  );
};

export default MainLeft;
